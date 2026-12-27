/* Ben Katalan portfolio — sunny light mode.
   Loaded synchronously in <head> so the saved/system theme applies before paint.
   The character artwork itself is never replaced: in light mode the exact same
   image is pixel-processed on a canvas — only purple-hoodie pixels are masked
   and recolored amber, and the edge-connected black background is made
   transparent. Face, body, laptop and every other pixel stay untouched. */
(function () {
  'use strict';
  var KEY = 'ben-theme';
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}
  var initial = (stored === 'light' || stored === 'dark') ? stored
    : (window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  root.dataset.theme = initial;
  root.style.colorScheme = initial;

  var css = `
  :root{--cyan:#38bdf8;--bubble-x:92vw;--bubble-y:34px}
  html[data-theme="light"]{color-scheme:light;--bg:#fff8ea;--card:#fffdf7;--card2:#fff3d8;--ink:#2a1c0e;--muted:#6f5c48;--purple:#f59e0b;--lime:#65a30d;--blue:#0284c7;--purple2:#d97706;--cyan:#0284c7;--pink:#db2777;--orange:#ea580c}
  html[data-theme="light"] body{background:radial-gradient(900px 520px at 85% -10%,rgba(245,158,11,.28),transparent 60%),radial-gradient(800px 500px at -10% 22%,rgba(251,191,36,.20),transparent 60%),radial-gradient(700px 600px at 110% 78%,rgba(56,189,248,.14),transparent 60%),linear-gradient(180deg,#fffaf0,#fff6e3 55%,#fffaf0);color:var(--ink)}
  html[data-theme="light"] .nav{background:rgba(255,250,238,.82);border-bottom:1px solid rgba(146,90,0,.14);box-shadow:0 10px 34px rgba(180,110,0,.08)}
  html[data-theme="light"] .nav a{color:#7a6650}
  html[data-theme="light"] .nav a:hover,html[data-theme="light"] .nav .logo{color:var(--ink)}
  html[data-theme="light"] .nav a.active{color:#b45309}
  html[data-theme="light"] h1{text-shadow:5px 5px 0 rgba(245,158,11,.35)}
  html[data-theme="light"] .hero-img{filter:none!important}
  
  html[data-theme="light"] .ticker{background:linear-gradient(90deg,#fbbf24,#f59e0b,#fbbf24);box-shadow:0 14px 34px rgba(217,119,6,.28)}
  html[data-theme="light"] .ticker span{color:#3a2403}
  html[data-theme="light"] .ticker b{color:#fff7e0}
  html[data-theme="light"] .card,html[data-theme="light"] .proj,html[data-theme="light"] .addon,html[data-theme="light"] .skills-card,html[data-theme="light"] .about-card,html[data-theme="light"] .contact-card,html[data-theme="light"] .proof-card{background:linear-gradient(180deg,#fffefa,#fff8ea);border-color:rgba(146,90,0,.16);box-shadow:0 18px 44px rgba(160,98,0,.10)}
  html[data-theme="light"] .proj p,html[data-theme="light"] .addon p,html[data-theme="light"] .about-body p,html[data-theme="light"] .proof-card p{color:#65523e}
  html[data-theme="light"] .about-body p b{color:var(--ink)}
  html[data-theme="light"] .chip,html[data-theme="light"] .plat{background:#fff3d8;color:#8a5205;border:1px solid rgba(217,119,6,.30)}
  html[data-theme="light"] .btn-ghost{background:rgba(245,158,11,.10);border-color:rgba(217,119,6,.45);color:#92400e}
  html[data-theme="light"] .btn-primary{box-shadow:6px 6px 0 rgba(180,83,9,.55)}
  html[data-theme="light"] .contact-btns a{background:#fffdf7;color:var(--ink);border-color:rgba(146,90,0,.20);box-shadow:0 10px 26px rgba(160,98,0,.10)}
  html[data-theme="light"] .path .step{background:#fffdf7;color:#65523e;border-color:rgba(146,90,0,.18)}
  html[data-theme="light"] .addon-link.ghost{border-color:rgba(146,90,0,.35);color:#92400e}
  html[data-theme="light"] .proof-shot{border-color:rgba(146,90,0,.20);box-shadow:0 16px 36px rgba(160,98,0,.14)}
  html[data-theme="light"] footer{border-top:1px solid rgba(146,90,0,.16)}
  html[data-theme="light"] ::selection{background:#fbbf24;color:#3a2403}
  .theme-toggle{position:relative;flex:0 0 auto;width:60px;height:34px;margin-left:14px;padding:0;border:1px solid rgba(255,255,255,.22);border-radius:999px;cursor:pointer;background:linear-gradient(135deg,rgba(124,58,237,.42),rgba(56,189,248,.22));-webkit-backdrop-filter:blur(10px) saturate(1.5);backdrop-filter:blur(10px) saturate(1.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.30),inset 0 -8px 16px rgba(0,0,0,.18),0 8px 22px rgba(0,0,0,.30);transition:background .5s ease,border-color .5s ease,box-shadow .5s ease,transform .2s ease}
  .theme-toggle:hover{transform:translateY(-1px)}
  .theme-toggle:active{transform:translateY(0) scale(.97)}
  .theme-toggle:focus-visible{outline:3px solid var(--cyan);outline-offset:3px}
  html[data-theme="light"] .theme-toggle{background:linear-gradient(135deg,rgba(251,191,36,.75),rgba(245,158,11,.55));border-color:rgba(255,255,255,.75);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),inset 0 -8px 16px rgba(217,119,6,.25),0 8px 22px rgba(217,119,6,.35)}
  .theme-knob{position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 32% 28%,#4c3a7a,#241a45 72%);box-shadow:0 4px 12px rgba(0,0,0,.40),inset 0 1px 1px rgba(255,255,255,.35);transition:transform .55s cubic-bezier(.34,1.45,.5,1),background .5s ease}
  html[data-theme="light"] .theme-knob{transform:translateX(26px);background:radial-gradient(circle at 32% 28%,#fff7d6,#fbbf24 72%);box-shadow:0 4px 14px rgba(217,119,6,.50),inset 0 1px 1px rgba(255,255,255,.95)}
  .theme-knob svg{position:absolute;width:16px;height:16px;transition:opacity .35s ease,transform .55s cubic-bezier(.34,1.45,.5,1)}
  .theme-icon-sun{opacity:0;transform:rotate(-120deg) scale(.4)}
  .theme-icon-moon{opacity:1;transform:rotate(0) scale(1)}
  html[data-theme="light"] .theme-icon-sun{opacity:1;transform:rotate(0) scale(1)}
  html[data-theme="light"] .theme-icon-moon{opacity:0;transform:rotate(120deg) scale(.4)}
  .theme-pop{animation:theme-pop .6s cubic-bezier(.34,1.45,.5,1)}
  @keyframes theme-pop{0%{transform:scale(.955) rotate(-1.2deg)}55%{transform:scale(1.03) rotate(.6deg)}100%{transform:scale(1) rotate(0)}}
  ::view-transition-old(root){animation:none}
  ::view-transition-new(root){animation:theme-bubble .8s cubic-bezier(.6,.05,.25,1) both}
  @keyframes theme-bubble{from{clip-path:circle(0 at var(--bubble-x) var(--bubble-y))}to{clip-path:circle(150% at var(--bubble-x) var(--bubble-y))}}
  .theme-bubble-fallback{position:fixed;z-index:9999;border-radius:50%;pointer-events:none;transform:translate(-50%,-50%) scale(0);transition:transform .75s cubic-bezier(.6,.05,.25,1),opacity .3s ease}
  @media (max-width:640px){.theme-toggle{width:54px;height:32px;margin-left:8px}.theme-knob{width:24px;height:24px}html[data-theme="light"] .theme-knob{transform:translateX(22px)}}
  @media (prefers-reduced-motion:reduce){.theme-toggle,.theme-knob,.theme-knob svg{transition:none}.theme-pop{animation:none}::view-transition-new(root){animation:none}}
html[data-theme="light"] .hero-char img{mix-blend-mode:normal!important;opacity:1!important;visibility:visible!important;filter:none!important;box-shadow:none!important;border:0!important;outline:0!important;background:transparent!important}
html[data-theme="light"] .roles{color:var(--ink)}.hero-char,.hero-char::before,.hero-char::after,.doodle{box-shadow:none!important;border:0!important;outline:0!important}.doodle{filter:none!important;background:transparent!important}  `;
  var style = document.createElement('style');
  style.id = 'theme-style';
  style.textContent = css;
  (document.head || root).appendChild(style);

  var SUN = '<svg class="theme-icon-sun" viewBox="0 0 24 24" fill="none" stroke="#b45309" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="#fde68a" stroke="none"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19"/></svg>';
  var MOON = '<svg class="theme-icon-moon" viewBox="0 0 24 24" fill="#e9e4ff" aria-hidden="true"><path d="M20.6 14.2A8.8 8.8 0 1 1 9.8 3.4a7.2 7.2 0 1 0 10.8 10.8Z"/></svg>';

  var hero = null, originalSrc = null, originalAlt = null, lightSrc = null, processing = false;

  function processHero() {
    if (!hero || lightSrc || processing || !hero.naturalWidth) return;
    processing = true;
    try {
      var scale = Math.min(1, 880 / hero.naturalWidth); var w = Math.round(hero.naturalWidth * scale), h = Math.round(hero.naturalHeight * scale);
      var canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
      var ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(hero, 0, 0, w, h);
      var img = ctx.getImageData(0, 0, w, h), d = img.data, n = w * h;
      var isBgTone = function (i) {
        var r = d[i], g = d[i + 1], b = d[i + 2];
        return Math.max(r, g, b) <= 72 && Math.abs(r - g) <= 10 && (b - r) <= 26 && (b - g) <= 32;
      };
      /* Flood-fill only the black background connected to the image edges,
         so dark hair / laptop pixels enclosed by the artwork are preserved. */
      var bg = new Uint8Array(n), stack = [];
      var seed = function (p) { if (!bg[p] && isBgTone(p * 4)) { bg[p] = 1; stack.push(p); } };
      for (var x = 0; x < w; x++) { seed(x); seed((h - 1) * w + x); }
      for (var y = 0; y < h; y++) { seed(y * w); seed(y * w + w - 1); }
      while (stack.length) {
        var p = stack.pop(), px = p % w, py = (p / w) | 0;
        if (px > 0) seed(p - 1);
        if (px < w - 1) seed(p + 1);
        if (py > 0) seed(p - w);
        if (py < h - 1) seed(p + w);
      }
      for (var q = 0; q < n; q++) {
        var i = q * 4;
        var hx = (q % w) / w, hy = ((q / w) | 0) / h; var inHead = Math.pow((hx - .68) / .17, 2) + Math.pow((hy - .23) / .18, 2) < 1; if (bg[q] && !(inHead && Math.max(d[i], d[i + 1], d[i + 2]) > 30)) { d[i + 3] = 0; continue; }
        var r = d[i], g = d[i + 1], b = d[i + 2];
        /* Feather the cut-out edge to remove the dark fringe. */
        var qx = q % w, qy = (q / w) | 0, nearBg = (qx > 0 && bg[q - 1]) || (qx < w - 1 && bg[q + 1]) || (qy > 0 && bg[q - w]) || (qy < h - 1 && bg[q + w]);
        var mx = Math.max(r, g, b);
        if (!inHead && nearBg && mx < 96 && Math.abs(r - g) <= 14 && (b - r) <= 30) d[i + 3] = Math.round(d[i + 3] * Math.max(0, Math.min(1, (mx - 30) / 66)));
        /* Mask: purple hoodie pixels only (blue-dominant, red above green).
           Skin, the navy laptop and the blue speech bubble never match. */
        if (b > 48 && b > r + 14 && r > g + 8) {
          var t = Math.min(1, (b - r) / 65);
          var lum = .34 * r + .20 * g + .46 * b;
          var ar = Math.min(255, lum * 1.58 + 42);
          var ag = Math.min(255, lum * .98 + 12);
          var ab = lum * .16;
          d[i] = Math.round(r + (ar - r) * t);
          d[i + 1] = Math.round(g + (ag - g) * t);
          d[i + 2] = Math.round(b + (ab - b) * t);
        }
      }
      ctx.putImageData(img, 0, 0);
      if (canvas.toBlob) { canvas.toBlob(function (blob) { if (blob) { lightSrc = URL.createObjectURL(blob); if (root.dataset.theme === 'light') applyHero(true); } else { lightSrc = canvas.toDataURL('image/png'); if (root.dataset.theme === 'light') applyHero(true); } }, 'image/png'); } else { lightSrc = canvas.toDataURL('image/png'); }
      /* object URL avoids huge data URLs that iOS Safari may fail to decode */
    } catch (e) { lightSrc = null; }
    processing = false;
    if (root.dataset.theme === 'light') applyHero(true);
  }

  function applyHero(pop) {
    if (!hero) return;
    var light = root.dataset.theme === 'light';
    if (light && lightSrc && hero.src !== lightSrc) {
      hero.src = lightSrc;
      hero.alt = originalAlt.replace(/purple hoodie/i, 'sunny yellow hoodie');
    } else if (!light && originalSrc && hero.src !== originalSrc) {
      hero.src = originalSrc;
      hero.alt = originalAlt;
    }
    if (pop && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      hero.classList.remove('theme-pop');
      void hero.offsetWidth;
      hero.classList.add('theme-pop');
      setTimeout(function () { hero.classList.remove('theme-pop'); }, 650);
    }
  }

  function setTheme(theme, pop) {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    try { localStorage.setItem(KEY, theme); } catch (e) {}
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute('content', theme);
    var btn = document.querySelector('.theme-toggle');
    if (btn) {
      var light = theme === 'light';
      btn.setAttribute('aria-pressed', String(light));
      btn.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
      btn.title = light ? 'Dark mode' : 'Light mode';
    }
    applyHero(pop);
  }

  function toggle(btn) {
    var next = root.dataset.theme === 'light' ? 'dark' : 'light';
    var rect = btn.getBoundingClientRect();
    var cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    root.style.setProperty('--bubble-x', cx + 'px');
    root.style.setProperty('--bubble-y', cy + 'px');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setTheme(next, false); return; }
    if (document.startViewTransition) {
      document.startViewTransition(function () { setTheme(next, true); });
    } else {
      var bubble = document.createElement('div');
      bubble.className = 'theme-bubble-fallback';
      var size = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy)) * 2;
      bubble.style.cssText = 'left:' + cx + 'px;top:' + cy + 'px;width:' + size + 'px;height:' + size + 'px;background:' + (next === 'light' ? '#fff6e3' : '#07070f');
      document.body.appendChild(bubble);
      requestAnimationFrame(function () { bubble.style.transform = 'translate(-50%,-50%) scale(1)'; });
      setTimeout(function () {
        setTheme(next, true);
        bubble.style.opacity = '0';
        setTimeout(function () { bubble.remove(); }, 320);
      }, 760);
    }
  }

  function init() {
    hero = document.querySelector('img.hero-img') || document.querySelector('img[alt*="purple hoodie" i]');
    if (hero) {
      originalSrc = hero.src; originalAlt = hero.alt; hero.addEventListener('error', function () { if (root.dataset.theme === 'light' && hero.src !== originalSrc) { lightSrc = null; hero.src = originalSrc; hero.alt = originalAlt; } });
      if (hero.complete && hero.naturalWidth) processHero();
      else hero.addEventListener('load', processHero, { once: true });
    }
    var navInner = document.querySelector('.nav nav') || document.querySelector('.nav');
    if (navInner && !document.querySelector('.theme-toggle')) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'theme-toggle';
      btn.innerHTML = '<span class="theme-knob">' + SUN + MOON + '</span>';
      btn.addEventListener('click', function () { toggle(btn); });
      var gh = navInner.querySelector('a[href*="github.com"]');
      if (gh && gh.parentNode === navInner) navInner.insertBefore(btn, gh);
      else navInner.appendChild(btn);
    }
    setTheme(root.dataset.theme, false);
    if (window.matchMedia) {
      var mq = matchMedia('(prefers-color-scheme: light)');
      var onChange = function (e) {
        var saved = null;
        try { saved = localStorage.getItem(KEY); } catch (err) {}
        if (!saved) setTheme(e.matches ? 'light' : 'dark', false);
      };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
