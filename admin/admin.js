/* Admin für Preise: lädt die Karte und die Änderungen (/api/admin/menu), speichert nur, was sich geändert hat
   (/api/admin/save). Leeres Preisfeld = Preis aus der Karte. Server: worker/index.js */
(function () {
  'use strict';
  var box = document.getElementById('menu');
  var status = document.getElementById('status');
  var saveBtn = document.getElementById('save');
  var search = document.getElementById('search');
  var items = []; // { it, saved: { price, hidden }, cur: { price, hidden }, row, input, box, badge }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function say(text, err) { status.textContent = text; status.className = err ? 'err' : ''; }

  /* „7.5“ → „7,50“, „12“ → „12,00“; leer bleibt leer; Unsinn bleibt, wie er ist (dann ungültig) */
  function norm(v) {
    v = String(v || '').replace(/€/g, '').replace(/\s+/g, '').replace('.', ',');
    if (/^\d{1,3}$/.test(v)) return v + ',00';
    if (/^\d{1,3},\d$/.test(v)) return v + '0';
    return v;
  }
  var valid = function (v) { return v === '' || /^\d{1,3},\d{2}$/.test(v); };
  var changed = function (x) { return (norm(x.cur.price) || x.it.price) !== x.saved.price || x.cur.hidden !== x.saved.hidden; };

  function refresh() {
    var n = 0, bad = 0;
    items.forEach(function (x) {
      var c = changed(x), v = norm(x.cur.price);
      if (c) n++;
      if (!valid(v)) bad++;
      x.row.classList.toggle('changed', c);
      x.row.classList.toggle('off', x.cur.hidden);
      x.input.setCustomValidity(valid(v) ? '' : 'Preis wie 7,50');
    });
    saveBtn.disabled = !n || bad > 0;
    if (bad) say('Bitte Preise wie 7,50 eingeben.', true);
    else say(n ? n + (n === 1 ? ' Änderung' : ' Änderungen') + ' nicht gespeichert' : '');
  }

  function render(data) {
    var ov = {};
    data.overrides.forEach(function (o) { ov[o.k] = o; });
    document.getElementById('who').textContent = 'Angemeldet: ' + data.user;
    items = [];
    box.textContent = '';
    data.menu.categories.forEach(function (c) {
      var sec = el('section', 'cat');
      sec.appendChild(el('h2', null, c.title));
      c.items.forEach(function (it) {
        var o = ov[it.k] || {};
        var x = { it: it, sec: sec, saved: { price: o.price || it.price, hidden: !!o.hidden } };
        x.cur = { price: x.saved.price, hidden: x.saved.hidden };
        x.row = el('div', 'item');
        var name = el('div', 'name');
        if (it.num) name.appendChild(el('span', 'num', it.num));
        name.appendChild(document.createTextNode(it.name));
        x.row.appendChild(name);
        var price = el('label', 'price');
        x.input = el('input');
        x.input.inputMode = 'decimal';
        x.input.value = x.cur.price;
        x.input.placeholder = it.price;
        x.input.setAttribute('aria-label', 'Preis für ' + it.name);
        x.input.addEventListener('input', function () { x.cur.price = x.input.value; refresh(); });
        x.input.addEventListener('blur', function () { x.input.value = x.cur.price = norm(x.input.value); refresh(); });
        price.appendChild(x.input);
        price.appendChild(document.createTextNode('€'));
        x.row.appendChild(price);
        if (it.desc) x.row.appendChild(el('div', 'desc', it.desc));
        var meta = el('div', 'meta');
        var off = el('label');
        x.box = el('input');
        x.box.type = 'checkbox';
        x.box.checked = x.cur.hidden;
        x.box.addEventListener('change', function () { x.cur.hidden = x.box.checked; refresh(); });
        off.appendChild(x.box);
        off.appendChild(document.createTextNode('ausblenden'));
        meta.appendChild(off);
        if (o.k) {
          meta.appendChild(el('span', 'badge', 'geändert' + (o.price ? ' (Karte: ' + it.price + ' €)' : '')));
          var reset = el('button', 'reset', 'zurück auf Karte');
          reset.type = 'button';
          reset.addEventListener('click', function () {
            x.input.value = x.cur.price = it.price;
            x.box.checked = x.cur.hidden = false;
            refresh();
          });
          meta.appendChild(reset);
        }
        x.row.appendChild(meta);
        sec.appendChild(x.row);
        items.push(x);
      });
      box.appendChild(sec);
    });
    filter();
    refresh();
  }

  function filter() {
    var q = search.value.trim().toLowerCase();
    var shown = new Set();
    items.forEach(function (x) {
      var hit = !q || (x.it.num + ' ' + x.it.name + ' ' + x.it.desc).toLowerCase().indexOf(q) >= 0;
      x.row.hidden = !hit;
      if (hit) shown.add(x.sec);
    });
    box.querySelectorAll('.cat').forEach(function (s) { s.hidden = !shown.has(s); });
  }

  function load() {
    return fetch('/api/admin/menu', { cache: 'no-store' }).then(function (r) {
      if (r.status === 403) throw new Error('Kein Zugang. Bitte neu anmelden.');
      if (!r.ok) throw new Error('Laden fehlgeschlagen (HTTP ' + r.status + ').');
      return r.json();
    }).then(render);
  }

  saveBtn.addEventListener('click', function () {
    var changes = items.filter(changed).map(function (x) {
      return { k: x.it.k, price: norm(x.cur.price) || x.it.price, hidden: x.cur.hidden };
    });
    if (!changes.length) return;
    saveBtn.disabled = true;
    say('Speichere …');
    fetch('/api/admin/save', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ changes: changes }) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (b) { if (!r.ok || !b.ok) throw new Error('Speichern fehlgeschlagen (' + (b.error || r.status) + ').'); }); })
      .then(load)
      .then(function () { say('Gespeichert. Die Speisekarte zeigt es sofort.'); })
      .catch(function (e) { say(e.message, true); saveBtn.disabled = false; });
  });
  search.addEventListener('input', filter);
  window.addEventListener('beforeunload', function (e) { if (items.some(changed)) { e.preventDefault(); e.returnValue = ''; } });
  load().catch(function (e) { box.textContent = ''; box.appendChild(el('p', 'msg', e.message)); });
})();
