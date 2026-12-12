/* Prime Hub Showcase — shared UI helpers */
(function () {
  'use strict';

  /* reveal on scroll */
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (e) { io.observe(e); });
    // safety net: never leave content invisible if the observer never fires
    setTimeout(function () { els.forEach(function (e) { e.classList.add('in'); }); }, 1200);
  }

  /* animated counters: <b data-count="120" data-suffix="%"> */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    var dur = 1100, t0 = null;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = target * eased;
      el.textContent = (target % 1 ? val.toFixed(1) : Math.round(val).toLocaleString('en-US')) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function initCounters() {
    var els = document.querySelectorAll('[data-count]');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) { els.forEach(animateCount); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    els.forEach(function (e) { io.observe(e); });
    setTimeout(function () {
      els.forEach(function (e) {
        if (!e.dataset.done) {
          e.dataset.done = '1';
          var t = parseFloat(e.getAttribute('data-count'));
          e.textContent = (t % 1 ? t.toFixed(1) : t.toLocaleString('en-US')) + (e.getAttribute('data-suffix') || '');
        }
      });
    }, 1600);
  }

  /* toast */
  function toast(msg, kind) {
    var wrap = document.querySelector('.toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'toast-wrap';
      wrap.style.cssText = 'position:fixed;top:58px;left:50%;transform:translateX(-50%);z-index:300;display:flex;flex-direction:column;gap:8px;align-items:center;pointer-events:none';
      document.body.appendChild(wrap);
    }
    var t = document.createElement('div');
    t.className = 'toast' + (kind ? ' ' + kind : '');
    t.style.cssText = 'background:' + (kind === 'bad' ? '#a52a2a' : (kind === 'ok' ? '#127a3d' : '#0A1F3C')) +
      ';color:#fff;padding:8px 15px;border-radius:999px;font-size:.8rem;font-weight:700;box-shadow:0 12px 30px -12px rgba(0,0,0,.5);display:flex;gap:7px;align-items:center;font-family:Cairo,sans-serif';
    t.textContent = (kind === 'ok' ? '✓ ' : (kind === 'bad' ? '! ' : '')) + msg;
    wrap.appendChild(t);
    setTimeout(function () {
      t.style.transition = 'opacity .3s, transform .3s';
      t.style.opacity = '0';
      t.style.transform = 'translateY(8px)';
      setTimeout(function () { t.remove(); }, 320);
    }, 2000);
  }

  function money(n, cur) {
    var v = Math.round(n * 100) / 100;
    return v.toLocaleString('ar-EG', { maximumFractionDigits: 2 }) + ' ' + (cur || 'ج.م');
  }

  /* demo ribbon helper: injects a bar at the very top of a demo page */
  var BAR_CSS = '.demo-bar{background:#08182e;color:#cfd9e6;font-size:.82rem;border-bottom:1px solid rgba(255,255,255,.08);position:relative;z-index:80}' +
    '.demo-bar .container{max-width:1180px;margin:0 auto;padding:0 16px;display:flex;align-items:center;gap:16px;height:44px;flex-wrap:nowrap;overflow:hidden}' +
    '.demo-bar b{color:#E7C765;font-weight:700}' +
    '.demo-bar a{text-decoration:none;color:inherit}' +
    '.demo-bar .back{display:inline-flex;align-items:center;gap:6px;font-weight:700;color:#fff;white-space:nowrap;flex:0 0 auto}' +
    '.demo-bar .mid{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center;font-family:"Cairo",sans-serif}' +
    '.demo-bar .wa{white-space:nowrap;font-weight:700;color:#E7C765;flex:0 0 auto;font-family:"Cairo",sans-serif}' +
    '@media (max-width:760px){.demo-bar .mid{display:none}}' +
    '@media (max-width:420px){.demo-bar .wa{font-size:.74rem}}';

  function demoBar(opts) {
    opts = opts || {};
    if (!document.getElementById('ph-demo-bar-css')) {
      var st = document.createElement('style');
      st.id = 'ph-demo-bar-css';
      st.textContent = BAR_CSS;
      document.head.appendChild(st);
    }
    var title = opts.title || 'ديمو من برايم هب';
    var back = opts.back || '../../';
    var el = document.createElement('div');
    el.className = 'demo-bar';
    el.innerHTML =
      '<div class="container">' +
      '<a class="back" href="' + back + '">→ رجوع للشو كيس</a>' +
      '<span class="mid">ديمو تجريبي — <b>' + title + '</b></span>' +
      '<a class="wa" href="https://wa.me/201026823510">واتساب 01026823510</a>' +
      '</div>';
    document.body.insertBefore(el, document.body.firstChild);
  }

  window.PH = { toast: toast, money: money, demoBar: demoBar };

  document.addEventListener('DOMContentLoaded', function () {
    initReveal();
    initCounters();
  });
})();
