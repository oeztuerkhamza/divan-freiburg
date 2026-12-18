#!/usr/bin/env node
/* Generates the static SEO pages (German at /slug/, English at /en/slug/), the start page in the other 14 languages
   (/en/, /tr/, … from index.html and i18n/<lang>.js), sitemap.xml and robots.txt.
   No dependencies: `node tools/build-seo.js`. Content lives in tools/seo-content.js, styles in page.css.
   Changing the domain = edit SITE in seo-content.js and run this again. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const C = require('./seo-content.js');
const { SITE, TEL, MENU_URL, LIEFERANDO, WOLT, ROUTE, INSTAGRAM, GOOGLE_MAPS, GEO, BUILT, DIST, T, pages } = C;

const ROOT = path.join(__dirname, '..');
const LANGS = ['de', 'en'];
/* Die Speisekarte gibt es zusätzlich in den 13 weiteren Sprachen des Portals (/tr/menu/, /ar/menu/, …). */
const MI = require('./menu-i18n.js');
const MENU_LANGS = MI.MENU_LANGS;
for (const l of MENU_LANGS) {
  if (LANGS.includes(l)) continue;
  /* tools/i18n/<lang>.js: übrige UI-Texte und die übersetzten SEO-Seiten (gleiche Slugs wie Englisch) */
  const file = path.join(__dirname, 'i18n', l + '.js');
  const X = fs.existsSync(file) ? require(file) : { t: {}, pages: {} };
  T[l] = Object.assign({}, T.en, MI.UI[l].t, X.t, { lang: l, dir: MI.RTL[l] ? 'rtl' : 'ltr' });
  const menuPage = pages.find(p => p.menu);
  menuPage.slug[l] = 'menu';
  menuPage[l] = Object.assign({ short: '', body: '[[menu]][[halal]]' }, MI.UI[l].c, X.menu || {});
  for (const p of pages) {
    if (p.menu || !X.pages[p.id]) continue;
    p.slug[l] = p.slug.en;
    p[l] = X.pages[p.id];
  }
}
const langsOf = p => MENU_LANGS.filter(l => p[l]);
/* Seiten, die es in einer Sprache nicht gibt, verlinken auf die englische Fassung. */
const linkLang = (p, l) => (p.slug[l] ? l : 'en');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const plain = h => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const slugOf = (p, l) => p.slug[l];
const dirOf = (p, l) => (l === 'de' ? '' : l + '/') + slugOf(p, l) + '/';
const urlOf = (p, l) => `${SITE}/${dirOf(p, l)}`;
const rootRel = l => (l === 'de' ? '../' : '../../');
const homeUrl = l => SITE + '/' + (l === 'de' ? '' : l + '/');
/* styles.css trägt auf der Startseite eine Version gegen alte Kopien im Cache; die SEO-Seiten übernehmen sie */
const STYLES_V = (fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').match(/styles\.css\?v=(\d+)/) || [])[1];
if (!STYLES_V) throw new Error('index.html: styles.css?v=… not found');
/* [[halal]] in einer FAQ-Antwort: Halal-Zertifikat des Döner-Lieferanten (Bild öffnet groß) */
const HALAL_RE = /\[\[halal\]\]/g;
const halalFig = l => {
  const src = `${rootRel(l)}img/halal-zertifikat.webp`, cap = esc(T[l].halalCap);
  return `<figure class="pg-figure pg-cert"><a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${cap}" width="747" height="1048" loading="lazy" decoding="async"></a><figcaption>${cap}</figcaption></figure>`;
};
/* relative link from a page in language `from` to page `p` in language `to` */
/* Short link label: the page title up to the first colon (also the full-width one in Chinese); the menu and a colon-less FAQ title use the UI words. */
const navLabel = (p, l) => {
  if (p.menu) return T[l].navMenu;
  const title = p[l].title.split(' | ')[0];
  return p.id === 'faq' && !/[:：]/.test(title) ? T[l].faqTitle : title.split(/[:：]/)[0].trim();
};
const relTo = (from, p, to) => (from === 'de' ? '../' : '../../') + dirOf(p, to);
const byId = id => pages.find(p => p.id === id);

/* ---- Speisekarte (/speisekarte/, /en/menu/): Daten aus tools/menu.<lang>.json, siehe tools/fetch-menu.js ---- */
const MENUS = Object.fromEntries(MENU_LANGS.map(l => [l, JSON.parse(fs.readFileSync(path.join(__dirname, `menu.${l}.json`), 'utf8'))]));
const OWN_MENU = SITE + '/' + byId('menu').slug.de + '/';
const ALLERGENS = {
  ...Object.fromEntries(Object.entries(MI.ALG).map(([l, names]) => [l, Object.fromEntries(MI.ALG_KEYS.map((k, i) => [k, names[i]]))])),
  de: { gluten: 'Gluten', krebstiere: 'Krebstiere', eier: 'Eier', fisch: 'Fisch', erdnuesse: 'Erdnüsse', soja: 'Soja', milch: 'Milch', schalenfruechte: 'Schalenfrüchte', sellerie: 'Sellerie', senf: 'Senf', sesam: 'Sesam', sulfite: 'Sulfite', lupinen: 'Lupinen', weichtiere: 'Weichtiere' },
  en: { gluten: 'gluten', krebstiere: 'crustaceans', eier: 'eggs', fisch: 'fish', erdnuesse: 'peanuts', soja: 'soy', milch: 'milk', schalenfruechte: 'tree nuts', sellerie: 'celery', senf: 'mustard', sesam: 'sesame', sulfite: 'sulphites', lupinen: 'lupin', weichtiere: 'molluscs' }
};
/* Anker je Rubrik aus dem deutschen Titel, in beiden Sprachen gleich (die Startseite verlinkt darauf). */
const anchor = t => t.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').replace(/&/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const catIds = MENUS.de.categories.map(c => anchor(c.title));
/* Fester Schlüssel je Gericht (Rubrik/deutscher Name), in allen Sprachen gleich. Die Admin-Seite speichert
   Preisänderungen darunter in D1, worker/index.js setzt sie beim Ausliefern in die Karte ein. */
const itemKeys = MENUS.de.categories.map((c, i) => {
  const seen = {};
  return c.items.map(it => {
    const k = catIds[i] + '/' + (anchor(it.name) || 'gericht');
    seen[k] = (seen[k] || 0) + 1;
    return seen[k] > 1 ? k + '-' + seen[k] : k;
  });
});
const priceOk = p => /^\d{1,3},\d{2}$/.test(p || '');
const priceText = (p, l) => !p ? '' : priceOk(p) ? (l === 'en' ? '€' + p.replace(',', '.') : p + ' €') : p;
const hoursText = (h, l) => h.replace('-', '–') + (T[l].menuTime ? ' ' + T[l].menuTime : '');
const dateText = (iso, l) => { const d = new Date(iso); return l === 'de' ? d.toLocaleDateString('de-DE', { timeZone: 'Europe/Berlin' }) : d.toLocaleDateString(l === 'en' ? 'en-GB' : l, { timeZone: 'Europe/Berlin', day: 'numeric', month: 'long', year: 'numeric' }); };

function menuHtml(l) {
  const t = T[l], m = MENUS[l];
  const jump = `<nav class="mk-jump" aria-label="${esc(t.menuJump)}">` + m.categories.map((c, i) => `<a href="#${catIds[i]}">${esc(c.title)}</a>`).join('') + '</nav>';
  const note = m.allergenFilter === false ? `<p class="mk-note">${esc(t.menuAllergenNote)}</p>` : '';
  /* Kellner lesen Deutsch: in jeder anderen Sprache steht der deutsche Name klein darunter (gleiche Reihenfolge wie die deutsche Karte). */
  const deCat = i => (l === 'de' ? null : MENUS.de.categories[i]);
  const cats = m.categories.map((c, i) => {
    const dc = deCat(i);
    const items = c.items.map((it, j) => {
      const dn = dc && dc.items[j] && dc.items[j].name !== it.name ? dc.items[j].name : '';
      const alg = Array.isArray(it.allergens) && it.allergens.length ? `<p class="mk-alg">${esc(t.menuContains)}: ${it.allergens.map(a => ALLERGENS[l][a] || a).join(', ')}</p>` : '';
      const diet = it.diet === 'vegan' ? `<span class="mk-diet">${esc(t.menuVegan)}</span>` : it.diet === 'vegetarian' ? `<span class="mk-diet">${esc(t.menuVeggie)}</span>` : '';
      const img = /^https:\/\//.test(it.img || '') ? `<img src="${esc(it.img)}" alt="${esc(it.name)}" width="72" height="72" loading="lazy" decoding="async">` : '';
      return `<li class="mk-item${img ? ' has-img' : ''}" data-k="${(itemKeys[i] || [])[j] || ''}">${img}<div class="mk-main"><h3>${it.num ? `<span class="mk-num">${esc(it.num)}</span>` : ''}${esc(it.name)}${diet}</h3>${dn ? `<p class="mk-de" lang="de" dir="ltr">${esc(dn)}</p>` : ''}${it.desc ? `<p class="mk-desc">${esc(it.desc)}</p>` : ''}${alg}</div><span class="mk-price">${esc(priceText(it.price, l))}</span></li>`;
    }).join('\n');
    return `<section class="mk-cat" id="${catIds[i]}" aria-labelledby="${catIds[i]}-h">
<h2 id="${catIds[i]}-h">${esc(c.title)}${dc && dc.title !== c.title ? ` <span class="mk-de-cat" lang="de" dir="ltr">${esc(dc.title)}</span>` : ''}${c.hours ? ` <span class="mk-hours">${esc(hoursText(c.hours, l))}</span>` : ''}</h2>
${c.note ? `<p class="mk-cat-note">${esc(c.note)}</p>\n` : ''}<ul class="mk-list">
${items}
</ul>
</section>`;
  }).join('\n');
  const foot = `<p class="mk-foot">${esc(t.menuPriceNote)} ${esc(t.menuAsOf)}: ${esc(dateText(m.updatedAt, l))}. <a href="${MENU_URL}${l === 'de' ? '' : '?l=' + l}" target="_blank" rel="noopener">${esc(t.menuQr)}</a></p>`;
  return `${jump}\n${note}\n${cats}\n${foot}`;
}

function menuLd(l, url) {
  const m = MENUS[l];
  const num = p => priceOk(p) ? p.replace(',', '.') : undefined;
  return {
    '@type': 'Menu', '@id': url + '#menu', url, name: l === 'de' ? 'Speisekarte Divan Ocakbaşı' : 'Menu Divan Ocakbaşı', inLanguage: l,
    hasMenuSection: m.categories.map((c, i) => ({
      '@type': 'MenuSection', '@id': url + '#' + catIds[i], name: c.title, description: c.note,
      hasMenuItem: c.items.map((it, j) => ({
        '@type': 'MenuItem', identifier: (itemKeys[i] || [])[j], name: it.name, description: it.desc, image: /^https:\/\//.test(it.img || '') ? it.img : undefined,
        suitableForDiet: it.diet === 'vegan' ? 'https://schema.org/VeganDiet' : it.diet === 'vegetarian' ? 'https://schema.org/VegetarianDiet' : undefined,
        offers: num(it.price) ? { '@type': 'Offer', price: num(it.price), priceCurrency: 'EUR' } : undefined
      }))
    }))
  };
}

function distTable(l, keys) {
  const t = T[l];
  const rows = keys.map(k => DIST[k]).filter(Boolean).sort((a, b) => a[2] - b[2]);
  const fmt = m => {
    let s = m >= 1000 ? (m / 1000).toFixed(2).replace(/0$/, '') + ' km' : m + ' m';
    if (l === 'de') s = s.replace('.', ',');
    return `${t.approx} ${s}`;
  };
  return `<table class="dist"><caption>${esc(t.distCaption)}</caption><thead><tr>${t.distCols.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>` +
    rows.map(r => `<tr><th scope="row">${esc(l === 'de' ? r[0] : r[1])}</th><td>${fmt(r[2])}</td><td>${t.approx} ${r[3]} ${t.min}</td></tr>`).join('') +
    '</tbody></table>';
}

function factsBox(l) {
  const t = T[l];
  return `<div class="facts-box"><h2>${esc(t.factsTitle)}</h2><dl>
<div><dt>${esc(t.address)}</dt><dd>Bertoldstraße 54<br>79098 Freiburg im Breisgau</dd></div>
<div><dt>${esc(t.phone)}</dt><dd><a href="tel:${TEL}" dir="ltr">0761 2927151</a></dd></div>
<div><dt>${esc(t.hours)}</dt><dd>${esc(t.hoursVal)}</dd></div>
<div><dt>${esc(t.lunch)}</dt><dd>${esc(t.lunchVal)}</dd></div>
</dl></div>`;
}

function renderBody(p, l) {
  const t = T[l], c = p[l];
  const fig = p.img
    ? `<figure class="pg-figure"><img src="${rootRel(l)}img/${p.img.src.replace(/\.jpg$/, '.webp')}" alt="${esc(c.figAlt)}" width="${p.img.w}" height="${p.img.h}" loading="lazy"></figure>`
    : '';
  /* Drei Fotos des Gastraums */
  const r = rootRel(l), a = t.tourAlt;
  const tour = '<div class="pg-tour">'
    + ['tisch-vorhang', 'tische-theke', 'wandbild-derwische'].map((n, i) => `<figure><img src="${r}img/${n}.webp" alt="${esc(a[i])}" width="900" height="1200" loading="lazy" decoding="async"></figure>`).join('')
    + '</div>';
  return c.body
    .replace(/\[\[menu\]\]/g, () => menuHtml(l))
    .replace(/\[\[fig\]\]/g, fig)
    .replace(/\[\[tour\]\]/g, tour)
    .replace(HALAL_RE, () => halalFig(l))
    .replace(/\[\[facts\]\]/g, factsBox(l))
    .replace(/\[\[dist:([a-z,]+)\]\]/g, (_, ks) => distTable(l, ks.split(',')))
    .replace(/\[\[link:([a-z]+)\|([^\]]+)\]\]/g, (_, id, text) => {
      const target = byId(id);
      if (!target) throw new Error('unknown link target ' + id + ' in ' + p.id);
      return `<a href="${relTo(l, target, linkLang(target, l))}">${text}</a>`;
    });
}

function jsonLd(p, l) {
  const t = T[l], c = p[l], url = urlOf(p, l);
  const restaurant = {
    '@type': 'Restaurant', '@id': SITE + '/#restaurant', name: 'Divan Ocakbaşı', url: SITE + '/', logo: SITE + '/img/icon-512.png',
    image: [SITE + '/img/hero.jpg', SITE + '/img/adana.jpg', SITE + '/img/meze.jpg'],
    telephone: '+49 761 2927151', servesCuisine: ['Türkisch', 'Anatolisch', 'Grill'],
    address: { '@type': 'PostalAddress', streetAddress: 'Bertoldstraße 54', postalCode: '79098', addressLocality: 'Freiburg im Breisgau', addressCountry: 'DE' },
    geo: { '@type': 'GeoCoordinates', latitude: GEO.lat, longitude: GEO.lon },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '11:30', closes: '23:30' }],
    hasMenu: p.menu ? { '@id': url + '#menu' } : OWN_MENU, acceptsReservations: true,
    sameAs: [INSTAGRAM, GOOGLE_MAPS, LIEFERANDO, WOLT]
  };
  const graph = [
    restaurant,
    { '@type': 'WebPage', '@id': url + '#webpage', url, name: c.title, description: c.desc, inLanguage: l, isPartOf: { '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: 'Divan Ocakbaşı' }, about: { '@id': SITE + '/#restaurant' }, breadcrumb: { '@id': url + '#breadcrumb' } },
    { '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Divan Ocakbaşı', item: homeUrl(l) },
      { '@type': 'ListItem', position: 2, name: c.eyebrow, item: url }
    ] }
  ];
  if (p.menu) graph.push(menuLd(l, url));
  if (c.faq && c.faq.length) {
    graph.push({ '@type': 'FAQPage', '@id': url + '#faq', mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a.replace(HALAL_RE, '')) } })) });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replace(/</g, '\\u003c');
}

function render(p, l) {
  const t = T[l], c = p[l], url = urlOf(p, l);
  const root = rootRel(l);
  const home = l === 'de' ? root : '../'; /* Startseite in der Sprache der Seite */
  const lunch = byId('lunch'), faq = byId('faq'), menu = byId('menu');
  const alt = langsOf(p).map(x => `<link rel="alternate" hreflang="${x}" href="${urlOf(p, x)}">`).join('\n  ') +
    `\n  <link rel="alternate" hreflang="x-default" href="${urlOf(p, 'de')}">`;
  const ogImg = `${SITE}/img/${p.img ? p.img.src : 'hero.jpg'}`;
  const related = pages.filter(x => x.id !== p.id).map(x => {
    const xl = linkLang(x, l), rc = x[xl];
    return `<li><a href="${relTo(l, x, xl)}"><strong>${esc(rc.title.split(' | ')[0])}</strong><span>${esc(rc.short)}</span></a></li>`;
  }).join('\n');
  const footerLinks = [`<li><a href="${home}">${esc(t.navHome)}</a></li>`]
    .concat(pages.map(x => `<li><a href="${relTo(l, x, linkLang(x, l))}">${esc(navLabel(x, linkLang(x, l)))}</a></li>`)).join('\n');
  const faqHtml = c.faq && c.faq.length
    ? `<section class="pg-faq" id="faq"><h2>${esc(t.faqTitle)}</h2>\n` + c.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><div>${a.replace(HALAL_RE, () => halalFig(l))}</div></details>`).join('\n') + '\n</section>'
    : '';
  const bag = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8V7a5 5 0 0 1 10 0v1h2.2l1.3 13.1a1 1 0 0 1-1 1.1H4.5a1 1 0 0 1-1-1.1L4.8 8H7zm2 0h6V7a3 3 0 0 0-6 0v1z"/></svg>';

  return `<!DOCTYPE html>
<html lang="${l}" dir="${t.dir || 'ltr'}" class="fx-reduced">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(c.title)}</title>
  <meta name="description" content="${esc(c.desc)}">
  <link rel="canonical" href="${url}">
  ${alt}
  <meta name="theme-color" content="#0a0504">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Divan Ocakbaşı">
  <meta property="og:title" content="${esc(c.title)}">
  <meta property="og:description" content="${esc(c.desc)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${ogImg}">
  <meta property="og:locale" content="${t.locale}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/png" sizes="64x64" href="${root}img/icon-64.png">
  <link rel="apple-touch-icon" href="${root}img/icon-180.png">
  <link rel="preload" href="${root}fonts/cormorant-garamond-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${root}fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
${MI.FONTS[l] ? `  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${MI.FONTS[l]}&display=swap">\n` : ''}  <link rel="stylesheet" href="${root}styles.css?v=${STYLES_V}">
  <link rel="stylesheet" href="${root}page.css?v=3">
  <script type="application/ld+json">
${jsonLd(p, l)}
  </script>
</head>
<body class="pg">
  <a class="skip" href="#main">${esc(t.skip)}</a>
  <div class="glow" aria-hidden="true"></div>

  <header class="nav is-scrolled">
    <div class="nav__inner">
      <a class="brand" href="${home}"><img src="${root}img/logo-small.webp" alt="Divan Ocakbaşı" width="170" height="160"></a>
      <nav class="nav__links" id="nav-links" aria-label="${esc(t.home)}">
        <a href="${home}">${esc(t.navHome)}</a>
        <a href="${relTo(l, lunch, linkLang(lunch, l))}">${esc(t.navLunch)}</a>
        <a href="${relTo(l, menu, linkLang(menu, l))}"${p.menu ? ' aria-current="page"' : ''}>${esc(t.navMenu)}</a>
        <a href="${relTo(l, faq, linkLang(faq, l))}">${esc(t.navFaq)}</a>
        <a class="btn btn--gold btn--sm nav__cta" href="tel:${TEL}">${esc(t.reserve)}</a>
      </nav>
      <div class="nav__right">
        <div class="lang" id="lang">
          <button class="lang__btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="lang-menu" aria-label="Sprache / Language / Dil">
            <span class="lang__cur">${l.toUpperCase()}</span>
            <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4.5l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <ul class="lang__menu" id="lang-menu">
${MENU_LANGS.map(x => `            <li><a lang="${x}" hreflang="${x}" data-lang="${x}" href="${relTo(l, p, linkLang(p, x))}"${x === l ? ' aria-current="page"' : ''}>${MI.NATIVE[x]}</a></li>`).join('\n')}
          </ul>
        </div>
        <button class="burger" type="button" aria-controls="nav-links" aria-expanded="false" aria-label="Menu"><span></span><span></span><span></span></button>
      </div>
    </div>
  </header>

  <main id="main">
    <section class="pg-hero">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="${home}">Divan Ocakbaşı</a><i>›</i><span aria-current="page">${esc(c.eyebrow)}</span></nav>
      <p class="eyebrow eyebrow--gold">${esc(c.eyebrow)}</p>
      <h1 class="burn">${c.h1}</h1>
      <p class="pg-lead">${esc(c.lead)}</p>
      <div class="pg-actions">
        <a class="btn btn--gold" href="tel:${TEL}">${esc(t.call).replace('0761 2927151', '<span dir="ltr">0761 2927151</span>')}</a>
        ${p.menu
          ? `<a class="btn btn--ghost" href="${MENU_URL}${l === 'de' ? '' : '?l=' + l}" target="_blank" rel="noopener">${esc(t.menuQr)}</a>`
          : `<a class="btn btn--ghost" href="${relTo(l, menu, l)}">${esc(t.menuBtn)}</a>`}
        <a class="btn btn--outline" href="${ROUTE}" target="_blank" rel="noopener">${esc(t.routeBtn)}</a>
      </div>
    </section>

    <section class="pg-body">
${renderBody(p, l)}
    </section>

    ${faqHtml}

    <section class="cta-band">
      <h2>${esc(t.ctaTitle)}</h2>
      <p>${esc(t.ctaText)}</p>
      <div class="row">
        <a class="btn btn--gold" href="tel:${TEL}">${esc(t.call).replace('0761 2927151', '<span dir="ltr">0761 2927151</span>')}</a>
        <a class="btn btn--outline" href="${LIEFERANDO}" target="_blank" rel="noopener">${bag}Lieferando</a>
        <a class="btn btn--outline" href="${WOLT}" target="_blank" rel="noopener">${bag}Wolt</a>
      </div>
    </section>

    ${related ? `<section class="pg-related">
      <h2>${esc(t.relatedTitle)}</h2>
      <ul>
${related}
      </ul>
    </section>` : ''}
  </main>

  <footer class="footer">
    <div class="coals" aria-hidden="true"></div>
    <div class="footer__inner">
      <a class="brand brand--footer" href="${home}"><img src="${root}img/logo.webp" alt="Divan Ocakbaşı" width="339" height="320" loading="lazy"></a>
      <p class="footer__addr">Bertoldstraße 54 · 79098 Freiburg im Breisgau · <a href="tel:${TEL}" dir="ltr">0761 2927151</a><br>${esc(t.footerHours)}</p>
      <p class="footer__order">${esc(t.orderLead)} <a href="${LIEFERANDO}" target="_blank" rel="noopener">Lieferando</a> · <a href="${WOLT}" target="_blank" rel="noopener">Wolt</a></p>
      <ul class="footer__links">
${footerLinks}
      </ul>
      <p class="footer__small">© ${BUILT.slice(0, 4)} Divan Ocakbaşı · <a href="${root}impressum/">Impressum</a> · <a href="${root}datenschutz/">Datenschutz</a> · <a href="${INSTAGRAM}" target="_blank" rel="noopener">Instagram</a> · ${esc(t.made)} <a href="https://breisgau-digital.de" target="_blank" rel="noopener">Breisgau Digital</a></p>
    </div>
  </footer>
  <script src="${root}page.js" defer></script>
</body>
</html>
`;
}

/* ---- write pages ---- */
const written = [];
for (const p of pages) {
  for (const l of langsOf(p)) {
    const dir = path.join(ROOT, dirOf(p, l));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), render(p, l));
    written.push(dirOf(p, l) + 'index.html');
  }
}

/* ---- Startseite: Deutsch steht von Hand in index.html; hier kommen Fußzeilen-Links und hreflang hinein.
   Die anderen 14 Sprachen werden daraus und aus i18n/<lang>.js als /<lang>/index.html erzeugt, damit Suchmaschinen
   jede Sprache unter eigener Adresse finden (die Sprachwahl in script.js verlinkt nur noch dorthin). ---- */
const homePath = path.join(ROOT, 'index.html');
let home = fs.readFileSync(homePath, 'utf8');
const nl = home.includes('\r\n') ? '\r\n' : '\n';
if (!/id="seo-links">/.test(home)) throw new Error('index.html: #seo-links block not found');
if (!/<link rel="canonical"[^>]*>/.test(home)) throw new Error('index.html: canonical not found');
const seoLinks = l => pages.map(x => {
  const xl = linkLang(x, l);
  return `        <li><a href="${dirOf(x, xl)}">${esc(navLabel(x, xl))}</a></li>`;
}).join(nl);
const homeAlts = MENU_LANGS.map(x => `  <link rel="alternate" hreflang="${x}" href="${homeUrl(x)}" />`)
  .concat(`  <link rel="alternate" hreflang="x-default" href="${homeUrl('de')}" />`).join(nl);
const withLinks = (html, l) => html
  .replace(/(<ul class="footer__links" id="seo-links">\r?\n)[\s\S]*?(\r?\n\s*<\/ul>)/, (m, a, b) => a + seoLinks(l) + b)
  .replace(/^[ \t]*<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>\r?\n/gm, '')
  .replace(/<link rel="canonical"[^>]*>\r?\n/, m => m + homeAlts + nl);
home = withLinks(home, 'de');
fs.writeFileSync(homePath, home);

/* Inhalt jedes Elements mit data-i18n="…" ersetzen; fehlt ein Text, bleibt der deutsche stehen */
function translate(html, dict, l) {
  const re = /<([a-z][a-z0-9]*)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>/g;
  let out = '', last = 0, m;
  while ((m = re.exec(html))) {
    const [open, tag, key] = m, start = m.index + open.length;
    const tags = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi');
    tags.lastIndex = start;
    let depth = 1, t, end = -1;
    while ((t = tags.exec(html))) {
      if (!t[1]) { if (!t[0].endsWith('/>')) depth++; } else if (--depth === 0) { end = t.index; break; }
    }
    if (end < 0) throw new Error(`index.html: <${tag} data-i18n="${key}"> is not closed`);
    if (!(key in dict)) console.warn(`  i18n/${l}.js: "${key}" fehlt, bleibt Deutsch`);
    out += html.slice(last, start) + (key in dict ? dict[key] : html.slice(start, end));
    last = end;
    re.lastIndex = end;
  }
  return out + html.slice(last);
}
/* Pfade der Startseite gelten ab /, die Sprachseiten liegen eine Ebene tiefer */
const up = u => /^(?:[a-z][a-z0-9+.-]*:|\/|#|\.\.\/)/i.test(u) ? u : '../' + u.replace(/^\.\//, '');
const rebase = html => html
  .replace(/\b(src|href|poster|data-src|data-src-sm)="([^"]*)"/g, (m, a, u) => `${a}="${up(u)}"`)
  .replace(/\bsrcset="([^"]*)"/g, (m, v) => `srcset="${v.split(',').map(c => c.trim().split(/\s+/)).map(([u, ...w]) => [up(u), ...w].join(' ')).join(', ')}"`);
const sub = (html, re, to) => {
  if (!re.test(html)) throw new Error('index.html: ' + re + ' not found');
  return html.replace(re, to);
};

for (const l of MENU_LANGS.filter(x => x !== 'de')) {
  const sb = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'i18n', l + '.js'), 'utf8'), sb);
  const d = sb.window.DIVAN_I18N[l];
  const title = esc(d['meta.title']), desc = esc(d['meta.desc']);
  let h = translate(withLinks(home, l), d, l);
  h = rebase(h);
  h = sub(h, /<html lang="de"/, `<html lang="${l}" dir="${T[l].dir || 'ltr'}"`);
  h = sub(h, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  h = sub(h, /(<meta name="description" content=")[^"]*"/, `$1${desc}"`);
  h = sub(h, /(<link rel="canonical" href=")[^"]*"/, `$1${homeUrl(l)}"`);
  h = sub(h, /(<meta property="og:title" content=")[^"]*"/, `$1${title}"`);
  h = sub(h, /(<meta property="og:description" content=")[^"]*"/, `$1${desc}"`);
  h = sub(h, /(<meta property="og:url" content=")[^"]*"/, `$1${homeUrl(l)}"`);
  h = sub(h, /(<meta property="og:locale" content=")[^"]*"/, `$1${T[l].locale}"`);
  h = sub(h, /[ \t]*<meta property="og:image:alt"[^>]*>\r?\n/, ''); /* nur deutsch vorhanden */
  if (MI.FONTS[l]) h = sub(h, /([ \t]*)(<link rel="stylesheet" href="\.\.\/styles\.css)/, `$1<link rel="stylesheet" href="${esc(`https://fonts.googleapis.com/css2?family=${MI.FONTS[l]}&display=swap`)}" />${nl}$1$2`);
  h = sub(h, /(<span class="lang__cur">)DE</, `$1${l.toUpperCase()}<`);
  h = sub(h, / aria-current="page">/, '>');
  h = sub(h, new RegExp(`(data-lang="${l}")>`), '$1 aria-current="page">');
  h = h.replace(/href="\.\.\/speisekarte\//g, 'href="menu/'); /* Speisekarte in der Sprache der Seite, gleiche Anker */
  fs.mkdirSync(path.join(ROOT, l), { recursive: true });
  fs.writeFileSync(path.join(ROOT, l, 'index.html'), h);
  written.push(l + '/index.html');
}

/* ---- sitemap + robots ---- */
const entries = MENU_LANGS.map(l => ({ loc: homeUrl(l), home: true })).concat(pages.flatMap(p => langsOf(p).map(l => ({ loc: urlOf(p, l), p }))));
const sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'];
for (const e of entries) {
  const lastmod = e.p && e.p.menu ? MENUS.de.updatedAt.slice(0, 10) : BUILT;
  sm.push('  <url>', `    <loc>${e.loc}</loc>`, `    <lastmod>${lastmod}</lastmod>`);
  if (e.home) {
    for (const x of MENU_LANGS) sm.push(`    <xhtml:link rel="alternate" hreflang="${x}" href="${homeUrl(x)}"/>`);
    sm.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${homeUrl('de')}"/>`);
  }
  if (e.p) {
    for (const x of langsOf(e.p)) sm.push(`    <xhtml:link rel="alternate" hreflang="${x}" href="${urlOf(e.p, x)}"/>`);
    sm.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${urlOf(e.p, 'de')}"/>`);
  }
  sm.push('  </url>');
}
sm.push('</urlset>', '');
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sm.join('\n'));
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${SITE}/sitemap.xml\n`);

/* ---- Admin-Seite: die deutsche Karte mit Schlüsseln, Grundlage für Preisänderungen (worker/index.js) ---- */
fs.mkdirSync(path.join(ROOT, 'admin'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'admin', 'menu.json'), JSON.stringify({
  updatedAt: MENUS.de.updatedAt,
  categories: MENUS.de.categories.map((c, i) => ({
    id: catIds[i], title: c.title,
    items: c.items.map((it, j) => ({ k: itemKeys[i][j], num: it.num || '', name: it.name, desc: it.desc || '', price: it.price || '' }))
  }))
}, null, 1) + '\n');
console.log(written.length + ' pages + sitemap.xml + robots.txt');
written.forEach(w => console.log('  ' + w));
