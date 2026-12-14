/* Inner pages: mobile menu and language menu. Everything else is plain HTML. */
(function () {
  'use strict';
  /* Die Sprache dieser Seite merkt sich die Startseite (gleicher Schlüssel wie script.js). */
  try { localStorage.setItem('divan-lang', document.documentElement.lang); } catch (e) { /* private mode */ }
  var box = document.getElementById('lang');
  if (!box) return;
  var btn = box.querySelector('.lang__btn');
  function close() { box.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); }
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = box.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', function (e) { if (!box.contains(e.target)) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();

(function () {
  'use strict';
  var burger = document.querySelector('.burger');
  var links = document.getElementById('nav-links');
  if (!burger || !links) return;
  function close() { links.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var open = links.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
