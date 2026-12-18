# Divan Ocakbaşı – Homepage

Statische Homepage des Divan Ocakbaşı, Bertoldstraße 54, 79098 Freiburg im Breisgau.
Reines HTML/CSS/JS ohne Build, 15 Sprachen (DE, EN, TR, FR, ES, IT, EL, RU, AR, FA, KU, UR, HI, KO, ZH).

- `index.html` – Startseite (Deutsch, von Hand gepflegt)
- `en/`, `tr/`, … `zh/` (jeweils `index.html`) – Startseite in den 14 anderen Sprachen, **generiert** aus `index.html` und `i18n/xx.js` mit `node tools/build-seo.js` (auch hreflang und `sitemap.xml`). Nach jeder Änderung an `index.html` oder `i18n/` neu erzeugen.
- `styles.css` – Gestaltung (inkl. RTL für AR/FA/UR)
- `script.js` – Sprachwahl (Links auf die Sprachseiten, gemerkte Sprache), Navigation, Einblendungen
- `fx.js` – Feuer-Effekte (WebGL-Flammen, Funken, Scroll-Animationen)
- `i18n/xx.js` – Übersetzungen der Startseite (Texte mit `data-i18n` sowie `meta.title`/`meta.desc`)
- `restaurant-freiburg/`, `mittagstisch-freiburg/`, `faq/`, … und `en/…` – SEO-Seiten (DE/EN), **generiert**: Inhalte in `tools/seo-content.js`, Erzeugung mit `node tools/build-seo.js` (schreibt auch `sitemap.xml` und `robots.txt`). Domain wechseln = `SITE` in `tools/seo-content.js` ändern und neu erzeugen.
- `page.css`, `page.js` – Gestaltung/Menü der SEO-Seiten
- `img/` – eigene Fotos des Hauses
- `vid/` – kurze stumme Video-Loops mit Standbild für die Ambiente-Galerie (`#ambiente`)

Live: https://www.divan-freiburg.de/ (Hosting: deploy/README.md)

Jede Änderung auf `main` wird per GitHub Actions auf den Branch `gh-pages` gespiegelt,
den GitHub Pages ausliefert.
