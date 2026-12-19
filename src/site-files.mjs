import { randomUUID } from 'node:crypto';
import { constants } from 'node:fs';
import { lstat, open, realpath, rename, rm } from 'node:fs/promises';
import { dirname, isAbsolute, join, parse, relative, resolve, sep } from 'node:path';
import { ApiError } from './protocol.mjs';

export const maxUploadBytes = 8 * 1024 * 1024;
const reservedName = /^(?:CON|PRN|AUX|NUL|COM[1-9¹²³]|LPT[1-9¹²³])(?:\.|$)/i;
const temporaryPrefix = '.oceano-write-';

export function relativeParts(value, allowRoot = false) {
  if (value === '' && allowRoot) return [];
  if (typeof value !== 'string' || value.length === 0 || value.length > 1024) {
    throw new ApiError(400, 'Caminho inválido.');
  }
  const parts = value.split('/');
  if (parts.some((part) => !part || part.length > 255 || part === '.' || part === '..' ||
      /[\u0000-\u001f\u007f\\:"<>|?*]/u.test(part) || /[. ]$/.test(part) || reservedName.test(part) ||
      part.toLowerCase().startsWith(temporaryPrefix))) {
    throw new ApiError(400, 'Caminho inválido.');
  }
  return parts;
}

export function within(base, candidate) {
  const fromBase = relative(base, candidate);
  return fromBase === '' || (!isAbsolute(fromBase) && fromBase !== '..' && !fromBase.startsWith(`..${sep}`));
}

function checkType(stats, directory, owned) {
  if (!(directory ? stats.isDirectory() : stats.isFile() && stats.nlink === 1) || stats.isSymbolicLink()) {
    throw new ApiError(403, 'Tipo de arquivo indisponível neste site.');
  }
  if (owned && process.platform !== 'win32' && (stats.uid !== process.getuid() || (stats.mode & 0o022) !== 0)) {
    throw new ApiError(403, 'O diretório ou arquivo precisa de permissões exclusivas do agente.');
  }
  return stats;
}

export async function trustedDirectory(directory, { owned = true } = {}) {
  const fullPath = resolve(directory);
  let cursor = parse(fullPath).root;
  const parts = relative(cursor, fullPath).split(sep).filter(Boolean);
  for (const part of parts) {
    cursor = join(cursor, part);
    const stats = await lstat(cursor);
    checkType(stats, true, owned && cursor === fullPath);
  }
  if (parts.length === 0) throw new ApiError(403, 'A raiz do sistema é inválida como diretório de site.');
  return realpath(fullPath);
}

export async function childPath(root, parts, { allowMissing = false } = {}) {
  let cursor = root;
  let stats = checkType(await lstat(root), true, true);
  for (const [index, part] of parts.entries()) {
    cursor = join(cursor, part);
    const final = index === parts.length - 1;
    try {
      stats = await lstat(cursor);
    } catch (error) {
      if (error.code === 'ENOENT' && final && allowMissing) return { path: cursor, stats: null };
      throw error;
    }
    checkType(stats, !final || stats.isDirectory(), true);
  }
  return { path: cursor, stats };
}

export function decodeBase64(value, limit = maxUploadBytes) {
  if (typeof value !== 'string' || value.length > 4 * Math.ceil(limit / 3)) throw new ApiError(413, 'Arquivo excede o tamanho permitido.');
  if (value.length % 4 !== 0 || !/^[A-Za-z0-9+/]*={0,2}$/.test(value)) throw new ApiError(400, 'Conteúdo Base64 inválido.');
  const bytes = Buffer.from(value, 'base64');
  if (bytes.length > limit) throw new ApiError(413, 'Arquivo excede o tamanho permitido.');
  if (bytes.toString('base64') !== value) throw new ApiError(400, 'Conteúdo Base64 inválido.');
  return bytes;
}

export async function readSafeFile(path, stats, limit) {
  checkType(stats, false, true);
  if (stats.size > limit) throw new ApiError(413, 'Arquivo excede o tamanho permitido.');
  const handle = await open(path, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
  try {
    const current = checkType(await handle.stat(), false, true);
    if (current.dev !== stats.dev || current.ino !== stats.ino) throw new ApiError(409, 'O arquivo foi alterado.');
    if (current.size > limit) throw new ApiError(413, 'Arquivo excede o tamanho permitido.');
    const buffer = Buffer.alloc(current.size);
    let offset = 0;
    while (offset < buffer.length) {
      const { bytesRead } = await handle.read(buffer, offset, buffer.length - offset, offset);
      if (bytesRead === 0) throw new ApiError(409, 'O arquivo foi alterado.');
      offset += bytesRead;
    }
    return buffer;
  } finally {
    await handle.close();
  }
}

export async function writeAtomic(path, bytes) {
  const temporary = join(dirname(path), `${temporaryPrefix}${randomUUID()}`);
  let handle;
  try {
    handle = await open(temporary, 'wx', 0o600);
    await handle.writeFile(bytes);
    await handle.sync();
    await handle.close();
    handle = undefined;
    await rename(temporary, path);
  } finally {
    await handle?.close();
    await rm(temporary, { force: true });
  }
}
