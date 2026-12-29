#!/usr/bin/env bash
set -euo pipefail
install_community() (
  [[ $(uname -s) == Linux && -d /run/systemd/system ]] || { echo 'Linux with systemd required' >&2; exit 1; }
  [[ $EUID == 0 ]] || { echo "Run with sudo bash" >&2; exit 1; }
  if (( $# != 0 )) && { (( $# != 4 )) || [[ $1 != --wordpress ]]; }; then
    echo 'Usage: sudo bash install.sh [--wordpress DOMAIN LOCALE site|blog|shop]' >&2
    exit 2
  fi
  for cmd in curl sha256sum python3 tar systemctl mktemp; do command -v "$cmd" >/dev/null; done
  case $(uname -m) in
    x86_64) arch=x64; hash=0b32459ee70645bfe8c2979ae0ab00de8009499c294691983f12105c69950fc3 ;;
    aarch64|arm64) arch=arm64; hash=b327f1dbfa209c373c8b30419121fa6f59d60a017e78e93cc66be4de3af4d42f ;;
    *) echo 'Unsupported CPU' >&2; exit 1 ;;
  esac
  dir=$(mktemp -d /tmp/oceano.XXXXXXXX)
  trap 'rm -rf -- "$dir"' EXIT
  cd "$dir"
  file="oceanohub-community-0.7.0-linux-$arch.tar.gz"
  curl -q -fsSL --proto '=https' --proto-redir '=https' --retry 2 -o "$file" "https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/$file"
  printf '%s  %s\n' "$hash" "$file" | sha256sum -c -
  tar -xzf "$file"
  cd oceanohub-community
  python3 -Es deploy/install.py --bundled --check
  if (( $# )); then
    python3 -I deploy/wordpress/guided.py "$2" --locale "$3" --profile "$4" --new-server-check
  fi
  python3 -Es deploy/install.py --bundled
  if (( $# )); then
    python3 -I /opt/oceanohub/wordpress/guided.py "$2" --locale "$3" --profile "$4"
  fi
)
install_community "$@"
