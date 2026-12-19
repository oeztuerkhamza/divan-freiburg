#!/usr/bin/env node
/* Holt die Speisekarte aus dem Portal (breisgau-digital.de/m/divan/karte.json) und legt sie als
   tools/menu.<lang>.json ab (15 Sprachen). Danach baut `node tools/build-seo.js` daraus /speisekarte/.
   Gepflegt wird die Karte im Portal; hier wird nichts von Hand geändert.
   Schlägt der Abruf fehl oder sieht die Antwort nicht nach einer Karte aus, bleiben die Dateien,
   wie sie sind, und das Skript endet mit Fehler: lieber die Karte von gestern als eine leere Seite. */
const fs = require('fs');
const path = require('path');

const API = 'https://breisgau-digital.de/m/divan/karte.json';
const LANGS = require('./menu-i18n.js').MENU_LANGS;

function check(m, l) {
  if (!m || !Array.isArray(m.categories) || m.categories.length < 3) throw new Error(`${l}: keine Rubriken`);
  const items = m.categories.reduce((n, c) => n + (Array.isArray(c.items) ? c.items.length : 0), 0);
  if (items < 50) throw new Error(`${l}: nur ${items} Gerichte`);
  for (const c of m.categories) {
    if (typeof c.title !== 'string' || !c.title) throw new Error(`${l}: Rubrik ohne Titel`);
    for (const i of c.items) if (typeof i.name !== 'string' || !i.name) throw new Error(`${l}: Gericht ohne Namen in ${c.title}`);
  }
  return items;
}

(async () => {
  const out = {};
  for (const l of LANGS) {
    const res = await fetch(`${API}?l=${l}&t=${Date.now()}`, { headers: { accept: 'application/json' }, cache: 'no-store' }); // t: an Vercels 5-Minuten-Cache vorbei
    if (!res.ok) throw new Error(`${l}: HTTP ${res.status}`);
    const m = await res.json();
    const n = check(m, l);
    out[l] = m;
    console.log(`${l}: ${m.categories.length} Rubriken, ${n} Gerichte, Stand ${m.updatedAt}`);
  }
  for (const l of LANGS) {
    fs.writeFileSync(path.join(__dirname, `menu.${l}.json`), JSON.stringify(out[l], null, 1) + '\n');
  }
})().catch(err => {
  console.error('Speisekarte nicht geholt:', err.message);
  process.exit(1);
});
