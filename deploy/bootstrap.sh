#!/usr/bin/env bash
set -euo pipefail
install_community() (
  [[ $(uname -s) == Linux && -d /run/systemd/system ]] || { echo 'Linux with systemd required' >&2; exit 1; }
  [[ $EUID == 0 ]] || { echo "Run with sudo bash" >&2; exit 1; }
  for cmd in curl sha256sum python3 tar systemctl mktemp; do command -v "$cmd" >/dev/null; done
  case $(uname -m) in
    x86_64) arch=x64; hash=25674f5233bd77ef68df740133a9330833d40008bcbdf3e6f4699495ebd80b70 ;;
    aarch64|arm64) arch=arm64; hash=7918e86c7269d19de6890da780c3046c77a4b62f1657e4fac537245fa0b66ebc ;;
    *) echo 'Unsupported CPU' >&2; exit 1 ;;
  esac
  dir=$(mktemp -d /tmp/oceano.XXXXXXXX)
  trap 'rm -rf -- "$dir"' EXIT
  cd "$dir"
  file="oceanohub-community-0.6.0-linux-$arch.tar.gz"
  curl -fsSL --proto '=https' --proto-redir '=https' --retry 2 -o "$file" "https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.6.0/$file"
  printf '%s  %s\n' "$hash" "$file" | sha256sum -c -
  tar -xzf "$file"
  cd oceanohub-community
  python3 -Es deploy/install.py --bundled --check
  python3 -Es deploy/install.py --bundled
)
install_community
