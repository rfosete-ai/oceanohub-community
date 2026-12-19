import { createHash, randomUUID } from 'node:crypto';
import { mkdir, readdir, rename, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { ApiError } from './protocol.mjs';
import { childPath, decodeBase64, maxUploadBytes, readSafeFile, relativeParts, writeAtomic } from './site-files.mjs';

const maxReleaseBytes = 512 * 1024 * 1024;
const maxInlineBytes = 8 * 1024 * 1024;
const maxFiles = 4000;
const maxReleases = 24;
const metadataBytes = 6 * 1024 * 1024;
const releaseName = /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/;
const shaPattern = /^[a-f0-9]{64}$/;
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');

function releaseId(value) {
  if (typeof value !== 'string' || !releaseName.test(value)) throw new ApiError(400, 'Identificador de release inválido.');
  relativeParts(value);
  return value;
}

function artifactParts(path) {
  const parts = relativeParts(path);
  if (parts.some((part) => /^\.env(?:$|\.)|^\.git$/i.test(part))) {
    throw new ApiError(400, 'Secrets e metadados Git precisam ficar fora do artefato.');
  }
  return parts;
}

async function jsonAt(root, parts, allowMissing = false) {
  const node = await childPath(root, parts, { allowMissing });
  if (!node.stats) return { path: node.path, value: undefined };
  const data = await readSafeFile(node.path, node.stats, metadataBytes);
  try {
    return { path: node.path, value: JSON.parse(data.toString('utf8')) };
  } catch {
    throw new ApiError(503, 'Metadados locais de deploy indisponíveis.');
  }
}

const writeJson = (path, value) => writeAtomic(path, Buffer.from(JSON.stringify(value)));

function publicRelease(record, active) {
  return { releaseId: record.releaseId, createdAt: record.createdAt, status: record.releaseId === active?.releaseId
    ? 'active' : record.uploaded.length === record.manifest.length ? 'staged' : 'uploading',
  uploadedFiles: record.uploaded.length, totalFiles: record.manifest.length };
}

function validateManifest(items) {
  if (!Array.isArray(items) || !items.length || items.length > maxFiles) throw new ApiError(400, 'Manifesto de arquivos inválido.');
  const paths = new Set();
  let bytes = 0;
  const manifest = items.map((item) => {
    const { path, sha256, sizeBytes } = item ?? {};
    artifactParts(path);
    if (typeof sha256 !== 'string' || !shaPattern.test(sha256) || !Number.isSafeInteger(sizeBytes) || sizeBytes < 0 || sizeBytes > maxUploadBytes) {
      throw new ApiError(400, 'Tamanho ou SHA-256 inválido no manifesto.');
    }
    const key = path.toLowerCase();
    if (paths.has(key)) throw new ApiError(400, 'Caminhos duplicados no manifesto.');
    paths.add(key);
    bytes += sizeBytes;
    return { path, sha256, sizeBytes };
  });
  if (bytes > maxReleaseBytes) throw new ApiError(413, 'Artefato excede 512 MiB.');
  for (const { path } of manifest) {
    const parents = artifactParts(path.toLowerCase());
    parents.pop();
    while (parents.length) {
      if (paths.has(parents.join('/'))) throw new ApiError(400, 'Um caminho do manifesto é arquivo e diretório.');
      parents.pop();
    }
  }
  return manifest;
}

function checkArtifact(item, known) {
  artifactParts(item?.path);
  if (typeof item.sha256 !== 'string' || !shaPattern.test(item.sha256)) throw new ApiError(400, 'SHA-256 inválido.');
  const bytes = decodeBase64(item.contentBase64);
  if (hash(bytes) !== item.sha256 || (known && (known.sha256 !== item.sha256 || known.sizeBytes !== bytes.length))) {
    throw new ApiError(400, 'O arquivo não corresponde ao manifesto SHA-256.');
  }
  return { path: item.path, sha256: item.sha256, sizeBytes: bytes.length, bytes };
}

async function storeArtifact(root, item) {
  const parts = artifactParts(item.path);
  for (let index = 1; index < parts.length; index++) {
    const current = await childPath(root, parts.slice(0, index), { allowMissing: true });
    if (!current.stats) await mkdir(current.path, { mode: 0o700 });
    else if (!current.stats.isDirectory()) throw new ApiError(409, 'Um caminho do artefato está ocupado.');
  }
  const file = await childPath(root, parts, { allowMissing: true });
  if (file.stats) {
    const existing = await readSafeFile(file.path, file.stats, maxUploadBytes);
    if (hash(existing) !== item.sha256) throw new ApiError(409, 'O arquivo do artefato já existe com outro conteúdo.');
    return;
  }
  await writeAtomic(file.path, item.bytes);
}

async function releaseRoot(root, id) {
  const location = await childPath(root, [`release-${id}`]);
  if (!location.stats.isDirectory()) throw new ApiError(503, 'Pasta de release inválida.');
  return location.path;
}

async function stage(root, input) {
  const id = releaseId(input?.releaseId);
  const files = input.files ?? [];
  if (!Array.isArray(files) || files.length > maxFiles) throw new ApiError(400, 'Lista de arquivos inválida.');
  const parsed = files.map((file) => checkArtifact(file));
  if (parsed.reduce((sum, file) => sum + file.sizeBytes, 0) > maxInlineBytes) throw new ApiError(413, 'Envie o manifesto e carregue os arquivos individualmente.');
  const manifest = validateManifest(input.manifest ?? parsed);
  const expected = new Map(manifest.map((entry) => [entry.path, entry]));
  const seen = new Set();
  for (const file of parsed) {
    const match = expected.get(file.path);
    if (!match || match.sha256 !== file.sha256 || match.sizeBytes !== file.sizeBytes || seen.has(file.path)) {
      throw new ApiError(400, 'Os arquivos enviados não correspondem ao manifesto.');
    }
    seen.add(file.path);
  }

  const names = await readdir(root);
  if (names.filter((name) => name.startsWith('release-')).length >= maxReleases) throw new ApiError(409, 'Limite de 24 releases locais atingido.');
  if (names.some((name) => name.toLowerCase() === `release-${id}`.toLowerCase())) throw new ApiError(409, 'Release já existe.');
  const staged = join(root, `.stage-${randomUUID()}`);
  const directory = join(staged, 'files');
  await mkdir(staged, { mode: 0o700 });
  try {
    await mkdir(directory, { mode: 0o700 });
    for (const file of parsed) await storeArtifact(directory, file);
    const record = { releaseId: id, createdAt: new Date().toISOString(), manifest, uploaded: [...seen] };
    await writeJson(join(staged, 'release.json'), record);
    await rename(staged, join(root, `release-${id}`));
    return publicRelease(record);
  } finally {
    await rm(staged, { recursive: true, force: true });
  }
}

async function append(root, id, input) {
  const directory = await releaseRoot(root, id);
  const metadata = await jsonAt(directory, ['release.json']);
  const record = metadata.value;
  const known = record.manifest.find((file) => file.path === input?.path);
  if (!known) throw new ApiError(400, 'O arquivo não consta no manifesto da release.');
  const file = checkArtifact(input, known);
  const folder = await childPath(directory, ['files']);
  if (!folder.stats.isDirectory()) throw new ApiError(503, 'Pasta de artefato inválida.');
  await storeArtifact(folder.path, file);
  if (!record.uploaded.includes(file.path)) {
    record.uploaded.push(file.path);
    await writeJson(metadata.path, record);
  }
  const active = await jsonAt(root, ['active.json'], true);
  return publicRelease(record, active.value);
}

async function activate(root, id, reload) {
  const journal = await jsonAt(root, ['activation.json'], true);
  if (journal.value) {
    const active = await jsonAt(root, ['active.json'], true);
    await restoreActive(active.path, journal.value.previous, reload);
    await rm(journal.path, { force: true });
  }
  const directory = await releaseRoot(root, id);
  const { value: record } = await jsonAt(directory, ['release.json']);
  if (record.uploaded.length !== record.manifest.length) throw new ApiError(409, 'A release ainda tem arquivos pendentes.');

  const active = await jsonAt(root, ['active.json'], true);
  if (active.value?.releaseId === id) return publicRelease(record, active.value);
  for (const file of record.manifest) {
    const target = await childPath(directory, ['files', ...artifactParts(file.path)]);
    const bytes = await readSafeFile(target.path, target.stats, maxUploadBytes);
    if (bytes.length !== file.sizeBytes || hash(bytes) !== file.sha256) throw new ApiError(409, 'O artefato mudou após o envio.');
  }

  const next = { releaseId: id, directory: `release-${id}/files`, activatedAt: new Date().toISOString() };
  await writeJson(journal.path, { previous: active.value ?? null });
  try {
    await writeJson(active.path, next);
    if (reload) await reload();
  } catch {
    await restoreActive(active.path, active.value, reload);
    await rm(journal.path, { force: true });
    throw new ApiError(502, 'A ativação falhou. O ponteiro anterior foi restaurado.');
  }
  await rm(journal.path, { force: true });
  return publicRelease(record, next);
}

async function restoreActive(path, previous, reload) {
  if (!previous) {
    await rm(path, { force: true });
    return;
  }
  await writeJson(path, previous);
  if (reload) {
    try {
      await reload();
    } catch {
      throw new ApiError(502, 'Ponteiro anterior restaurado. Verifique o estado do serviço antes de tentar novamente.');
    }
  }
}

export async function manageDeployments(root, action, input, release, reload) {
  if (action === 'list') {
    const active = await jsonAt(root, ['active.json'], true);
    const deployments = [];
    for (const name of await readdir(root)) {
      if (!name.startsWith('release-') || !releaseName.test(name.slice('release-'.length))) continue;
      const directory = await releaseRoot(root, name.slice('release-'.length));
      const { value } = await jsonAt(directory, ['release.json']);
      deployments.push(publicRelease(value, active.value));
    }
    return { deployments: deployments.sort((a, b) => b.createdAt.localeCompare(a.createdAt)) };
  }
  if (action === 'stage') return { deployment: await stage(root, input) };

  const id = releaseId(release);
  if (action === 'get') {
    const directory = await releaseRoot(root, id);
    const { value: record } = await jsonAt(directory, ['release.json']);
    const { value: active } = await jsonAt(root, ['active.json'], true);
    return { deployment: publicRelease(record, active), uploadedPaths: record.uploaded };
  }
  if (action === 'files') return { deployment: await append(root, id, input) };
  if (action === 'activate') return { deployment: await activate(root, id, reload) };
  throw new ApiError(404, 'Operação de deploy não encontrada.');
}
