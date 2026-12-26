#!/bin/bash
set -euo pipefail
cd tools/panel-lab
sudo apt-get update -qq
sudo apt-get install -qq -y --no-install-recommends acl cloud-image-utils qemu-system-x86 qemu-utils seabios > /dev/null
sudo setfacl -m "u:$(id -un):rw" /dev/kvm
img=debian-12-genericcloud-amd64.qcow2
url=https://cloud.debian.org/images/cloud/bookworm/latest
curl --retry 3 -fsSL "$url/$img" -o "$img"
curl -fsSL "$url/SHA512SUMS" | grep " $img$" | sha512sum -c -
qemu-img resize "$img" 24G
ram=2048
if [[ $1 == oceano* ]]; then ram=${1#oceano}; fi
{ echo '#!/bin/bash'; echo "panel=$1"; cat guest.sh; } > user-data
printf 'instance-id: lab\nlocal-hostname: panel.example.org\n' > meta-data
cloud-localds seed.img user-data meta-data
timeout 1200 qemu-system-x86_64 -enable-kvm -cpu host -smp 2 -m "$ram" -display none -serial file:serial.log -no-reboot -drive file="$img",if=virtio,format=qcow2 -drive file=seed.img,format=raw,if=virtio -nic user,model=virtio-net-pci &
pid=$!
for i in {1..235}; do
  grep -aoE 'LAB: [A-Za-z0-9 ._=-]+' serial.log 2>/dev/null > result || :
  if ! cmp -s result previous; then cat result; cp result previous; fi
  if grep -q 'LAB: DONE' result; then kill "$pid" || :;exit 0;fi
  if grep -q 'LAB: FAILED' result || ! kill -0 "$pid";then break;fi
  if grep -iqE "Out of memory: Killed|Kernel panic" serial.log; then break;fi
  sleep 5
done
grep -aiE 'out of memory|kernel panic|failed to start' serial.log | cut -c1-120 | tail -5 || :
exit 1
