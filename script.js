(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  /* Every language is its own page: German at /, the others at /<lang>/, built by tools/build-seo.js from
     index.html and i18n/<lang>.js, so search engines find each one. The language menu links there. The choice
     is remembered (here and on the other pages, page.js); the German start page and ?lang=xx send you on to it. */
  var LANGS = ['de', 'en', 'tr', 'fr', 'es', 'it', 'el', 'ru', 'ar', 'fa', 'ku', 'ur', 'hi', 'ko', 'zh'];
  var STORE_KEY = 'divan-lang';
  var pageLang = document.documentElement.lang || 'de';

  var langBox = document.getElementById('lang');
  var langBtn = langBox.querySelector('.lang__btn');
  function closeLang() { langBox.classList.remove('is-open'); langBtn.setAttribute('aria-expanded', 'false'); }
  function remember(lang) { try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* private mode */ } }

  document.querySelectorAll('[data-lang]').forEach(function (a) {
    a.addEventListener('click', function () { remember(a.getAttribute('data-lang')); });
  });
  langBtn.addEventListener('click', function () {
    var open = langBox.classList.toggle('is-open');
    langBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', function (e) { if (!langBox.contains(e.target)) closeLang(); });

  var saved = null;
  try { saved = localStorage.getItem(STORE_KEY); } catch (e) { /* ignore */ }
  var param = new URLSearchParams(location.search).get('lang');
  var wanted = LANGS.indexOf(param) >= 0 ? param : (pageLang === 'de' && LANGS.indexOf(saved) >= 0 ? saved : pageLang);
  var target = wanted !== pageLang && document.querySelector('.lang__menu [data-lang="' + wanted + '"]');
  if (target) location.replace(target.href + location.hash);
  else remember(pageLang);

  /* Header background on scroll */
  var nav = document.querySelector('.nav');
  function onScroll() { nav.classList.toggle('is-scrolled', window.scrollY > 40); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile menu */
  var burger = document.querySelector('.burger');
  var links = document.getElementById('nav-links');
  function closeMenu() { links.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var open = links.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMenu(); closeLang(); } });

  /* Reveal on scroll */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* Ambiente videos: silent loops that play only while on screen. With reduced motion they stay on the poster and get controls. */
  var vids = document.querySelectorAll('.gal video');
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || !('IntersectionObserver' in window)) {
    vids.forEach(function (v) { v.controls = true; });
  } else {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { var p = en.target.play(); if (p && p.catch) p.catch(function () { /* autoplay blocked: poster stays */ }); }
        else en.target.pause();
      });
    }, { threshold: 0.35 });
    vids.forEach(function (v) { vio.observe(v); });
  }

  /* Hero film: loads after the page, not with reduced motion or Data Saver; a portrait crop on portrait screens; pauses once the hero is scrolled away. */
  var hv = document.querySelector('.hero__video');
  var save = navigator.connection && navigator.connection.saveData;
  if (hv && !calm && !save) {
    var startHero = function () {
      hv.muted = true; hv.defaultMuted = true; hv.playsInline = true;
      hv.src = hv.getAttribute(window.innerWidth < window.innerHeight ? 'data-src-sm' : 'data-src');
      hv.addEventListener('playing', function () { hv.classList.add('is-on'); }, { once: true });
      /* Autoplay refused (iOS Low Power Mode and the like): try again on the first tap or click. */
      var retry = function () {
        if (!hv.paused) return;
        var r = hv.play(); if (r && r.catch) r.catch(function () {});
        document.removeEventListener('touchend', retry); document.removeEventListener('click', retry);
      };
      var p = hv.play();
      if (p && p.catch) p.catch(function () {
        document.addEventListener('touchend', retry, { passive: true }); document.addEventListener('click', retry);
      });
      var hero = document.getElementById('hero');
      if (hero && 'IntersectionObserver' in window) {
        new IntersectionObserver(function (en) {
          if (en[0].isIntersecting) { var q = hv.play(); if (q && q.catch) q.catch(function () {}); } else hv.pause();
        }).observe(hero);
      }
    };
    if (document.readyState === 'complete') startHero(); else window.addEventListener('load', startHero);
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
