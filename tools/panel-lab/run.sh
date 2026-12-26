#!/bin/bash
set -euo pipefail
[[ ${GITHUB_ACTIONS:-} == true && ${RUNNER_ENVIRONMENT:-} == github-hosted ]] || exit 2
case "$1" in
  oceano192|oceano208|oceano216|oceano224|oceano256|oceano2048|aapanel|cloudpanel|hestia|coolify) ;;
  *) exit 2 ;;
esac
cd tools/panel-lab
sudo apt-get update -qq
sudo apt-get install -qq -y --no-install-recommends acl genisoimage cloud-image-utils qemu-system-x86 qemu-utils seabios > /dev/null
sudo setfacl -m "u:$(id -un):rw" /dev/kvm
img=debian-12-genericcloud-amd64.qcow2
url=https://cloud.debian.org/images/cloud/bookworm/latest
curl --retry 3 -fsSL "$url/$img" -o "$img"
curl -fsSL "$url/SHA512SUMS" | grep " $img$" | sha512sum -c -
qemu-img resize "$img" 24G
ram=2048
if [[ $1 == oceano* ]]; then ram=${1#oceano}; fi
mkdir bundle
touch bundle/info
if [[ $1 == oceano* ]];then
  curl -fsSL --retry 3 https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.6.0/oceanohub-community-0.6.0-linux-x64.tar.gz -o bundle/hub.tgz
  echo "25674f5233bd77ef68df740133a9330833d40008bcbdf3e6f4699495ebd80b70  bundle/hub.tgz" | sha256sum -c -
fi
genisoimage -quiet -R -o pkg.iso bundle
{ echo '#!/bin/bash'; echo "panel=$1"; cat guest.sh; } > user-data
printf 'instance-id: lab\nlocal-hostname: panel.example.org\n' > meta-data
cloud-localds seed.img user-data meta-data
timeout 1200 qemu-system-x86_64 -enable-kvm -cpu host -smp 2 -m "$ram" -display none -serial file:serial.log -no-reboot -drive file="$img",if=virtio,format=qcow2 -drive file=seed.img,format=raw,if=virtio -drive file=pkg.iso,format=raw,if=virtio,readonly=on -nic user,model=virtio-net-pci &
pid=$!
limit=180
if [[ $1 == oceano* ]];then limit=35;fi
for ((i=0;i<limit;i++)); do
  grep -aoE 'LAB: [A-Za-z0-9 ._=-]+' serial.log 2>/dev/null > result || :
  if ! cmp -s result previous; then cat result; cp result previous; fi
  if grep -q 'LAB: DONE' result; then kill "$pid" || :;exit 0;fi
  if grep -q 'LAB: FAILED' result || ! kill -0 "$pid";then break;fi
  if grep -iqE "Out of memory: Killed|Kernel panic" serial.log; then break;fi
  sleep 5
done
grep -aiE 'out of memory|kernel panic|failed to start' serial.log | cut -c1-120 | tail -5 || :
exit 1
