/* Lumen Test – automatisch erzeugt mit build.sh, bitte core.js bearbeiten */
(function () {
  if (window.__lumenBoot) return; window.__lumenBoot = true;
  var embedded = function () {
/* Lumen Test – Machbarkeitstest fuer TizenBrew (ES5, keine Abhaengigkeiten) */
(function () {
  if (window.__lumenTest) return;
  window.__lumenTest = true;
  var START = 'https://example.com/';
  var VERSION = 'v1.7.1';
  var isTop = window.top === window;
  var KEY = { L: 37, U: 38, R: 39, D: 40, OK: 13, BACK: 10009, PLAY: 10252, PLAY2: 415, PAUSE: 19, FF: 417, RW: 412, ZERO: 48 };
  var blocked = 0;

  function ready(fn) { if (document.body) fn(); else document.addEventListener('DOMContentLoaded', fn); }

  /* ---------- Werbung: Popups + typische Werbeelemente ---------- */
  /* Neue Fenster kann der TV nicht anzeigen (dort fehlt unser Code): Links im selben Fenster oeffnen, Popups ohne Klick sperren */
  var lastKey = 0;
  try {
    window.open = function (u) {
      if (u && Date.now() - lastKey < 800 && String(u).indexOf('javascript:') !== 0) { location.href = u; return window; }
      blocked++; badge(); return null;
    };
  } catch (e) {}
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[target]') : null;
    if (a && a.target !== '_self' && a.href) { a.target = '_self'; }
  }, true);
  document.addEventListener('keydown', function () { lastKey = Date.now(); }, true);
  var AD_SEL = ['[id^="ad-"]', '[id^="ads"]', '[class*="advert"]', '[class*="ad-banner"]', '[class*="ad-container"]',
    '[class*="adsbox"]', '[class*="sponsor"]', '[class*="popunder"]', 'iframe[src*="ads"]', 'iframe[src*="doubleclick"]',
    'iframe[src*="adserver"]', 'iframe[src*="banner"]', 'ins.adsbygoogle'].join(',');
  function sweepAds() {
    var n = document.querySelectorAll(AD_SEL);
    for (var i = 0; i < n.length; i++) {
      if (n[i].querySelector && n[i].querySelector('video')) continue;
      if (n[i].getAttribute('data-lumen-hidden')) continue;
      n[i].setAttribute('data-lumen-hidden', '1'); n[i].style.setProperty('display', 'none', 'important'); blocked++;
    }
    badge();
  }

  /* ---------- Anzeige "Lumen aktiv" ---------- */
  var badgeEl;
  function badge() {
    if (!isTop || !document.body) return;
    if (location.hostname === 'example.com') { if (badgeEl) badgeEl.style.display = 'none'; return; }
    if (badgeEl && !badgeEl.isConnected) { document.documentElement.appendChild(badgeEl); }
    if (!badgeEl) {
      badgeEl = document.createElement('div');
      badgeEl.style.cssText = 'position:fixed;top:16px;right:16px;z-index:2147483647;background:#007ADF;color:#fff;' +
        'font:600 22px/1.2 sans-serif;padding:10px 18px;border-radius:24px;box-shadow:0 4px 16px rgba(0,0,0,.5);pointer-events:none';
      document.documentElement.appendChild(badgeEl);
    }
    var v = document.querySelectorAll('video').length;
    badgeEl.textContent = 'Lumen ' + (window.__lumenSrc || '') + VERSION + ' · Videos: ' + v + ' · Werbung weg: ' + blocked;
  }
  function toast(t) {
    if (!document.body) return;
    var el = document.getElementById('lumen-toast');
    if (!el) {
      el = document.createElement('div'); el.id = 'lumen-toast'; el.setAttribute('data-lumen', '1');
      el.style.cssText = 'position:fixed;left:50%;top:45%;transform:translateX(-50%);z-index:2147483647;background:rgba(0,0,0,.75);' +
        'color:#fff;font:700 48px sans-serif;padding:24px 48px;border-radius:40px;pointer-events:none;visibility:visible';
    }
    var host = fsHost(); if (el.parentNode !== host) host.appendChild(el);
    el.textContent = t; el.style.display = 'block';
    clearTimeout(el._t); el._t = setTimeout(function () { el.style.display = 'none'; }, 1200);
  }

  function exitApp() {
    var ok = false;
    if (privateOn()) { try { tizen.websetting.removeAllCookies(function () {}, function () {}); } catch (e0) {} }
    try { tizen.application.getCurrentApplication().exit(); ok = true; } catch (e) {}
    if (!ok) { try { window.close(); } catch (e2) {} }
    setTimeout(function () { toast('Beenden geht hier nicht – bitte Home-Taste'); }, 600);
  }

  /* ---------- Lumen-Startseite (laeuft auf example.com, Daten nur lokal im TV) ---------- */
  var COLORS = ['#3b2a6e', '#6e2a3f', '#1f4f6e', '#2a5e3f', '#5e4a1f', '#33393f'];
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem('lumen-' + k)); localStorage.setItem('lumen-' + k, JSON.stringify(v)); } catch (e) { return null; } }
  function sess(k, v) { try { if (v === undefined) return sessionStorage.getItem('lumen-' + k); sessionStorage.setItem('lumen-' + k, v); } catch (e) { return null; } }
  function hashPin(p) { var h = 5381; p = 'lumen:' + p; for (var i = 0; i < p.length; i++) h = ((h << 5) + h + p.charCodeAt(i)) >>> 0; return String(h); }
  function h(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function normUrl(u) { u = (u || '').trim(); if (!u) return ''; if (!/^https?:\/\//i.test(u)) u = 'https://' + u; return u; }
  function host(u) { try { return new URL(normUrl(u)).hostname.replace(/^www\./, ''); } catch (e) { return u; } }
  function privateOn() { var p = sess('private'); return p === null ? true : p === '1'; }
  var modalOpen = null;

  function startCss() {
    var css = ':root{--u:calc(100vw/1920)}' +
      'body.lumen{margin:0;height:100vh;overflow:hidden;color:#fff;font-family:-apple-system,"Helvetica Neue",Arial,sans-serif;' +
      'background:radial-gradient(ellipse at 40% 45%,#123f3a 0%,#0a2026 35%,#05070b 75%)}' +
      '.l-top{position:absolute;top:calc(var(--u)*28);left:calc(var(--u)*64);right:calc(var(--u)*64);display:flex;align-items:center;gap:calc(var(--u)*24)}' +
      '.l-pill{background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.14);border-radius:calc(var(--u)*40);padding:calc(var(--u)*16) calc(var(--u)*30);' +
      'font-size:calc(var(--u)*28);color:#cfd6dc;white-space:nowrap;font-family:inherit}' +
      'input.l-pill{flex:1;color:#fff;outline:none;min-width:0}input.l-pill::placeholder{color:#9aa6b0}' +
      '.l-priv{background:#3a2a55;border-color:#7d5cff;color:#fff}.l-quit{background:#8a2a3a;border-color:#8a2a3a;color:#fff}' +
      '.l-clock{font-size:calc(var(--u)*40);font-weight:700}' +
      '.l-hero{position:absolute;left:calc(var(--u)*64);top:calc(var(--u)*130)}.l-hero h2,.l-modal h2{font-size:calc(var(--u)*24);letter-spacing:3px;color:#cfd6dc;font-weight:600;margin:0 0 calc(var(--u)*18)}' +
      '.l-hero h1{font-size:calc(var(--u)*60);margin:0}.l-hero p{font-size:calc(var(--u)*28);color:#aab4bc;margin:calc(var(--u)*12) 0 0}' +
      '.l-dock{position:absolute;left:calc(var(--u)*96);right:calc(var(--u)*96);top:calc(var(--u)*290);background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.12);' +
      'border-radius:calc(var(--u)*44);padding:calc(var(--u)*24);display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*30)}' +
      '.l-tile{height:calc(var(--u)*270);border-radius:calc(var(--u)*28);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*14);' +
      'font-size:calc(var(--u)*36);font-weight:600;color:#fff;border:0;font-family:inherit;cursor:pointer}' +
      '.l-tile small{font-size:calc(var(--u)*22);font-weight:400;opacity:.7}' +
      '.l-ic{width:calc(var(--u)*90);height:calc(var(--u)*90);border-radius:calc(var(--u)*24);background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*46)}' +
      '.l-empty{background:rgba(255,255,255,.04);border:3px dashed rgba(255,255,255,.3);color:#aab4bc}' +
      '.l-hint{position:absolute;bottom:calc(var(--u)*22);left:calc(var(--u)*64);right:calc(var(--u)*64);display:flex;gap:calc(var(--u)*40);font-size:calc(var(--u)*24);color:#9aa6b0}' +
      '.l-k{display:inline-block;background:rgba(255,255,255,.15);border-radius:10px;padding:2px 12px;color:#fff;margin-right:10px;font-weight:600}' +
      '.l-dim{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:10}' +
      '.l-modal{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:11;background:#14222a;border:2px solid rgba(255,255,255,.15);' +
      'border-radius:calc(var(--u)*40);padding:calc(var(--u)*50) calc(var(--u)*64);width:calc(var(--u)*1100)}' +
      '.l-modal .l-title{font-size:calc(var(--u)*52);font-weight:700}' +
      '.l-modal label{font-size:calc(var(--u)*24);color:#9aa6b0;display:block;margin:calc(var(--u)*26) 0 calc(var(--u)*10)}' +
      '.l-modal input{box-sizing:border-box;width:100%;font-size:calc(var(--u)*34);padding:calc(var(--u)*18) calc(var(--u)*28);border-radius:calc(var(--u)*24);' +
      'background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.2);color:#fff;font-family:inherit;outline:none}' +
      '.l-sw{display:flex;gap:calc(var(--u)*18)}.l-sw button{width:calc(var(--u)*70);height:calc(var(--u)*70);border-radius:calc(var(--u)*18);border:3px solid transparent}' +
      '.l-sw button.on{border-color:#fff}' +
      '.l-btns{display:flex;gap:calc(var(--u)*24);margin-top:calc(var(--u)*40);flex-wrap:wrap}.l-btn{font-size:calc(var(--u)*30);font-weight:600;padding:calc(var(--u)*18) calc(var(--u)*44);' +
      'border-radius:calc(var(--u)*40);background:rgba(255,255,255,.12);color:#fff;border:0;font-family:inherit}.l-blue{background:#007ADF}.l-red{background:#8a2a3a}' +
      '.l-pin{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*30)}' +
      '.l-pin .l-title{font-size:calc(var(--u)*56);font-weight:700}.l-dots{display:flex;gap:calc(var(--u)*26)}' +
      '.l-dots span{width:calc(var(--u)*96);height:calc(var(--u)*116);border-radius:calc(var(--u)*24);background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.18);' +
      'display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*56)}' +
      '.l-pad{display:grid;grid-template-columns:repeat(3,calc(var(--u)*150));gap:calc(var(--u)*22)}' +
      '.l-pad button{height:calc(var(--u)*110);border-radius:calc(var(--u)*24);background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.15);color:#fff;' +
      'font-size:calc(var(--u)*48);font-weight:600;font-family:inherit}.l-pad .ok{background:#007ADF}' +
      '.l-sub{font-size:calc(var(--u)*26);color:#9aa6b0}' +
      '.f-row{position:absolute;left:calc(var(--u)*96);right:0;top:calc(var(--u)*630)}' +
      '.f-row h3{font-size:calc(var(--u)*30);margin:0 0 calc(var(--u)*18);font-weight:700}.f-row h3 span{font-size:calc(var(--u)*22);color:#9aa6b0;font-weight:400;margin-left:calc(var(--u)*16)}' +
      '.f-cards{display:flex;gap:calc(var(--u)*28);overflow:hidden;padding:calc(var(--u)*12);margin:calc(var(--u)*-12);padding-right:calc(var(--u)*96)}' +
      '.f-card{flex:0 0 calc(var(--u)*360);background:none;border:0;padding:0;color:#fff;text-align:left;font-family:inherit;cursor:pointer}' +
      '.f-th{height:calc(var(--u)*202);border-radius:calc(var(--u)*20);position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;' +
      'font-size:calc(var(--u)*60);color:rgba(255,255,255,.55);background-size:cover;background-position:center}' +
      '.f-th i{position:absolute;right:calc(var(--u)*12);bottom:calc(var(--u)*12);font-style:normal;font-size:calc(var(--u)*20);background:rgba(0,0,0,.7);padding:2px 10px;border-radius:8px;color:#fff}' +
      '.f-card b{display:block;font-size:calc(var(--u)*24);margin-top:calc(var(--u)*10);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.f-card small{font-size:calc(var(--u)*20);color:#9aa6b0}' +
      '.f-none{font-size:calc(var(--u)*26);color:#9aa6b0;padding:calc(var(--u)*30) 0}';
    var st = h('style'); st.textContent = css; document.head.appendChild(st);
  }

  function resetBody() {
    document.title = 'Lumen';
    document.body.innerHTML = ''; document.body.className = 'lumen'; document.body.removeAttribute('style');
    cur = null; if (ring) ring.style.display = 'none';
    badgeEl = null;
  }
  function focusFirst(el) { setTimeout(function () { if (ring) ring.style.display = 'block'; setFocus(el); }, 120); }

  /* ----- PIN ----- */
  function pinScreen(mode, done) {
    /* mode: 'check' | 'new' | 'confirm' */
    resetBody();
    var entered = '', first = null;
    var box = h('div', 'l-pin'); box.appendChild(h('h2', null, 'LUMEN'));
    var title = h('div', 'l-title'); box.appendChild(title);
    var dots = h('div', 'l-dots'); for (var i = 0; i < 4; i++) dots.appendChild(h('span'));
    box.appendChild(dots);
    var pad = h('div', 'l-pad'), five = null;
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '✓'].forEach(function (d) {
      var b = h('button', d === '✓' ? 'ok' : null, d); if (d === '5') five = b;
      b.addEventListener('click', function () { press(d); }); pad.appendChild(b);
    });
    box.appendChild(pad);
    var sub = h('div', 'l-sub'); box.appendChild(sub);
    document.body.appendChild(box);
    function label() {
      title.textContent = mode === 'check' ? 'PIN eingeben' : (first === null ? 'Neue PIN festlegen' : 'PIN wiederholen');
      sub.textContent = mode === 'check' ? 'Pfeiltasten + OK · Zurück = Beenden' : '4 Ziffern · Pfeiltasten + OK';
      for (var j = 0; j < 4; j++) dots.children[j].textContent = j < entered.length ? '●' : '';
    }
    function press(d) {
      if (d === '⌫') entered = entered.slice(0, -1);
      else if (d === '✓') submit();
      else if (entered.length < 4) { entered += d; if (entered.length === 4) setTimeout(submit, 150); }
      label();
    }
    function submit() {
      if (entered.length !== 4) { toast('Bitte 4 Ziffern'); return; }
      if (mode === 'check') {
        if (hashPin(entered) === store('pin')) { sess('unlocked', '1'); done(); }
        else { entered = ''; label(); toast('Falsche PIN'); }
        return;
      }
      if (first === null) { first = entered; entered = ''; label(); return; }
      if (first === entered) { store('pin', hashPin(entered)); sess('unlocked', '1'); toast('PIN gespeichert'); done(); }
      else { first = null; entered = ''; label(); toast('PINs verschieden – nochmal'); }
    }
    label(); badge(); focusFirst(five);
  }

  /* ----- Startseite ----- */
  function tiles() { var t = store('tiles'); if (!t || t.length !== 4) t = [null, null, null, null]; return t; }
  function go(u) { u = normUrl(u); if (!u) return; if (u.indexOf('.') < 0) { toast('Bitte mit Endung, z. B. seite.de'); return; } location.href = u; }
  /* ----- Gemerkte Videos ----- */
  var GRAD = ['#5b3a8a,#1d2b4f', '#8a3a4f,#2a1a2f', '#2a6a7a,#10242c', '#7a5a2a,#2c1f10', '#3a7a4f,#10241a', '#4a4a8a,#141428'];
  function favs() { var f = store('favs'); return f && f.length ? f : []; }
  function addFavs(list) {
    var f = favs(), n = 0;
    for (var i = list.length - 1; i >= 0; i--) {
      var it = list[i]; if (!it || !it.u) continue;
      for (var j = f.length - 1; j >= 0; j--) if (f[j].u === it.u) f.splice(j, 1);
      f.unshift(it); n++;
    }
    store('favs', f.slice(0, 50)); return n;
  }
  function takeHash() {
    var n = 0;
    try { if (window.name.indexOf('lumenfav:') === 0) { n += addFavs(JSON.parse(window.name.slice(9))); window.name = ''; } } catch (e0) {}
    var m = /[#&]add=([^&]*)/.exec(location.hash || ''); if (!m) return n;
    try { n += addFavs(JSON.parse(decodeURIComponent(m[1]))); } catch (e) {}
    try { history.replaceState(null, '', location.pathname); } catch (e2) {}
    return n;
  }
  function dayLabel(t) {
    var d = new Date(t), now = new Date(), y = new Date(now.getTime() - 864e5);
    if (d.toDateString() === now.toDateString()) return 'heute';
    if (d.toDateString() === y.toDateString()) return 'gestern';
    return d.getDate() + '.' + (d.getMonth() + 1) + '.';
  }
  function favRow() {
    var row = h('div', 'f-row'), f = favs(), head = h('h3', null, '★ Gemerkte Videos');
    head.appendChild(h('span', null, f.length + ' von 50')); row.appendChild(head);
    if (!f.length) { row.appendChild(h('div', 'f-none', 'Noch nichts gemerkt. Im Vollbild-Player mit ▲ ein Video merken.')); return row; }
    var cards = h('div', 'f-cards');
    f.forEach(function (it, i) {
      var b = h('button', 'f-card'); b.setAttribute('data-fav', i);
      var th = h('div', 'f-th', '▶'); th.style.backgroundImage = 'linear-gradient(135deg,' + GRAD[i % GRAD.length] + ')';
      if (it.p) { var im = new Image(); im.onload = function () { th.style.backgroundImage = 'url("' + it.p.replace(/"/g, '%22') + '")'; th.firstChild.textContent = ''; }; im.src = it.p; }
      if (it.d) th.appendChild(h('i', null, fmt(it.d)));
      b.appendChild(th); b.appendChild(h('b', null, it.t || host(it.u)));
      b.appendChild(h('small', null, '★ ' + dayLabel(it.a || Date.now()) + ' · ' + host(it.u)));
      b.addEventListener('click', function () { if (!privateOn()) store('last', it.u); location.href = it.u; });
      cards.appendChild(b);
    });
    row.appendChild(cards); return row;
  }
  function editFav(i) {
    var f = favs(), it = f[i]; if (!it) return;
    modal('Gemerktes Video', function (box) {
      box.appendChild(h('div', 'l-title', it.t || host(it.u)));
      box.appendChild(h('label', null, host(it.u) + (it.d ? ' · ' + fmt(it.d) : '') + ' · gemerkt ' + dayLabel(it.a || Date.now())));
      var btns = h('div', 'l-btns');
      var op = h('button', 'l-btn l-blue', '▶ Öffnen'); op.addEventListener('click', function () { closeModal(); location.href = it.u; });
      var del = h('button', 'l-btn l-red', 'Entfernen'); del.addEventListener('click', function () { f.splice(i, 1); store('favs', f); closeModal(); home(); toast('Entfernt'); });
      var ca = h('button', 'l-btn', 'Abbrechen'); ca.addEventListener('click', closeModal);
      [op, del, ca].forEach(function (x) { btns.appendChild(x); }); box.appendChild(btns);
    });
  }
  /* Merken auf einer Videoseite: erst im Speicher dieser Seite, beim Weg zur Startseite wird es mitgenommen */
  function saveVideo(v) {
    var poster = v.poster || '', og = document.querySelector('meta[property="og:image"],meta[name="og:image"],meta[name="twitter:image"]');
    if (!poster && og) poster = og.getAttribute('content') || '';
    try { if (poster) poster = new URL(poster, location.href).href; } catch (e) {}
    if (/^data:/.test(poster) || poster.length > 600) poster = '';
    var ogt = document.querySelector('meta[property="og:title"]');
    var title = ((ogt && ogt.getAttribute('content')) || document.title || '').replace(/\s*[-|–].*$/, '').trim().slice(0, 120);
    var it = { u: location.href, t: title, p: poster, d: isFinite(v.duration) ? Math.round(v.duration) : 0, a: Date.now() };
    var pend = store('pending') || [];
    for (var j = pend.length - 1; j >= 0; j--) if (pend[j].u === it.u) pend.splice(j, 1);
    pend.push(it); store('pending', pend.slice(-20));
    /* zusaetzlich im Fensternamen, damit es auch nach einem Wechsel auf eine andere Seite mitkommt */
    var wn = []; try { if (window.name.indexOf('lumenfav:') === 0) wn = JSON.parse(window.name.slice(9)); } catch (e2) {}
    for (var w = wn.length - 1; w >= 0; w--) if (wn[w].u === it.u) wn.splice(w, 1);
    wn.push(it); try { window.name = 'lumenfav:' + JSON.stringify(wn.slice(-20)); } catch (e3) {}
    toast('★ Video gemerkt'); osdShow();
  }
  function goStart() {
    var pend = store('pending') || [], u = START;
    try { if (window.name.indexOf('lumenfav:') === 0) { var wn = JSON.parse(window.name.slice(9)); window.name = ''; wn.forEach(function (x) { for (var i = 0; i < pend.length; i++) if (pend[i].u === x.u) return; pend.push(x); }); } } catch (e2) {}
    if (pend && pend.length) { u += '#add=' + encodeURIComponent(JSON.stringify(pend)); try { localStorage.removeItem('lumen-pending'); } catch (e) {} }
    location.href = u;
  }
  function startPage() {
    if (!document.getElementById('lumen-css')) { startCss(); document.head.lastChild.id = 'lumen-css'; }
    var added = takeHash(); if (added) setTimeout(function () { toast('★ ' + added + (added > 1 ? ' Videos' : ' Video') + ' gemerkt'); }, 600);
    if (store('pin') && sess('unlocked') !== '1') { pinScreen('check', home); return; }
    if (!store('pin') && !store('pinOff')) { pinScreen('new', home); return; }
    home();
  }
  function home() {
    resetBody();
    var top = h('div', 'l-top');
    var inp = h('input', 'l-pill'); inp.type = 'url'; inp.placeholder = '🔍  Adresse eingeben …';
    inp.addEventListener('keydown', function (e) { if (e.keyCode === 13 || e.keyCode === 65376) { e.preventDefault(); go(inp.value); } });
    var priv = h('button', 'l-pill' + (privateOn() ? ' l-priv' : ''), privateOn() ? '● Privat' : '○ Privat aus');
    priv.addEventListener('click', function () { sess('private', privateOn() ? '0' : '1'); home(); setTimeout(function () { setFocus(document.querySelector('.l-top button')); }, 150); });
    var set = h('button', 'l-pill', '⚙ Einstellungen'); set.addEventListener('click', settings);
    var quit = h('button', 'l-pill l-quit', '⏻ Beenden'); quit.addEventListener('click', exitApp);
    var clock = h('div', 'l-clock');
    function tick() { var d = new Date(); clock.textContent = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
    tick(); setInterval(tick, 20000);
    [inp, priv, set, quit, clock].forEach(function (x) { top.appendChild(x); });
    document.body.appendChild(top);
    var hero = h('div', 'l-hero'); hero.appendChild(h('h2', null, 'LUMEN')); hero.appendChild(h('h1', null, 'Favoriten'));
    document.body.appendChild(hero);
    var dock = h('div', 'l-dock'), t = tiles(), firstTile = null;
    t.forEach(function (f, i) {
      var b = h('button', 'l-tile' + (f ? '' : ' l-empty'));
      b.setAttribute('data-tile', i);
      if (f) { b.style.background = f.color || COLORS[i]; }
      var ic = h('div', 'l-ic', f ? (f.name || host(f.url)).charAt(0).toUpperCase() : '＋');
      b.appendChild(ic); b.appendChild(document.createTextNode(f ? (f.name || host(f.url)) : 'Kachel belegen'));
      b.appendChild(h('small', null, f ? host(f.url) : 'OK = Adresse eintragen'));
      b.addEventListener('click', function () { if (f) { if (!privateOn()) store('last', f.url); go(f.url); } else editTile(i); });
      dock.appendChild(b); if (!firstTile) firstTile = b;
    });
    document.body.appendChild(dock);
    document.body.appendChild(favRow());
    var hint = h('div', 'l-hint');
    [['◀ ▶ ▲ ▼', 'wählen'], ['OK', 'öffnen'], ['OK lange', 'bearbeiten / entfernen'], ['Zurück', 'Beenden']].forEach(function (x) {
      var s = h('span'); s.appendChild(h('span', 'l-k', x[0])); s.appendChild(document.createTextNode(x[1])); hint.appendChild(s);
    });
    document.body.appendChild(hint);
    badge(); focusFirst(firstTile);
  }

  /* ----- Dialoge ----- */
  function closeModal() { if (!modalOpen) return; modalOpen.dim.remove(); modalOpen.box.remove(); var back = modalOpen.back; modalOpen = null; if (back && back.isConnected) setFocus(back); }
  function modal(titleTxt, build) {
    var dim = h('div', 'l-dim'), box = h('div', 'l-modal');
    box.appendChild(h('h2', null, titleTxt.toUpperCase()));
    modalOpen = { dim: dim, box: box, back: cur };
    build(box);
    document.body.appendChild(dim); document.body.appendChild(box);
    var f = box.querySelector('input,button'); focusFirst(f);
  }
  function editTile(i) {
    var t = tiles(), f = t[i] || { name: '', url: '', color: COLORS[i] };
    modal('Kachel bearbeiten', function (box) {
      box.appendChild(h('div', 'l-title', f.name || ('Favorit ' + (i + 1))));
      box.appendChild(h('label', null, 'Name'));
      var n = h('input'); n.value = f.name || ''; n.placeholder = 'z. B. Favorit ' + (i + 1); box.appendChild(n);
      box.appendChild(h('label', null, 'Adresse'));
      var u = h('input'); u.type = 'url'; u.value = f.url || ''; u.placeholder = 'z. B. seite.de'; box.appendChild(u);
      box.appendChild(h('label', null, 'Farbe'));
      var sw = h('div', 'l-sw'), color = f.color || COLORS[i];
      COLORS.forEach(function (c) {
        var b = h('button', c === color ? 'on' : null); b.style.background = c;
        b.addEventListener('click', function () { color = c; [].forEach.call(sw.children, function (x) { x.className = ''; }); b.className = 'on'; });
        sw.appendChild(b);
      });
      box.appendChild(sw);
      var btns = h('div', 'l-btns');
      var save = h('button', 'l-btn l-blue', 'Speichern');
      save.addEventListener('click', function () {
        var url = (u.value || '').trim();
        if (!url || url.indexOf('.') < 0) { toast('Bitte Adresse mit Endung, z. B. seite.de'); return; }
        t[i] = { name: (n.value || '').trim(), url: url, color: color }; store('tiles', t); closeModal(); home();
      });
      var cancel = h('button', 'l-btn', 'Abbrechen'); cancel.addEventListener('click', closeModal);
      btns.appendChild(save); btns.appendChild(cancel);
      if (t[i]) { var clr = h('button', 'l-btn l-red', 'Kachel leeren'); clr.addEventListener('click', function () { t[i] = null; store('tiles', t); closeModal(); home(); }); btns.appendChild(clr); }
      box.appendChild(btns);
      [n, u].forEach(function (x) { x.addEventListener('keydown', function (e) { if (e.keyCode === 13 || e.keyCode === 65376) { e.preventDefault(); x.blur(); setFocus(x === n ? u : save); } }); });
    });
  }
  function settings() {
    modal('Einstellungen', function (box) {
      box.appendChild(h('div', 'l-title', 'Einstellungen'));
      var btns = h('div', 'l-btns');
      var cp = h('button', 'l-btn', store('pin') ? 'PIN ändern' : 'PIN festlegen');
      cp.addEventListener('click', function () { closeModal(); store('pinOff', null); pinScreen('new', home); });
      btns.appendChild(cp);
      if (store('pin')) {
        var off = h('button', 'l-btn', 'PIN ausschalten');
        off.addEventListener('click', function () { store('pin', null); store('pinOff', true); closeModal(); toast('PIN ausgeschaltet'); });
        btns.appendChild(off);
      }
      var rs = h('button', 'l-btn l-red', 'Alle Kacheln leeren');
      rs.addEventListener('click', function () { store('tiles', [null, null, null, null]); closeModal(); home(); });
      if (favs().length) { var rf = h('button', 'l-btn l-red', 'Gemerkte Videos löschen'); rf.addEventListener('click', function () { store('favs', []); closeModal(); home(); }); btns.appendChild(rf); }
      btns.appendChild(rs);
      var cl = h('button', 'l-btn l-blue', 'Schließen'); cl.addEventListener('click', closeModal); btns.appendChild(cl);
      box.appendChild(btns);
      box.appendChild(h('label', null, 'Lumen ' + (window.__lumenSrc || '') + VERSION + ' · Tasten: OK lange = Mauszeiger, Zurück lange = hierher'));
    });
  }
  /* OK lange auf der Startseite: Kachel bearbeiten statt Mauszeiger */
  window.__lumenLongOK = function () {
    if (location.hostname !== 'example.com' || !cur || modalOpen) return false;
    var fv = cur.getAttribute && cur.getAttribute('data-fav');
    if (fv !== null && fv !== undefined) { editFav(+fv); return true; }
    var i = cur.getAttribute && cur.getAttribute('data-tile');
    if (i === null || i === undefined) return false;
    editTile(+i); return true;
  };

  /* ---------- Fokus-Navigation ---------- */
  function deepAll(sel, root, out) {
    root = root || document; out = out || [];
    var found = root.querySelectorAll(sel);
    for (var i = 0; i < found.length; i++) out.push(found[i]);
    var all = root.querySelectorAll('*');
    for (var j = 0; j < all.length && j < 20000; j++) if (all[j].shadowRoot) deepAll(sel, all[j].shadowRoot, out);
    return out;
  }
  /* Ueberlagerungen (Cookie-Banner, Altersabfrage, Dialoge): Navigation darauf beschraenken */
  function overlayRoot() {
    var cands = deepAll('[role="dialog"],[role="alertdialog"],[aria-modal="true"],dialog[open],div,section,aside,form');
    var best = null, bz = -1;
    for (var i = 0; i < cands.length && i < 6000; i++) {
      var el = cands[i], st = getComputedStyle(el);
      if (st.position !== 'fixed' && !(el.getAttribute('role') || '').match(/dialog/) && el.getAttribute('aria-modal') !== 'true') continue;
      var r = el.getBoundingClientRect(); if (r.width < 200 || r.height < 60) continue;
      if (st.display === 'none' || st.visibility === 'hidden') continue;
      if (el === badgeEl || el === ring || el.id === 'lumen-toast') continue;
      if (!el.querySelector('button,a[href],[role="button"],input') && !(el.shadowRoot && el.shadowRoot.querySelector('button,a[href],[role="button"],input'))) continue;
      var z = parseInt(st.zIndex, 10) || 0;
      if (z >= bz) { bz = z; best = el; }
    }
    return best;
  }
  var cur = null, ring;
  function visible(el) {
    var r = el.getBoundingClientRect();
    if (r.width < 8 || r.height < 8) return null;
    var s = getComputedStyle(el); if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity === 0) return null;
    return r;
  }
  function candidates() {
    var ov = overlayRoot();
    var list = deepAll('a[href],button,input,select,textarea,video,iframe,label,summary,' +
      '[role="button"],[role="link"],[role="checkbox"],[role="menuitem"],[onclick],[tabindex]', ov ? ov : document);
    if (ov && ov.shadowRoot) list = list.concat(deepAll('button,a[href],[role="button"],input', ov.shadowRoot));
    var out = [], seen = [];
    for (var i = 0; i < list.length; i++) {
      var el = list[i]; if (el.closest && el.closest('[data-lumen-hidden]')) continue;
      if (el.getAttribute('tabindex') === '-1' && el.tagName !== 'VIDEO') continue;
      var r = visible(el); if (r) { out.push({ el: el, r: r }); seen.push(el); }
    }
    /* Knoepfe ohne echtes Button-Element (div/span mit Hand-Cursor) */
    var extra = (ov || document).querySelectorAll('div,span,li,p,img');
    for (var j = 0; j < extra.length && j < 4000; j++) {
      var x = extra[j];
      if (getComputedStyle(x).cursor !== 'pointer') continue;
      if (x.parentElement && getComputedStyle(x.parentElement).cursor === 'pointer') continue;
      var inside = false;
      for (var q = 0; q < seen.length; q++) if (seen[q].contains(x) || x.contains(seen[q])) { inside = true; break; }
      if (inside) continue;
      var rx = visible(x); if (rx && rx.width < innerWidth * 0.9) out.push({ el: x, r: rx });
    }
    return out;
  }
  function setFocus(el) {
    cur = el;
    if (ring && !ring.isConnected) document.documentElement.appendChild(ring);
    if (!ring) {
      ring = document.createElement('div');
      ring.style.cssText = 'position:fixed;z-index:2147483646;pointer-events:none;border:5px solid #007ADF;border-radius:12px;' +
        'box-shadow:0 0 24px #007ADF;transition:all .12s';
      document.documentElement.appendChild(ring);
    }
    var typing = el.tagName === 'INPUT' || el.tagName === 'TEXTAREA';
    if (!typing) { try { el.focus({ preventScroll: true }); } catch (e) { try { el.focus(); } catch (e2) {} } }
    else if (document.activeElement && document.activeElement !== el) { try { document.activeElement.blur(); } catch (e3) {} }
    var r = el.getBoundingClientRect();
    if (r.top < 0 || r.bottom > innerHeight) { el.scrollIntoView({ block: 'center' }); r = el.getBoundingClientRect(); }
    if (r.left < 0 || r.right > innerWidth) { el.scrollIntoView({ block: 'nearest', inline: 'center' }); r = el.getBoundingClientRect(); }
    ring.style.left = (r.left - 6) + 'px'; ring.style.top = (r.top - 6) + 'px';
    ring.style.width = (r.width + 2) + 'px'; ring.style.height = (r.height + 2) + 'px'; ring.style.display = 'block';
  }
  /* Video-Vorschaubilder erkennen (Nur-Videos-Modus) */
  function isTile(el, r) {
    if (el.tagName === 'VIDEO') return true;
    if (r.width < 110 || r.height < 60 || r.width > innerWidth * 0.7) return false;
    if (el.querySelector && el.querySelector('img,picture,video,canvas')) return true;
    var cls = (el.className && el.className.baseVal === undefined ? el.className : '') + ' ' + (el.id || '');
    if (/thumb|video|preview|poster|clip|card|item/i.test(cls)) return true;
    try { if (getComputedStyle(el).backgroundImage.indexOf('url(') >= 0) return true; } catch (e) {}
    return false;
  }
  function pick(c, dir, a) {
    var best = null, bd = 1e12;
    for (var i = 0; i < c.length; i++) {
      var el = c[i].el; if (el === cur || cur.contains(el) || el.contains(cur)) continue;
      var r = c[i].r, main, side;
      var hov = Math.max(0, Math.min(r.right, a.right) - Math.max(r.left, a.left));
      var vov = Math.max(0, Math.min(r.bottom, a.bottom) - Math.max(r.top, a.top));
      var hgap = hov > 0 ? 0 : Math.min(Math.abs(r.left - a.right), Math.abs(a.left - r.right));
      var vgap = vov > 0 ? 0 : Math.min(Math.abs(r.top - a.bottom), Math.abs(a.top - r.bottom));
      if (dir === KEY.R) { if (r.left < a.right - 4) continue; main = r.left - a.right; side = vgap; }
      else if (dir === KEY.L) { if (r.right > a.left + 4) continue; main = a.left - r.right; side = vgap; }
      else if (dir === KEY.D) { if (r.top < a.bottom - 4) continue; main = r.top - a.bottom; side = hgap; }
      else { if (r.bottom > a.top + 4) continue; main = a.top - r.bottom; side = hgap; }
      var score = Math.max(0, main) + side * 3;
      if (score < bd) { bd = score; best = el; }
    }
    return best;
  }
  function move(dir) {
    var c = candidates(); if (!c.length) { scrollBy(0, dir === KEY.D ? 400 : dir === KEY.U ? -400 : 0); return; }
    var ovNow = overlayRoot();
    /* Nur-Videos: zuerst nur Vorschaubilder, sonst alle Links (z. B. Menue oben, Knoepfe) */
    var tiles = [];
    if (!ovNow) for (var t = 0; t < c.length; t++) if (isTile(c[t].el, c[t].r)) tiles.push(c[t]);
    var useTiles = tiles.length >= 3 && location.hostname !== 'example.com';
    if (!cur || !cur.isConnected || !visible(cur) || (ovNow && !ovNow.contains(cur) && !(ovNow.shadowRoot && ovNow.shadowRoot.contains(cur)))) {
      var bigV = document.querySelectorAll('video');
      for (var bv = 0; bv < bigV.length; bv++) { var br = bigV[bv].getBoundingClientRect(); if (br.width > innerWidth * 0.4 && br.top < innerHeight && br.bottom > 0) { setFocus(bigV[bv]); return; } }
      var pool = useTiles ? tiles : c, best0 = null, d0 = 1e9;
      for (var k = 0; k < pool.length; k++) { var dd = Math.abs(pool[k].r.top) + pool[k].r.left / 4; if (pool[k].r.top >= -10 && pool[k].r.top < innerHeight && dd < d0) { d0 = dd; best0 = pool[k].el; } }
      if (best0) setFocus(best0); else if (pool.length) setFocus(pool[0].el); return;
    }
    var a = cur.getBoundingClientRect();
    if (cur.getAttribute('data-fav') !== null && (dir === KEY.L || dir === KEY.R)) {
      var fc = []; for (var q = 0; q < c.length; q++) if (c[q].el.getAttribute && c[q].el.getAttribute('data-fav') !== null) fc.push(c[q]);
      var nb = pick(fc, dir, a); if (nb) setFocus(nb); return;
    }
    var best = useTiles ? pick(tiles, dir, a) : null;
    if (!best) best = pick(c, dir, a);
    if (best) setFocus(best);
    else if (dir === KEY.D || dir === KEY.U) { scrollBy(0, dir === KEY.D ? 500 : -500); setTimeout(function () { if (cur) setFocus(cur); }, 200); }
  }

  /* ---------- Mauszeiger (OK lange halten) ---------- */
  var mouse = null, mx = 0, my = 0, mStep = 12, mLastKey = 0;
  function mouseOn() {
    mouse = document.createElement('div');
    mouse.style.cssText = 'position:fixed;z-index:2147483647;pointer-events:none;width:0;height:0;border-left:14px solid transparent;' +
      'border-right:14px solid transparent;border-bottom:34px solid #fff;transform:rotate(-30deg);transform-origin:top left;' +
      'filter:drop-shadow(0 0 3px #000) drop-shadow(0 0 6px #007ADF)';
    var r = cur && cur.isConnected ? cur.getBoundingClientRect() : null;
    mx = r ? r.left + r.width / 2 : innerWidth / 2; my = r ? r.top + r.height / 2 : innerHeight / 2;
    document.documentElement.appendChild(mouse); placeMouse();
    if (ring) ring.style.display = 'none';
    toast('Mauszeiger an · OK = klicken · OK lange = aus');
  }
  function mouseOff() { if (mouse) mouse.remove(); mouse = null; if (ring) ring.style.display = 'block'; toast('Mauszeiger aus'); }
  function placeMouse() { mouse.style.left = mx + 'px'; mouse.style.top = my + 'px'; }
  function moveMouse(k) {
    var now = Date.now(); mStep = now - mLastKey < 250 ? Math.min(mStep * 1.25, 60) : 12; mLastKey = now;
    if (k === KEY.L) mx -= mStep; if (k === KEY.R) mx += mStep; if (k === KEY.U) my -= mStep; if (k === KEY.D) my += mStep;
    if (my < 20) { scrollBy(0, -mStep * 2); my = 20; } if (my > innerHeight - 20) { scrollBy(0, mStep * 2); my = innerHeight - 20; }
    mx = Math.max(0, Math.min(innerWidth - 4, mx)); placeMouse();
  }
  function mouseClick() {
    var el = document.elementFromPoint(mx, my);
    while (el && el.shadowRoot) { var inner = el.shadowRoot.elementFromPoint(mx, my); if (!inner || inner === el) break; el = inner; }
    if (!el) return;
    var mv = videoFor(el); if (mv && (el.tagName === 'VIDEO' || !el.closest('a[href]'))) { if (mv.paused) { playPause(mv); if (!full) toggleFull(mv); } else toggleFull(mv); return; }
    if (el.tagName === 'IFRAME') { openFrame(el); return; }
    var target = el.closest ? (el.closest('a[href],button,[role="button"],label,input') || el) : el;
    if (target.tagName === 'INPUT') { try { target.focus(); } catch (e) {} return; }
    clickEl(target);
  }

  /* ---------- Video ---------- */
  var full = null, saved = '';
  function activeVideo() {
    if (full) return full;
    if (cur && cur.tagName === 'VIDEO') return cur;
    var v = document.querySelectorAll('video');
    for (var i = 0; i < v.length; i++) if (!v[i].paused) return v[i];
    return null;
  }
  function fmt(s) { s = Math.max(0, Math.floor(s)); var m = Math.floor(s / 60); return m + ':' + ('0' + (s % 60)).slice(-2); }
  function seek(v, d) {
    try { v.currentTime = Math.max(0, Math.min((v.duration || 1e9) - 1, v.currentTime + d)); toast((d > 0 ? '⏩ +' : '⏪ −') + Math.abs(d) + ' s'); osdShow(); }
    catch (e) { toast('Spulen geht hier nicht'); }
  }
  var hoist = null, osd = null, osdTimer = null, osdTick = null;
  function osdBuild() {
    osd = document.createElement('div'); osd.setAttribute('data-lumen', '1');
    osd.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:2147483646;padding:6vw 3.3vw 2.6vw;' +
      'background:linear-gradient(transparent,rgba(0,0,0,.85));color:#fff;font-family:-apple-system,Helvetica,Arial,sans-serif;pointer-events:none;transition:opacity .3s';
    osd.innerHTML = '<div data-t style="font:700 2.1vw sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></div>' +
      '<div style="position:relative;height:.55vw;border-radius:.3vw;background:rgba(255,255,255,.25);margin:1.4vw 0 1vw">' +
      '<i data-b style="position:absolute;left:0;top:0;bottom:0;background:rgba(255,255,255,.45);border-radius:.3vw"></i>' +
      '<i data-p style="position:absolute;left:0;top:0;bottom:0;background:#fff;border-radius:.3vw"></i>' +
      '<u data-k style="position:absolute;top:-.55vw;width:1.65vw;height:1.65vw;border-radius:50%;background:#fff;margin-left:-.82vw"></u></div>' +
      '<div style="display:flex;justify-content:space-between;font:1.5vw sans-serif;color:#cfd6dc"><span data-c></span><span data-s></span><span data-r></span></div>';
    fsHost().appendChild(osd);
  }
  function osdUpdate() {
    if (!osd || !full) return;
    var v = full, d = v.duration, c = v.currentTime || 0, live = !isFinite(d) || !d;
    var pct = live ? 100 : Math.min(100, c / d * 100), buf = 0;
    try { if (v.buffered.length) buf = Math.min(100, v.buffered.end(v.buffered.length - 1) / d * 100); } catch (e) {}
    osd.querySelector('[data-t]').textContent = (document.title || '').replace(/\s*[-|–].*$/, '') || 'Video';
    osd.querySelector('[data-p]').style.width = pct + '%';
    osd.querySelector('[data-b]').style.width = (live ? 0 : buf) + '%';
    osd.querySelector('[data-k]').style.left = pct + '%';
    osd.querySelector('[data-c]').textContent = fmt(c);
    osd.querySelector('[data-s]').textContent = (v.paused ? '❚❚ Pause · OK = weiter' : 'OK = Pause · ◀ ▶ = 30 s') + ' · ▲ Merken · ▼ Vollbild-Art ' + (fsNative ? '3' : fsWrap ? '2' : '1');
    osd.querySelector('[data-r]').textContent = (v.videoHeight ? v.videoHeight + 'p  ·  ' : '') + (live ? 'Live' : fmt(d) + '  ·  noch ' + fmt(d - c));
  }
  function osdShow(ms) {
    if (!full) return;
    if (!osd) osdBuild();
    osd.style.opacity = '1'; osdUpdate();
    clearTimeout(osdTimer);
    if (!full.paused) osdTimer = setTimeout(function () { if (osd && full && !full.paused) osd.style.opacity = '0'; }, ms || 3500);
  }
  function osdHide() { clearTimeout(osdTimer); clearInterval(osdTick); osdTick = null; if (osd) { osd.remove(); osd = null; } }
  function toggleFull(v) {
    if (full) {
      var f = full; full = null; osdHide(); document.documentElement.classList.remove('lumen-full'); fsNative = false; fsNativeOn = false;
      try { if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {}
      if (hoist) { try { hoist.parent.insertBefore(f, hoist.next); } catch (e2) {} hoist = null; }
      if (fsWrap) { fsChain.forEach(function (c) { c[0].style.cssText = c[1]; }); fsChain = []; fsWrap.style.cssText = fsWrapCss; fsWrap = null; var tt = document.getElementById('lumen-toast'); if (tt) document.documentElement.appendChild(tt); }
      f.style.cssText = saved; setTimeout(function () { try { window.dispatchEvent(new Event('resize')); } catch (e6) {} }, 50); if (ring) ring.style.display = 'block'; if (badgeEl) badgeEl.style.visibility = ''; toast('Vollbild aus'); return;
    }
    v = bestVideo(v); full = v; saved = v.style.cssText;
    /* alles andere der Seite unsichtbar machen (milchige Ebenen, Play-Overlays, Werbung liegen sonst ueber dem Video) */
    if (!document.getElementById('lumen-fullcss')) {
      var fcs = document.createElement('style'); fcs.id = 'lumen-fullcss';
      fcs.textContent = 'html.lumen-full>body,html.lumen-full>body *,html.lumen-full>*:not(head):not(video):not([data-lumen]),html.lumen-full>*:not(head):not(video):not([data-lumen]) *{visibility:hidden!important}' +
        'html.lumen-full,html.lumen-full>body{filter:none!important;backdrop-filter:none!important;background:#000!important}';
      (document.head || document.documentElement).appendChild(fcs);
    }
    if (fsMode() === 'frame') { fullFrame(v); return; }
    if (fsMode() === 'native') { fullNative(v); return; }
    document.documentElement.classList.add('lumen-full');
    /* Video ueber die ganze Seite legen, dann die ganze Seite ins Vollbild (so bleibt die Zeitleiste sichtbar) */
    hoist = { parent: v.parentNode, next: v.nextSibling };
    document.documentElement.appendChild(v);
    v.style.cssText = 'position:fixed!important;left:0!important;top:0!important;width:100vw!important;height:100vh!important;' +
      'z-index:2147483645!important;background:#000!important;object-fit:contain!important;transform:none!important;max-width:none!important;max-height:none!important;' +
      'filter:none!important;-webkit-filter:none!important;opacity:1!important;visibility:visible!important;clip-path:none!important;mix-blend-mode:normal!important';
    /* dem Player der Seite melden, dass er jetzt bildschirmgross ist (waehlt dann meist bessere Qualitaet) */
    [50, 600, 2000].forEach(function (ms) { setTimeout(function () { try { window.dispatchEvent(new Event('resize')); } catch (e5) {} }, ms); });
    setTimeout(function () { if (full === v && v.videoHeight && v.videoHeight < 400) toast('Nur ' + v.videoHeight + 'p – evtl. Vorschau-Clip. Zurück und Video öffnen'); }, 3500);
    if (v.paused) { var pp = v.play(); if (pp && pp.catch) pp.catch(function () {}); }
    var de = document.documentElement, req = de.requestFullscreen || de.webkitRequestFullscreen;
    try { var p = req && req.call(de); if (p && p.catch) p.catch(function () {}); } catch (e3) {}
    if (ring) ring.style.display = 'none';
    if (badgeEl) badgeEl.style.visibility = 'hidden';
    ['play', 'pause', 'seeked'].forEach(function (ev) { v.addEventListener(ev, function () { if (full === v) osdShow(); }); });
    clearInterval(osdTick); osdTick = setInterval(osdUpdate, 1000);
    osdShow(4000);
  }
  
  /* Zweite Vollbild-Art: Video bleibt im Player, der Player-Rahmen geht ins Vollbild (fuer Player, die beim Herausnehmen das Bild verlieren) */
  var fsWrap = null, fsWrapCss = '', fsChain = [], fsNative = false;
  function fsHost() {
    if (fsWrap) return fsWrap;
    var fe = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsNative && fe && fe.tagName !== 'VIDEO' && fe !== document.documentElement) return fe;
    return document.documentElement;
  }
  /* Dritte Art: Vollbild-Knopf der Seite druecken, sonst das Video selbst ueber den Fernseher ins Vollbild (nichts wird umgebaut) */
  function fullNative(v) {
    fsNative = true;
    var scope = playerBox(v), btn = null;
    for (var up = 0; up < 4 && scope && !btn; up++) {
      var bs = scope.querySelectorAll('[class*="fullscreen" i],[class*="full-screen" i],[aria-label*="fullscreen" i],[aria-label*="full screen" i],[title*="fullscreen" i],[title*="full screen" i],[aria-label*="Vollbild" i],[title*="Vollbild" i],[data-tooltip*="fullscreen" i]');
      for (var i = 0; i < bs.length; i++) { if (visible(bs[i]) || bs[i].offsetParent) { btn = bs[i]; break; } }
      if (!btn && bs.length) btn = bs[0];
      scope = scope.parentElement;
    }
    if (btn) { try { clickEl(btn); } catch (e) {} }
    setTimeout(function () {
      if (full !== v) return;
      if (!(document.fullscreenElement || document.webkitFullscreenElement)) {
        var req = v.requestFullscreen || v.webkitRequestFullscreen || v.webkitEnterFullscreen;
        try { var p = req && req.call(v); if (p && p.catch) p.catch(function () {}); } catch (e2) {}
      }
      if (osd) { osd.remove(); osd = null; } osdShow(4000);
    }, btn ? 700 : 0);
    if (v.paused) { var pp = v.play(); if (pp && pp.catch) pp.catch(function () {}); }
    if (ring) ring.style.display = 'none';
    if (badgeEl) badgeEl.style.visibility = 'hidden';
    ['play', 'pause', 'seeked'].forEach(function (ev) { v.addEventListener(ev, function () { if (full === v) osdShow(); }); });
    clearInterval(osdTick); osdTick = setInterval(osdUpdate, 1000);
  }
  var fsNativeOn = false;
  document.addEventListener('fullscreenchange', function () {
    var fe = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsNative && fe) { fsNativeOn = true; var t = document.getElementById('lumen-toast'); if (t && fe.tagName !== 'VIDEO') fe.appendChild(t); if (osd) { osd.remove(); osd = null; osdShow(); } return; }
    if (fsNative && fsNativeOn && full && !fe) { fsNativeOn = false; toggleFull(full); }
  });
  function fsMode() { try { return localStorage.getItem('lumen-fsmode') || 'hoist'; } catch (e) { return 'hoist'; } }
  function playerBox(v) {
    var r = v.getBoundingClientRect(), box = v.parentElement || v, el = box;
    for (var i = 0; i < 5 && el && el.parentElement && el.parentElement !== document.body; i++) {
      var q = el.parentElement.getBoundingClientRect();
      if (q.width > r.width * 1.35 + 40 || q.height > r.height * 1.35 + 40) break;
      el = el.parentElement; box = el;
    }
    return box;
  }
  function fullFrame(v) {
    var w = playerBox(v); fsWrap = w; fsWrapCss = w.style.cssText;
    w.style.cssText = fsWrapCss + ';background:#000!important;filter:none!important;';
    /* alle Huellen zwischen Rahmen und Video auf volle Groesse ziehen (sonst bleibt das Video klein) */
    fsChain = [];
    for (var el = v.parentElement; el && el !== w && fsChain.length < 12; el = el.parentElement) {
      fsChain.push([el, el.style.cssText]);
      el.style.cssText += ';width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;min-width:0!important;' +
        'left:0!important;top:0!important;margin:0!important;padding:0!important;transform:none!important;filter:none!important';
    }
    w.style.cssText += ';width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;transform:none!important;margin:0!important';
    var vpos = ''; try { vpos = getComputedStyle(v).position; } catch (e0) {}
    v.style.cssText = saved + (vpos === 'absolute' || vpos === 'fixed' ? ';left:0!important;top:0!important;right:auto!important;bottom:auto!important;transform:none!important' : '') + ';width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;object-fit:contain!important;' +
      'filter:none!important;-webkit-filter:none!important;opacity:1!important;visibility:visible!important';
    var tt = document.getElementById('lumen-toast'); if (tt) w.appendChild(tt);
    var req = w.requestFullscreen || w.webkitRequestFullscreen, ok = false;
    try { var p = req && req.call(w); ok = !!req; if (p && p.catch) p.catch(function () {
      w.style.cssText = fsWrapCss + ';position:fixed!important;left:0!important;top:0!important;width:100vw!important;height:100vh!important;z-index:2147483645!important;background:#000!important;transform:none!important'; }); } catch (e) {}
    if (!ok) w.style.cssText = fsWrapCss + ';position:fixed!important;left:0!important;top:0!important;width:100vw!important;height:100vh!important;z-index:2147483645!important;background:#000!important;transform:none!important';
    [300, 1200].forEach(function (ms) { setTimeout(function () { try { window.dispatchEvent(new Event('resize')); } catch (e5) {} }, ms); });
    if (v.paused) { var pp = v.play(); if (pp && pp.catch) pp.catch(function () {}); }
    if (ring) ring.style.display = 'none';
    if (badgeEl) badgeEl.style.visibility = 'hidden';
    ['play', 'pause', 'seeked'].forEach(function (ev) { v.addEventListener(ev, function () { if (full === v) osdShow(); }); });
    clearInterval(osdTick); osdTick = setInterval(osdUpdate, 1000);
    osdShow(4000);
  }
  function switchFsMode() {
    var v = full, cm = fsMode(), m = cm === 'hoist' ? 'frame' : cm === 'frame' ? 'native' : 'hoist';
    try { localStorage.setItem('lumen-fsmode', m); } catch (e) {}
    toggleFull(v);
    setTimeout(function () { toggleFull(v); toast(m === 'frame' ? 'Vollbild-Art 2: im Player' : m === 'native' ? 'Vollbild-Art 3: Seiten-Vollbild' : 'Vollbild-Art 1: über der Seite'); }, m === 'native' ? 500 : 350);
  }

  /* Gehoert das gewaehlte Element zu einem Video (Player-Huelle, Play-Knopf, Vorschau im Player)? */
  /* Im selben Player das echte Video waehlen, nicht die unscharfe Hintergrund-Kopie oder einen Vorschau-Clip */
  function vidScore(v) {
    var sc = 0, st; try { st = getComputedStyle(v); } catch (e) { return 0; }
    if (/blur/.test(st.filter || '') || /blur/.test(st.webkitFilter || '')) sc -= 100;
    if (+st.opacity < 0.5) sc -= 40;
    if (!v.paused) sc += 20;
    if (!v.muted) sc += 15;
    if (v.loop) sc -= 15;
    if (isFinite(v.duration) && v.duration > 90) sc += 25;
    sc += Math.min(30, (v.videoHeight || 0) / 36);
    var r = v.getBoundingClientRect(); if (r.width < 20 || r.height < 20) sc -= 20;
    return sc;
  }
  function bestVideo(v) {
    if (!v) return v;
    var box = v, list = [];
    for (var up = 0; up < 6 && box.parentElement; up++) {
      box = box.parentElement; list = box.querySelectorAll('video');
      if (list.length > 1) break;
    }
    var best = v, bs = vidScore(v);
    for (var i = 0; i < list.length; i++) { var s2 = vidScore(list[i]); if (s2 > bs) { bs = s2; best = list[i]; } }
    return best;
  }
  function videoFor(el) {
    if (!el) return null;
    if (el.tagName === 'VIDEO') return bestVideo(el);
    var inside = el.querySelector && el.querySelector('video'); if (inside) return bestVideo(inside);
    var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var vids = document.querySelectorAll('video');
    for (var i = 0; i < vids.length; i++) {
      var q = vids[i].getBoundingClientRect();
      if (q.width > 200 && cx >= q.left && cx <= q.right && cy >= q.top && cy <= q.bottom) return bestVideo(vids[i]);
    }
    return null;
  }
  function playPause(v) {
    if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(function (e) { toast('Abspielen blockiert: ' + e.name); }); toast('▶'); }
    else { v.pause(); toast('❚❚'); }
    osdShow();
  }

  /* Eingebetteter Player einer fremden Adresse: dort kommt Lumen nicht hinein, also den Player als eigene Seite oeffnen */
  function frameIn(el) {
    if (!el || !el.querySelectorAll) return null;
    var f = el.querySelectorAll('iframe');
    for (var i = 0; i < f.length; i++) { var r = f[i].getBoundingClientRect(); if (r.width > 300 && r.height > 160) return f[i]; }
    return null;
  }
  function httpUrl(u, base) { try { u = new URL(u, base || location.href).href; } catch (e) { return ''; } return /^https?:/.test(u) ? u : ''; }
  /* Adresse eines Players finden: src, Lazy-Attribute, oder (bei leeren Rahmen derselben Seite) innen nachsehen */
  function frameTarget(fr, depth) {
    depth = depth || 0;
    var rawSrc = fr.getAttribute('src') || '';
    var u = /^\s*javascript:/i.test(rawSrc) ? '' : httpUrl(rawSrc);
    if (!u && /^\s*javascript:/i.test(rawSrc)) { /* z. B. javascript:window.location.replace('https://…') */
      var jm = /((?:https?:)?\/\/[^'"\s)\\]+)/.exec((function () { try { return decodeURIComponent(rawSrc.replace(/\+/g, '%2B')); } catch (e) { return rawSrc; } })());
      if (jm) u = httpUrl(jm[1].replace(/&amp;/g, '&'));
    }
    if (!u) for (var i = 0; i < fr.attributes.length; i++) { var at = fr.attributes[i]; if (/src|url/i.test(at.name) && /^(https?:)?\/\//.test(at.value)) { u = httpUrl(at.value); if (u) break; } }
    var inner = null; try { inner = fr.contentDocument; } catch (e) {}
    if (inner) { /* lesbarer Rahmen: zuerst darin nach dem eigentlichen Player suchen */
      var nf = inner.querySelectorAll('iframe');
      for (var j = 0; j < nf.length && depth < 3; j++) { var t = frameTarget(nf[j], depth + 1); if (t.url || t.video) return t; }
      var v = inner.querySelector('video');
      if (v) { var vs = httpUrl(v.currentSrc || v.src || '', inner.baseURI); if (!vs) { var so = v.querySelector('source[src]'); if (so) vs = httpUrl(so.getAttribute('src'), inner.baseURI); } return vs ? { url: vs, video: v } : { url: '', video: v, frame: fr }; }
      try { var lu = httpUrl(fr.contentWindow.location.href); if (lu && !u && lu.split('#')[0] !== location.href.split('#')[0]) u = lu; } catch (e1) {}
    }
    if (u) return { url: u };
    return { url: '', why: (fr.getAttribute('srcdoc') != null ? 'srcdoc' : (fr.getAttribute('src') || 'ohne Adresse')).slice(0, 40) + (inner ? ', lesbar' : ', gesperrt') };
  }
  function openFrame(fr) {
    var t = frameTarget(fr);
    if (t.url) { toast('Player wird geöffnet …'); location.href = t.url; return; }
    if (t.video) { /* Video steckt in einem lesbaren Rahmen: dort abspielen und den Rahmen gross machen */
      var v = t.video; if (v.paused) { var pp = v.play(); if (pp && pp.catch) pp.catch(function () {}); } else v.pause();
      fr.style.cssText = 'position:fixed!important;left:0!important;top:0!important;width:100vw!important;height:100vh!important;z-index:2147483645!important;border:0!important;background:#000!important';
      try { (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen).call(document.documentElement); } catch (e) {}
      toast(v.paused ? '❚❚' : '▶'); return;
    }
    toast('Player lässt sich nicht separat öffnen (' + (t.why || '?') + ')');
  }

  function clickEl(el) {
    var r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    var o = { bubbles: true, cancelable: true, view: window, clientX: x, clientY: y };
    try {
      el.dispatchEvent(new PointerEvent('pointerdown', o)); el.dispatchEvent(new MouseEvent('mousedown', o));
      el.dispatchEvent(new PointerEvent('pointerup', o)); el.dispatchEvent(new MouseEvent('mouseup', o));
    } catch (e) {}
    el.click();
    if (el.tagName === 'INPUT' && (el.type === 'checkbox' || el.type === 'radio')) toast(el.checked ? '☑' : '☐');
  }

  /* ---------- Tasten ---------- */
  var backDown = 0, okDown = 0, okLong = false, okTimer = null;
  document.addEventListener('keyup', function (e) { if (e.keyCode === KEY.BACK) backDown = 0; }, true);
  document.addEventListener('keydown', function (e) {
    var k = e.keyCode, v = activeVideo(), t = e.target && e.target.tagName;
    if (mouse && (k === KEY.L || k === KEY.R || k === KEY.U || k === KEY.D)) { e.preventDefault(); e.stopPropagation(); moveMouse(k); return; }
    if (mouse && k === KEY.BACK) { e.preventDefault(); e.stopImmediatePropagation(); mouseOff(); return; }
    if (k === KEY.ZERO && t !== 'INPUT') { e.preventDefault(); goStart(); return; }
    if ((t === 'INPUT' || t === 'TEXTAREA') && (k === KEY.L || k === KEY.R)) return;
    if (v && (full || (cur === v)) && (k === KEY.L || k === KEY.R)) { e.preventDefault(); e.stopPropagation(); seek(v, k === KEY.R ? 30 : -30); return; }
    if (v && (k === KEY.FF || k === KEY.RW)) { e.preventDefault(); seek(v, k === KEY.FF ? 30 : -30); return; }
    if (v && (k === KEY.PLAY || k === KEY.PLAY2 || k === KEY.PAUSE)) { e.preventDefault(); playPause(v); return; }
    if (full && k === KEY.U) { e.preventDefault(); e.stopPropagation(); saveVideo(full); return; }
    if (full && k === KEY.D) { e.preventDefault(); e.stopPropagation(); switchFsMode(); return; }
    if (k === KEY.L || k === KEY.R || k === KEY.U || k === KEY.D) { e.preventDefault(); e.stopPropagation(); move(k); return; }
    if (k === KEY.OK && t !== 'INPUT') {
      e.preventDefault(); e.stopPropagation();
      if (e.repeat || (okDown && Date.now() - okDown < 1500)) return;
      okDown = Date.now(); okLong = false;
      clearTimeout(okTimer);
      okTimer = setTimeout(function () { okLong = true; if (!mouse && window.__lumenLongOK && window.__lumenLongOK()) return; if (mouse) mouseOff(); else mouseOn(); }, 700);
      return;
    }
  }, true);

  function shortOK() {
    if (mouse) { mouseClick(); return; }
    if (full) { playPause(full); return; } /* im Vollbild: OK = Pause/Weiter */
    if (!cur) return;
    {
      var vv = videoFor(cur);
      if (vv && !(cur.tagName === 'A' && cur.href && !vv.contains(cur) && cur.getBoundingClientRect().width < 400)) {
        if (vv.paused) playPause(vv); if (!full) toggleFull(vv);
      }
      else if (cur.tagName === 'INPUT' || cur.tagName === 'TEXTAREA') { try { cur.focus(); } catch (e4) {} }
      else if (cur.tagName === 'IFRAME') { openFrame(cur); }
      else if (frameIn(cur)) { openFrame(frameIn(cur)); }
      else clickEl(cur);
    }
  }
  document.addEventListener('keyup', function (e) {
    if (e.keyCode !== KEY.OK || !okDown) return;
    var t = e.target && e.target.tagName; if (t === 'INPUT') return;
    e.preventDefault(); e.stopPropagation();
    clearTimeout(okTimer); okDown = 0;
    if (!okLong) shortOK();
    okLong = false;
  }, true);
  document.addEventListener('keydown', function (e) {
    var k = e.keyCode;
    if (k === KEY.BACK) {
      if (location.hostname === 'example.com' && isTop) {
        e.preventDefault();
        if (mouse) { mouseOff(); return; }
        if (modalOpen) { if (document.activeElement && document.activeElement.tagName === 'INPUT') document.activeElement.blur(); closeModal(); return; }
        exitApp(); return;
      }
      e.preventDefault(); e.stopPropagation();
      if (e.repeat || (backDown && Date.now() - backDown > 700)) { goStart(); return; }
      if (!backDown) backDown = Date.now();
      if (full) { toggleFull(full); return; }
      if (!isTop) { try { window.parent.focus(); } catch (e3) {} return; }
      if (location.href.indexOf(START) === 0) return; /* auf Startseite: nichts */
      if (history.length > 1) history.back(); else goStart();
    }
  }, true);

  /* ---------- Fokus nie an fremde eingebettete Player verlieren (dort fehlt unser Code, Tasten gingen verloren) ---------- */
  function reclaim() {
    var a = document.activeElement;
    if (a && a.tagName === 'IFRAME') { try { a.blur(); } catch (e) {} try { window.focus(); } catch (e2) {} if (document.body) { document.body.setAttribute('tabindex', '-1'); try { document.body.focus(); } catch (e3) {} } }
  }
  if (isTop) {
    window.addEventListener('blur', function () { setTimeout(reclaim, 50); });
    setInterval(reclaim, 1000);
  }

  /* ---------- Bildschirmschoner nur waehrend ein Video laeuft unterdruecken (OLED: bei Pause darf er kommen) ---------- */
  var saverOff = false;
  function setSaver(off) {
    if (off === saverOff) return; saverOff = off;
    try { webapis.appcommon.setScreenSaver(off ? webapis.appcommon.AppCommonScreenSaverState.SCREEN_SAVER_OFF : webapis.appcommon.AppCommonScreenSaverState.SCREEN_SAVER_ON); } catch (e) {}
    try { if (off) tizen.power.request('SCREEN', 'SCREEN_NORMAL'); else tizen.power.release('SCREEN'); } catch (e2) {}
  }
  if (isTop) setInterval(function () {
    var playing = false, v = document.querySelectorAll('video');
    for (var i = 0; i < v.length; i++) if (!v[i].paused && !v[i].ended && v[i].readyState > 2) playing = true;
    if (!playing && full && !full.paused) playing = true;
    setSaver(playing);
    if (playing) { try { webapis.appcommon.setScreenSaver(webapis.appcommon.AppCommonScreenSaverState.SCREEN_SAVER_OFF); } catch (e) {} }
  }, 15000);

  /* ---------- Start ---------- */
  if (!isTop) { window.addEventListener('focus', function () { setTimeout(function () { if (document.body) move(KEY.D); }, 100); }); return; }
  ready(function () {
    if (location.hostname === 'example.com') { startPage(); return; }
    sweepAds();
    setInterval(sweepAds, 2000);
    var lastOv = null;
    setInterval(function () { var o = overlayRoot(); if (o && o !== lastOv) { lastOv = o; cur = null; move(KEY.D); toast('Hinweisfenster erkannt'); } else if (!o) lastOv = null; }, 1500);
    setTimeout(function () { move(KEY.D); }, 800);
  });
})();
  };
  function fallback() { window.__lumenSrc = ''; embedded(); }
  try {
    var x = new XMLHttpRequest();
    x.open('GET', 'https://raw.githubusercontent.com/horstmuettler/lumen/main/core.js?t=' + Date.now());
    x.timeout = 3000;
    x.onload = function () { if (x.status === 200) { try { window.__lumenSrc = '⟳ '; (0, eval)(x.responseText); return; } catch (e) {} } fallback(); };
    x.onerror = x.ontimeout = fallback;
    x.send();
  } catch (e) { fallback(); }
})();
