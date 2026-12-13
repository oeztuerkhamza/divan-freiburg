#!/bin/sh
# Forced command of the divan-deploy SSH key (/home/divan-deploy/.ssh/authorized_keys):
#   command="/opt/divan/receive.sh",restrict ssh-ed25519 AAAA... divan-deploy
# Reads a .tar.gz of the site from stdin, unpacks it into a new release and switches
# releases/current to it in one rename. A broken upload never goes live; the last 5 releases stay.
set -eu
REL=/opt/divan/releases
ID=$(date -u +%Y%m%d%H%M%S)
TMP="$REL/.incoming-$ID"

mkdir "$TMP"
trap 'rm -rf "$TMP"' EXIT
tar -xzf - -C "$TMP" --no-same-owner --no-same-permissions

[ -s "$TMP/index.html" ] || { echo "FEHLER: index.html fehlt, nichts veröffentlicht" >&2; exit 1; }
grep -q '</html>' "$TMP/index.html" || { echo "FEHLER: index.html unvollständig, nichts veröffentlicht" >&2; exit 1; }

chmod -R a+rX "$TMP"
mv "$TMP" "$REL/$ID"
trap - EXIT
ln -sfn "$ID" "$REL/.current-new"
mv -T "$REL/.current-new" "$REL/current"
echo "Live: $ID"

# keep the newest 5 releases
ls -1d "$REL"/2* 2>/dev/null | sort -r | tail -n +6 | xargs -r rm -rf
