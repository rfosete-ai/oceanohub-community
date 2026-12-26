# Only run in a disposable guest launched by run.sh.
[[ -b /dev/vdc && -n ${panel:-} ]] || exit 2
set -Eeu
if [[ ${1:-} != ready ]];then
  systemd-run --no-block --property=After=cloud-final.service /bin/bash "$0" ready
  exit 0
fi
cd /root
log(){ echo "LAB: $*" >/dev/ttyS0; }
trap 'log FAILED-line-$LINENO' ERR
exec >/root/install.log 2>&1
export DEBIAN_FRONTEND=noninteractive
log boot
swapoff -a
if [[ $panel != oceano* ]];then
apt-get update -qq
apt-get install -y curl ca-certificates wget
fi
mem(){ awk '/^MemTotal:/{t=$2}/^MemAvailable:/{print int((t-$2)/1024)}' /proc/meminfo; }
log before-MiB=$(mem)
start=$SECONDS
case "$panel" in
oceano*)
 mount -o ro /dev/vdc /mnt
 tar -xzf /mnt/hub.tgz -C /opt
 cd /opt/oceanohub-community
 python3 -Es deploy/install.py --bundled --check
 python3 -Es deploy/install.py --bundled
 url=http://127.0.0.1:3420/
 ;;
hestia)
 curl -fsSL https://raw.githubusercontent.com/hestiacp/hestiacp/release/install/hst-install.sh -o go
 bash go --interactive no --hostname panel.example.org --email admin@example.org --clamav no --spamassassin no --force --port 8083
 url=https://127.0.0.1:8083/login/
 ;;
cloudpanel)
 curl -fsSL https://installer.cloudpanel.io/ce/v2/install.sh -o go
 DB_ENGINE=MARIADB_10.11 bash -x go || { tail -25 /root/install.log | sed "s/[^A-Za-z0-9 ._=-]/ /g;s/^/LAB: /" >/dev/ttyS0; log FAILED; exit 1; }
 url=https://127.0.0.1:8443/
 ;;
aapanel)
 curl -fsSL https://www.aapanel.com/script/install_6.0_en.sh -o go
 printf 'y\nn\n' | bash go aapanel
 d=/www/server/panel/data
 scheme=http
 if test -f "$d/ssl.pl"; then scheme=https;fi
 port=$(cat "$d/port.pl")
 if ! curl -ksS -o /dev/null --max-time 5 "$scheme://127.0.0.1:$port/";then
   if [[ $scheme == https ]];then scheme=http;else scheme=https;fi
 fi
 log "$scheme"
 url=$scheme://127.0.0.1:$(cat "$d/port.pl")$(cat "$d/admin_path.pl")
 ;;
coolify)
 curl -fsSL https://cdn.coollabs.io/coolify/install.sh -o go
 bash -x go || { tail -25 /root/install.log | sed "s/[^A-Za-z0-9 ._=-]/ /g;s/^/LAB: /" >/dev/ttyS0; log FAILED; exit 1; }
 url=http://127.0.0.1:8000/
 ;;
esac
log installer-seconds=$((SECONDS-start))
sleep 20
log after-MiB=$(mem)
python3 - "$url" <<'PY'
import urllib.request,sys,ssl,statistics,time
def status(kind, value):
    with open('/dev/ttyS0','w') as stream:
        print('LAB:',kind,value,file=stream)
sslctx=ssl._create_unverified_context()
import http.cookiejar
opener=urllib.request.build_opener(urllib.request.HTTPSHandler(context=sslctx),urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
times=[]
for i in range(6):
    start=time.monotonic()
    for j in range(60):
        try:
            with opener.open(sys.argv[1],timeout=10) as r:
                if r.status!=200 or len(r.read())<=100:
                    raise ValueError('Not a login page')
        except Exception as exc:
            status('completed',i*60+j)
            status(type(exc).__name__,getattr(exc,'code',0))
            raise
    if i: times.append(round((time.monotonic()-start)*1000,2))
print('LAB: HTTP-ms='+str(statistics.median(times)),file=open('/dev/ttyS0','w'))
PY
if [[ $panel == oceano* ]];then
  log publishing
  umask 022
  cd /tmp
  mkdir /tmp/web
  chmod 755 /tmp/web
  hub(){ runuser -u oceano -- env OCEANO_HOME=/var/lib/oceanohub /opt/oceanohub/oceanohub "$@" || { tail -1 /root/install.log | sed "s/[^A-Za-z0-9 ._=-]/ /g;s/^/LAB: /" >/dev/ttyS0; log FAILED-cli;exit 1; }; }
  echo base >/tmp/web/index.html
  chown -R oceano:oceano /tmp/web
  hub publish base /tmp/web
  for i in {1..6};do
    head -c 1048576 /dev/zero | tr '\0' "$i" >/tmp/web/index.html
    log publish-$i
    hub publish "sample-$i" /tmp/web
    python3 -c "import urllib.request as u; assert u.urlopen('http://127.0.0.1:8080/').read()==open('/tmp/web/index.html','rb').read()"
    hub activate base
    python3 -c "import urllib.request as u; assert u.urlopen('http://127.0.0.1:8080/').read().strip()==b'base'"
  done
  log rollback-ok
fi
log DONE
