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
    x86_64) arch=x64; hash=164b837d9a59947314545bfd540acf4e6e92a1cc221d0abd0d559c182d8a2835 ;;
    aarch64|arm64) arch=arm64; hash=5114c868f26491e6886c20a7b00557bb010fc29aa7d875bf4e459cb4a047ba7c ;;
    *) echo 'Unsupported CPU' >&2; exit 1 ;;
  esac
  dir=$(mktemp -d /tmp/oceano.XXXXXXXX)
  trap 'rm -rf -- "$dir"' EXIT
  cd "$dir"
  file="oceanohub-community-0.7.1-linux-$arch.tar.gz"
  curl -q -fsSL --proto '=https' --proto-redir '=https' --retry 2 -o "$file" "https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/$file"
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
