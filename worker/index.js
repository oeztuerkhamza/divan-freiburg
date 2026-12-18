/* Divan Ocakbaşı auf Cloudflare. Die Seiten kommen unverändert aus dem Repo (Workers Static Assets).
   Dieser Code läuft nur für die Pfade unter assets.run_worker_first in wrangler.jsonc:
   - /admin/ und /api/admin/…: Der Inhaber ändert Preise und blendet Gerichte aus. Den Login übernimmt
     Cloudflare Access, hier wird dessen Token geprüft (ACCESS_TEAM, ACCESS_AUD).
   - /speisekarte/ und /<lang>/menu/: Die Änderungen aus D1 werden beim Ausliefern eingesetzt,
     sie sind also sofort online, ohne die Seiten neu zu bauen.
   Grundlage ist admin/menu.json (tools/build-seo.js); jedes Gericht hat dort und auf der Karte
   denselben Schlüssel (data-k). */

const MENU_PAGE = /^\/(?:speisekarte|([a-z]{2})\/menu)\/$/;
const PRICE = /^\d{1,3},\d{2}$/;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const p = url.pathname;
    if (p === '/admin' || p.startsWith('/admin/') || p.startsWith('/api/admin/')) return admin(req, env, url);
    const m = MENU_PAGE.exec(p);
    if (m && (req.method === 'GET' || req.method === 'HEAD')) return menuPage(req, env, m[1] || 'de');
    return env.ASSETS.fetch(req);
  }
};

/* ---- D1: eine Zeile je geändertem Gericht ---- */
let ready = null;
function db(env) {
  ready ??= env.DB.prepare(
    'CREATE TABLE IF NOT EXISTS overrides (k TEXT PRIMARY KEY, price TEXT, hidden INTEGER NOT NULL DEFAULT 0, updated_at TEXT NOT NULL, updated_by TEXT)'
  ).run().catch(err => { ready = null; throw err; });
  return ready.then(() => env.DB);
}

async function overrides(env) {
  const { results } = await (await db(env)).prepare('SELECT k, price, hidden, updated_at, updated_by FROM overrides').all();
  return results;
}

/* ---- Speisekarte mit den geänderten Preisen ---- */
const priceText = (p, lang) => (lang === 'en' ? '€' + p.replace(',', '.') : p + ' €');

async function menuPage(req, env, lang) {
  /* ohne If-None-Match: die Datei kann gleich sein, die Preise aus D1 nicht */
  const h = new Headers(req.headers);
  h.delete('if-none-match');
  h.delete('if-modified-since');
  const res = await env.ASSETS.fetch(new Request(req.url, { method: req.method, headers: h }));
  if (!res.ok || !(res.headers.get('content-type') || '').includes('text/html')) return res;
  let ov;
  try {
    ov = new Map((await overrides(env)).map(r => [r.k, r]));
  } catch (err) {
    console.error('D1', err); // lieber die Preise aus dem Repo als gar keine Karte
    return res;
  }
  const out = new Headers(res.headers);
  out.delete('etag');
  out.delete('content-length');
  out.set('cache-control', 'no-cache');
  const page = new Response(res.body, { status: res.status, headers: out });
  if (!ov.size) return page;

  let cur = null, ld = '';
  return new HTMLRewriter()
    .on('li.mk-item', {
      element(el) {
        cur = ov.get(el.getAttribute('data-k')) || null;
        if (cur && cur.hidden) el.remove();
      }
    })
    .on('li.mk-item .mk-price', {
      element(el) { if (cur && cur.price) el.setInnerContent(priceText(cur.price, lang)); }
    })
    .on('script[type="application/ld+json"]', {
      text(t) {
        ld += t.text;
        if (!t.lastInTextNode) { t.remove(); return; }
        t.replace(patchLd(ld, ov), { html: true });
        ld = '';
      }
    })
    .transform(page);
}

/* Strukturierte Daten für Google: gleiche Preise, ausgeblendete Gerichte fehlen */
function patchLd(text, ov) {
  let data;
  try { data = JSON.parse(text); } catch { return text; }
  (function walk(o) {
    if (Array.isArray(o)) { o.forEach(walk); return; }
    if (!o || typeof o !== 'object') return;
    if (Array.isArray(o.hasMenuItem)) o.hasMenuItem = o.hasMenuItem.filter(it => !(ov.get(it.identifier) || {}).hidden);
    const x = o['@type'] === 'MenuItem' ? ov.get(o.identifier) : null;
    if (x && x.price) o.offers = { '@type': 'Offer', price: x.price.replace(',', '.'), priceCurrency: 'EUR' };
    Object.values(o).forEach(walk);
  })(data);
  return '\n' + JSON.stringify(data, null, 2).replace(/</g, '\\u003c') + '\n';
}

/* ---- Admin ---- */
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

async function baseMenu(env, url) {
  const res = await env.ASSETS.fetch(new Request(new URL('/admin/menu.json', url)));
  if (!res.ok) throw new Error('admin/menu.json: HTTP ' + res.status);
  return res.json();
}

async function admin(req, env, url) {
  const user = await accessUser(req, env, url);
  if (!user) {
    return new Response('Kein Zugang. Bitte über https://www.divan-freiburg.de/admin/ anmelden.', {
      status: 403, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' }
    });
  }
  if (url.pathname === '/api/admin/menu' && req.method === 'GET') {
    return json({ user, menu: await baseMenu(env, url), overrides: await overrides(env) });
  }
  if (url.pathname === '/api/admin/save' && req.method === 'POST') return save(req, env, url, user);
  if (url.pathname.startsWith('/api/')) return json({ error: 'not_found' }, 404);
  const res = await env.ASSETS.fetch(req);
  const h = new Headers(res.headers);
  h.set('cache-control', 'no-store');
  h.set('x-robots-tag', 'noindex');
  return new Response(res.body, { status: res.status, headers: h });
}

async function save(req, env, url, user) {
  if (req.headers.get('origin') !== url.origin) return json({ error: 'origin' }, 403);
  let body;
  try { body = await req.json(); } catch { return json({ error: 'json' }, 400); }
  const changes = Array.isArray(body && body.changes) ? body.changes : null;
  if (!changes || !changes.length || changes.length > 500) return json({ error: 'changes' }, 400);
  const base = new Map((await baseMenu(env, url)).categories.flatMap(c => c.items.map(i => [i.k, i])));
  const d = await db(env), now = new Date().toISOString(), stmts = [];
  for (const c of changes) {
    const it = base.get(c && c.k);
    if (!it) return json({ error: 'unknown', k: c && c.k }, 400);
    const price = typeof c.price === 'string' ? c.price.trim() : '';
    if (price && !PRICE.test(price)) return json({ error: 'price', k: c.k }, 400);
    const p = price && price !== it.price ? price : null; // gleicher Preis wie in der Karte = keine Änderung
    if (!p && !c.hidden) {
      stmts.push(d.prepare('DELETE FROM overrides WHERE k = ?1').bind(c.k));
    } else {
      stmts.push(d.prepare(
        'INSERT INTO overrides (k, price, hidden, updated_at, updated_by) VALUES (?1, ?2, ?3, ?4, ?5) ' +
        'ON CONFLICT(k) DO UPDATE SET price = ?2, hidden = ?3, updated_at = ?4, updated_by = ?5'
      ).bind(c.k, p, c.hidden ? 1 : 0, now, user));
    }
  }
  await d.batch(stmts);
  return json({ ok: true, saved: stmts.length });
}

/* Cloudflare Access setzt nach dem Login das Token Cf-Access-Jwt-Assertion. Geprüft werden Signatur,
   Aussteller, Anwendung (AUD) und Ablauf. DEV_LOGIN (nur .dev.vars) gilt allein auf localhost. */
let certs = null, certsAt = 0;
const b64bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '=')), c => c.charCodeAt(0));
const b64text = s => new TextDecoder().decode(b64bytes(s));

async function accessUser(req, env, url) {
  if (env.DEV_LOGIN && (url.hostname === 'localhost' || url.hostname === '127.0.0.1')) return env.DEV_LOGIN;
  const token = req.headers.get('cf-access-jwt-assertion');
  const team = env.ACCESS_TEAM, aud = env.ACCESS_AUD;
  if (!token || !team || !aud) return null;
  try {
    const [h, p, s] = token.split('.');
    const head = JSON.parse(b64text(h)), claims = JSON.parse(b64text(p));
    if (head.alg !== 'RS256') return null;
    const iss = `https://${team}.cloudflareaccess.com`;
    if (!certs || Date.now() - certsAt > 3600e3) {
      certs = (await (await fetch(iss + '/cdn-cgi/access/certs')).json()).keys;
      certsAt = Date.now();
    }
    const jwk = certs.find(k => k.kid === head.kid);
    if (!jwk) { certsAt = 0; return null; } // Schlüssel gewechselt: beim nächsten Mal neu laden
    const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64bytes(s), new TextEncoder().encode(h + '.' + p));
    const auds = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
    if (!ok || claims.iss !== iss || !auds.includes(aud) || !(claims.exp * 1000 > Date.now())) return null;
    return claims.email || 'unbekannt';
  } catch (err) {
    console.error('Access', err);
    return null;
  }
}
