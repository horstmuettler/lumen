/* Lumen Test – automatisch erzeugt mit build.sh, bitte core.js bearbeiten */
(function () {
  if (window.__lumenBoot) return; window.__lumenBoot = true;
  var embedded = function () {
/* Lumen Test – Machbarkeitstest fuer TizenBrew (ES5, keine Abhaengigkeiten) */
(function () {
  if (window.__lumenTest) return;
  window.__lumenTest = true;
  var START = 'https://example.com/';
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
    if (badgeEl && !badgeEl.isConnected) { document.documentElement.appendChild(badgeEl); }
    if (!badgeEl) {
      badgeEl = document.createElement('div');
      badgeEl.style.cssText = 'position:fixed;top:16px;right:16px;z-index:2147483647;background:#007ADF;color:#fff;' +
        'font:600 22px/1.2 sans-serif;padding:10px 18px;border-radius:24px;box-shadow:0 4px 16px rgba(0,0,0,.5);pointer-events:none';
      document.documentElement.appendChild(badgeEl);
    }
    var v = document.querySelectorAll('video').length;
    badgeEl.textContent = 'Lumen aktiv ' + (window.__lumenSrc || '') + 'v0.11 · Videos: ' + v + ' · Werbung weg: ' + blocked;
  }
  function toast(t) {
    if (!document.body) return;
    var el = document.getElementById('lumen-toast');
    if (!el) {
      el = document.createElement('div'); el.id = 'lumen-toast';
      el.style.cssText = 'position:fixed;left:50%;top:45%;transform:translateX(-50%);z-index:2147483647;background:rgba(0,0,0,.75);' +
        'color:#fff;font:700 48px sans-serif;padding:24px 48px;border-radius:40px;pointer-events:none';
      document.body.appendChild(el);
    }
    el.textContent = t; el.style.display = 'block';
    clearTimeout(el._t); el._t = setTimeout(function () { el.style.display = 'none'; }, 1200);
  }

  function exitApp() {
    var ok = false;
    try { tizen.application.getCurrentApplication().exit(); ok = true; } catch (e) {}
    if (!ok) { try { window.close(); } catch (e2) {} }
    setTimeout(function () { toast('Beenden geht hier nicht – bitte Home-Taste'); }, 600);
  }

  /* ---------- Startseite (auf example.com) ---------- */
  function startPage() {
    document.title = 'Lumen Test';
    document.body.innerHTML = '';
    document.body.style.cssText = 'margin:0;height:100vh;overflow:hidden;background:radial-gradient(ellipse at 40% 45%,#123f3a,#0a2026 35%,#05070b 75%);' +
      'color:#fff;font-family:sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.5vw';
    var h = document.createElement('div'); h.style.cssText = 'font:700 5vw sans-serif'; h.textContent = 'Lumen Test';
    var p = document.createElement('div'); p.style.cssText = 'font:2vw sans-serif;color:#aab4bc;text-align:center;max-width:85vw';
    p.textContent = 'Adresse eingeben (am einfachsten mit der SmartThings-Tastatur), dann OK. ' +
      'Auf jeder Seite: Pfeiltasten = Fokus springen, OK = klicken, im Video ◀ ▶ = 30 s spulen, Zurück = zurück, Taste 0 = hierher.';
    var inp = document.createElement('input'); inp.type = 'url'; inp.placeholder = 'z. B. seite.de';
    inp.style.cssText = 'box-sizing:border-box;width:80vw;font:3vw sans-serif;padding:1.5vw 2.5vw;border-radius:4vw;border:3px solid rgba(255,255,255,.3);' +
      'background:rgba(255,255,255,.08);color:#fff;outline:none';
    var preview = document.createElement('div');
    preview.style.cssText = 'font:600 2.6vw sans-serif;color:#fff;min-height:3.5vw;max-width:85vw;word-break:break-all;text-align:center';
    inp.addEventListener('input', function () { preview.textContent = inp.value ? 'Eingabe: ' + inp.value : ''; });
    var lb = null, last = ''; try { last = localStorage.getItem('lumen-last') || ''; } catch (e) {}
    function go() {
      var u = (inp.value || '').trim(); if (!u) return;
      if (u.indexOf('.') < 0) { toast('Bitte mit Endung, z. B. seite.de'); return; }
      if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
      try { localStorage.setItem('lumen-last', inp.value.trim()); } catch (e) {}
      location.href = u;
    }
    inp.addEventListener('keydown', function (e) { if (e.keyCode === 13 || e.keyCode === 65376) { e.preventDefault(); go(); } });
    var b = document.createElement('button'); b.textContent = 'Öffnen';
    b.style.cssText = 'font:600 2.5vw sans-serif;padding:1.2vw 4vw;border-radius:40px;border:0;background:#007ADF;color:#fff';
    b.addEventListener('click', go);
    document.body.appendChild(h); document.body.appendChild(p); document.body.appendChild(inp); document.body.appendChild(preview); document.body.appendChild(b);
    var quit = document.createElement('button'); quit.textContent = 'Beenden';
    quit.style.cssText = 'position:fixed;left:2vw;top:2vw;font:600 2vw sans-serif;padding:1vw 3vw;border-radius:3vw;border:0;background:#8a2a3a;color:#fff';
    quit.addEventListener('click', exitApp);
    document.body.appendChild(quit);
    if (last && last.indexOf('.') > 0) {
      lb = document.createElement('button'); lb.textContent = 'Zuletzt: ' + last;
      lb.style.cssText = 'font:2vw sans-serif;padding:1vw 3vw;border-radius:3vw;border:2px solid rgba(255,255,255,.3);background:transparent;color:#cfd6dc';
      lb.addEventListener('click', function () { inp.value = last; go(); });
      document.body.appendChild(lb);
    }
    badgeEl = null; badge(); setTimeout(function () { setFocus(last && last.indexOf('.') > 0 ? lb : inp); }, 300);
    inp.addEventListener('blur', function () { if (cur === inp) setFocus(inp); });
  }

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
    var useTiles = tiles.length >= 3;
    if (!cur || !cur.isConnected || !visible(cur) || (ovNow && !ovNow.contains(cur) && !(ovNow.shadowRoot && ovNow.shadowRoot.contains(cur)))) {
      var bigV = document.querySelectorAll('video');
      for (var bv = 0; bv < bigV.length; bv++) { var br = bigV[bv].getBoundingClientRect(); if (br.width > innerWidth * 0.4 && br.top < innerHeight && br.bottom > 0) { setFocus(bigV[bv]); return; } }
      var pool = useTiles ? tiles : c, best0 = null, d0 = 1e9;
      for (var k = 0; k < pool.length; k++) { var dd = Math.abs(pool[k].r.top) + pool[k].r.left / 4; if (pool[k].r.top >= -10 && pool[k].r.top < innerHeight && dd < d0) { d0 = dd; best0 = pool[k].el; } }
      if (best0) setFocus(best0); else if (pool.length) setFocus(pool[0].el); return;
    }
    var a = cur.getBoundingClientRect();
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
    if (el.tagName === 'IFRAME') { toast('Fremder Player – Klick hier nicht möglich'); return; }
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
    try { v.currentTime = Math.max(0, Math.min((v.duration || 1e9) - 1, v.currentTime + d)); toast((d > 0 ? '⏩ +' : '⏪ −') + Math.abs(d) + ' s  ·  ' + fmt(v.currentTime)); }
    catch (e) { toast('Spulen geht hier nicht'); }
  }
  var hoist = null;
  function toggleFull(v) {
    if (full) {
      var f = full; full = null;
      try { if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {}
      if (hoist) { try { hoist.parent.insertBefore(f, hoist.next); } catch (e2) {} hoist = null; }
      f.style.cssText = saved; if (ring) ring.style.display = 'block'; toast('Vollbild aus'); return;
    }
    full = v; saved = v.style.cssText;
    var req = v.requestFullscreen || v.webkitRequestFullscreen || v.webkitEnterFullscreen;
    var p = null;
    try { p = req ? req.call(v) : null; } catch (e3) { p = null; req = null; }
    function css() {
      if (full !== v) return;
      /* Fallback: Video aus dem Player herausloesen und ueber die ganze Seite legen */
      hoist = { parent: v.parentNode, next: v.nextSibling };
      document.documentElement.appendChild(v);
      v.style.cssText = 'position:fixed!important;left:0!important;top:0!important;width:100vw!important;height:100vh!important;' +
        'z-index:2147483645!important;background:#000!important;object-fit:contain!important;transform:none!important;max-width:none!important;max-height:none!important';
      if (v.paused) { var pp = v.play(); if (pp && pp.catch) pp.catch(function () {}); }
    }
    if (p && p.catch) p.catch(css); else if (!req) css();
    if (ring) ring.style.display = 'none'; toast('Vollbild · ◀ ▶ = 30 s · Zurück = raus');
  }
  document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement && full && !hoist) { full.style.cssText = saved; full = null; if (ring) ring.style.display = 'block'; } });
  /* Gehoert das gewaehlte Element zu einem Video (Player-Huelle, Play-Knopf, Vorschau im Player)? */
  function videoFor(el) {
    if (!el) return null;
    if (el.tagName === 'VIDEO') return el;
    var inside = el.querySelector && el.querySelector('video'); if (inside) return inside;
    var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var vids = document.querySelectorAll('video');
    for (var i = 0; i < vids.length; i++) {
      var q = vids[i].getBoundingClientRect();
      if (q.width > 200 && cx >= q.left && cx <= q.right && cy >= q.top && cy <= q.bottom) return vids[i];
    }
    return null;
  }
  function playPause(v) {
    if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(function (e) { toast('Abspielen blockiert: ' + e.name); }); toast('▶'); }
    else { v.pause(); toast('❚❚'); }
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
    if (k === KEY.ZERO && t !== 'INPUT') { e.preventDefault(); location.href = START; return; }
    if ((t === 'INPUT' || t === 'TEXTAREA') && (k === KEY.L || k === KEY.R)) return;
    if (v && (full || (cur === v)) && (k === KEY.L || k === KEY.R)) { e.preventDefault(); e.stopPropagation(); seek(v, k === KEY.R ? 30 : -30); return; }
    if (v && (k === KEY.FF || k === KEY.RW)) { e.preventDefault(); seek(v, k === KEY.FF ? 30 : -30); return; }
    if (v && (k === KEY.PLAY || k === KEY.PLAY2 || k === KEY.PAUSE)) { e.preventDefault(); playPause(v); return; }
    if (full && (k === KEY.U || k === KEY.D)) { e.preventDefault(); return; }
    if (k === KEY.L || k === KEY.R || k === KEY.U || k === KEY.D) { e.preventDefault(); e.stopPropagation(); move(k); return; }
    if (k === KEY.OK && t !== 'INPUT') {
      e.preventDefault(); e.stopPropagation();
      if (e.repeat || (okDown && Date.now() - okDown < 1500)) return;
      okDown = Date.now(); okLong = false;
      clearTimeout(okTimer);
      okTimer = setTimeout(function () { okLong = true; if (mouse) mouseOff(); else mouseOn(); }, 700);
      return;
    }
  }, true);

  function shortOK() {
    if (mouse) { mouseClick(); return; }
    if (!cur) return;
    {
      var vv = videoFor(cur);
      if (vv && !(cur.tagName === 'A' && cur.href && !vv.contains(cur) && cur.getBoundingClientRect().width < 400)) {
        if (vv.paused) { playPause(vv); if (!full) toggleFull(vv); } else toggleFull(vv);
      }
      else if (cur.tagName === 'INPUT' || cur.tagName === 'TEXTAREA') { try { cur.focus(); } catch (e4) {} }
      else if (cur.tagName === 'IFRAME') { toast('Eingebetteter Player – bitte Video daneben wählen'); }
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
        /* Auf der Startseite: App beenden */
        e.preventDefault(); exitApp();
        return;
      }
      e.preventDefault(); e.stopPropagation();
      if (e.repeat || (backDown && Date.now() - backDown > 700)) { location.href = START; return; }
      if (!backDown) backDown = Date.now();
      if (full) { toggleFull(full); return; }
      if (!isTop) { try { window.parent.focus(); } catch (e3) {} return; }
      if (location.href.indexOf(START) === 0) return; /* auf Startseite: nichts */
      if (history.length > 1) history.back(); else location.href = START;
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
