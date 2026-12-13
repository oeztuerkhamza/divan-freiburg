# Hosting www.divan-freiburg.de

```
Besucher ──HTTPS (Cloudflare-Zertifikat)──▶ Cloudflare (Proxy, Cache)
          ──HTTPS :8443 (Origin-CA-Zertifikat)──▶ VPS 152.53.250.199, Container divan-web
```

- **Kein Let's Encrypt.** Besucher sehen nur das Zertifikat von Cloudflare, das Cloudflare selbst erneuert.
  Zwischen Cloudflare und dem VPS liegt ein Cloudflare-Origin-CA-Zertifikat (15 Jahre gültig).
- **Unabhängig von Karaarslan.** `divan-web` ist ein eigener nginx-Container auf Port 8443.
  `bikehaus-nginx` (80/443) wird nicht angefasst; Fehler dort treffen diese Seite nicht.
- **Rückweg:** In Cloudflare den A-Record wieder auf `45.131.66.181` (alter Webspace) setzen.
  Die Mail (MX `srv1.zoclouds.com`) läuft unabhängig davon weiter beim alten Anbieter.

## Dateien auf dem VPS (`/opt/divan`)

| Datei | Zweck |
|---|---|
| `docker-compose.yml`, `nginx.conf` | aus diesem Ordner, von Hand kopiert |
| `receive.sh` | Forced Command des Deploy-Schlüssels: entpackt den Upload, schaltet `releases/current` erst um, wenn `index.html` vollständig ist, behält 5 Releases |
| `certs/origin.pem`, `certs/origin.key` | Origin-CA-Zertifikat; der Schlüssel hat den Server nie verlassen (CSR: `certs/origin.csr`) |
| `releases/` | gehört `divan-deploy`; `current` → aktives Release |

Deploy: `.github/workflows/vps.yml` bei jedem Push auf `main`
(Secrets `VPS_HOST`, `VPS_SSH_KEY`, `VPS_KNOWN_HOSTS`; Nutzer `divan-deploy`, darf nur `receive.sh` ausführen).

## Cloudflare (Zone divan-freiburg.de)

- DNS: `A @` und `A www` → `152.53.250.199`, **Proxied** (orange). MX/TXT unverändert.
- SSL/TLS → Overview: **Full (strict)**. Edge Certificates: **Always Use HTTPS** an.
- Rules → Origin Rules: Hostname ist `divan-freiburg.de` oder `www.divan-freiburg.de` → Destination Port **8443**.
- SSL/TLS → Origin Server: Zertifikat aus `certs/origin.csr` (eigener Schlüssel), 15 Jahre.

## Änderungen am Server

```sh
scp deploy/nginx.conf deploy/docker-compose.yml root@152.53.250.199:/opt/divan/
ssh root@152.53.250.199 'cd /opt/divan && docker compose up -d && docker exec divan-web nginx -t && docker exec divan-web nginx -s reload'
```

Zurück auf ein älteres Release: `ln -sfn <id> /opt/divan/releases/current`.
