(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  /* German is the default and lives in the HTML. Every other language is a file in i18n/ that
     registers itself on window.DIVAN_I18N and is loaded on demand. */
  var LANGS = ['de', 'en', 'tr', 'fr', 'es', 'it', 'el', 'ru', 'ar', 'fa', 'ku', 'ur', 'hi', 'ko', 'zh'];
  var RTL = { ar: true, fa: true, ur: true };
  var ARABIC = 'Noto+Naskh+Arabic:wght@500;600;700&family=Noto+Sans+Arabic:wght@400;500;600';
  var FONTS = {
    ar: ARABIC, fa: ARABIC, ur: ARABIC,
    hi: 'Noto+Serif+Devanagari:wght@500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600',
    ko: 'Noto+Serif+KR:wght@500;600;700&family=Noto+Sans+KR:wght@400;500;600',
    zh: 'Noto+Serif+SC:wght@500;600;700&family=Noto+Sans+SC:wght@400;500;600',
    el: 'Noto+Serif:wght@500;600;700'
  };
  var dicts = window.DIVAN_I18N = window.DIVAN_I18N || {};

  var STORE_KEY = 'divan-lang';
  var nodes = document.querySelectorAll('[data-i18n]');
  var original = {};
  nodes.forEach(function (el) { original[el.getAttribute('data-i18n')] = el.innerHTML; });

  var langBox = document.getElementById('lang');
  var langBtn = langBox.querySelector('.lang__btn');
  var langCur = langBox.querySelector('.lang__cur');
  function closeLang() { langBox.classList.remove('is-open'); langBtn.setAttribute('aria-expanded', 'false'); }

  var fontsAdded = {};
  function loadFont(lang) {
    var q = FONTS[lang];
    if (!q || fontsAdded[q]) return;
    fontsAdded[q] = true;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=' + q + '&display=swap';
    document.head.appendChild(l);
  }

  function loadDict(lang, done) {
    if (lang === 'de' || dicts[lang]) { done(true); return; }
    var s = document.createElement('script');
    s.src = 'i18n/' + lang + '.js';
    s.onload = function () { done(!!dicts[lang]); };
    s.onerror = function () { done(false); };
    document.head.appendChild(s);
  }

  function apply(lang) {
    var dict = dicts[lang] || {};
    nodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      el.innerHTML = (lang !== 'de' && dict[key]) ? dict[key] : original[key];
    });
    var root = document.documentElement;
    root.lang = lang;
    root.dir = RTL[lang] ? 'rtl' : 'ltr';
    langCur.textContent = lang.toUpperCase();
    /* footer links to the generated SEO pages, in the chosen language (data-l comes from tools/build-seo.js) */
    document.querySelectorAll('#seo-links a').forEach(function (a) {
      if (!a._de) a._de = { href: a.getAttribute('href'), text: a.textContent };
      var x = lang === 'de' ? null : (JSON.parse(a.getAttribute('data-l') || '{}')[lang] || null);
      a.setAttribute('href', x ? x[0] : a._de.href);
      a.textContent = x ? x[1] : a._de.text;
    });
    /* Speisekarte gibt es in allen 15 Sprachen: /speisekarte/ (DE), sonst /<lang>/menu/ mit gleichem Anker */
    document.querySelectorAll('a[href^="speisekarte/"], a[data-menu-href]').forEach(function (a) {
      if (!a.hasAttribute('data-menu-href')) a.setAttribute('data-menu-href', a.getAttribute('href'));
      var h = a.getAttribute('data-menu-href');
      a.setAttribute('href', lang === 'de' ? h : h.replace(/^speisekarte\//, lang + '/menu/'));
    });
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* private mode */ }
    document.dispatchEvent(new CustomEvent('divan:lang', { detail: lang }));
  }

  var wanted = 'de';
  function setLang(lang) {
    if (LANGS.indexOf(lang) < 0) lang = 'de';
    wanted = lang;
    loadFont(lang);
    loadDict(lang, function (ok) {
      if (wanted !== lang) return; /* a newer choice won */
      apply(ok ? lang : 'de');
    });
  }

  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); closeLang(); });
  });
  langBtn.addEventListener('click', function () {
    var open = langBox.classList.toggle('is-open');
    langBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', function (e) { if (!langBox.contains(e.target)) closeLang(); });

  var saved = null;
  try { saved = localStorage.getItem(STORE_KEY); } catch (e) { /* ignore */ }
  var param = new URLSearchParams(location.search).get('lang');
  var browser = (navigator.language || 'de').slice(0, 2);
  var initial = [param, saved, browser].filter(function (l) { return LANGS.indexOf(l) >= 0; })[0] || 'de';
  if (initial !== 'de') setLang(initial);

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
  /* ?videotest shows the hero film's state on screen, to debug autoplay on phones without a remote inspector. */
  if (hv && /videotest/.test(location.search)) {
    var box = document.createElement('pre'), vlog = [];
    box.style.cssText = 'position:fixed;left:8px;right:8px;top:90px;z-index:9999;background:rgba(0,0,0,.85);color:#7f7;font:11px/1.4 monospace;padding:8px;white-space:pre-wrap;pointer-events:none';
    document.body.appendChild(box);
    ['loadstart', 'loadedmetadata', 'loadeddata', 'canplay', 'playing', 'pause', 'stalled', 'suspend', 'waiting', 'error'].forEach(function (n) {
      hv.addEventListener(n, function () { vlog.push(n + ' t=' + hv.currentTime.toFixed(1)); });
    });
    window.addEventListener('load', function () { vlog.push('window load'); });
    var realPlay = hv.play.bind(hv);
    hv.play = function () { vlog.push('play()'); var p = realPlay(); if (p && p.catch) p.catch(function (e) { vlog.push('play rejected: ' + e.name + ' ' + e.message); }); return p; };
    setInterval(function () {
      box.textContent = ['dbg16 doc=' + document.readyState + ' calm=' + calm + ' save=' + save + ' ' + innerWidth + 'x' + innerHeight,
        'src=' + hv.currentSrc, 'paused=' + hv.paused + ' muted=' + hv.muted + ' rs=' + hv.readyState + ' ns=' + hv.networkState + ' err=' + (hv.error && hv.error.code) + ' t=' + hv.currentTime.toFixed(1) + ' ' + hv.className,
        navigator.userAgent].concat(vlog.slice(-12)).join('\n');
    }, 500);
  }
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
