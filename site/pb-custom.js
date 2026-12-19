/* preload: product sliders and images load up front, not while scrolling */
(function () {
  if (window.__pbPre || !window.IntersectionObserver) return; window.__pbPre = 1;
  var IO = window.IntersectionObserver, SEL = '.s-block--products-slider, .s-block--products-slider *, [class*="products-slider"], [class*="products-carousel"]';
  function W(cb, o) {
    var self = this, big = null;
    var wrap = function (es) { cb(es, self); };
    var real = new IO(wrap, o);
    ['root', 'rootMargin', 'thresholds'].forEach(function (k) { Object.defineProperty(self, k, { get: function () { return real[k]; } }); });
    this.observe = function (t) {
      if (t && t.closest && (t.matches(SEL) || t.closest(SEL))) { if (!big) big = new IO(wrap, Object.assign({}, o || {}, { rootMargin: '4000px 0px 4000px 0px' })); big.observe(t); }
      else real.observe(t);
    };
    this.unobserve = function (t) { real.unobserve(t); if (big) big.unobserve(t); };
    this.disconnect = function () { real.disconnect(); if (big) big.disconnect(); };
    this.takeRecords = function () { return real.takeRecords(); };
  }
  W.prototype = IO.prototype;
  window.IntersectionObserver = W;
  var go = false;
  function eager() { if (!go) return; document.querySelectorAll('main img[loading="lazy"]').forEach(function (i) { i.loading = 'eager'; }); }
  function later(f) { (window.requestIdleCallback || function (c) { setTimeout(c, 300); })(f, { timeout: 2500 }); }
  function start() { setTimeout(function () { later(function () { go = true; eager(); }); }, 1200); }
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
  new MutationObserver(eager).observe(document.documentElement, { childList: true, subtree: true });
})();

/* PROOJON / الجمال الرائد — حركة وتصميم (نسخة تجريبية) */
(function () {
  if (window.__pbCustom) return; window.__pbCustom = 1;
  function isHomeNow() { return /^\/(ar|en)?\/?$/.test(location.pathname); }
  var isHome = isHomeNow();
  var WA = 'https://wa.me/966545259481';

  function wait(test, cb, ms) {
    var t0 = Date.now();
    (function loop() { var r = test(); if (r) return cb(r); if (Date.now() - t0 < (ms || 90000)) setTimeout(loop, 250); })();
  }
  function big(src, w) { return (src || '').replace(/width=\d+/, 'width=' + (w || 1600)); }
  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function vis(n) { if (document.hidden || !n) return false; var r = n.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }
  function topBlock(node, root) { while (node && node.parentElement && node.parentElement !== root) node = node.parentElement; return node; }

  /* زجاج سائل للشريط السفلي والهيدر */
  function glass() {
    ['.mobile-bottom-bar'].forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (root) {
        [root].concat([].slice.call(root.querySelectorAll('*'))).forEach(function (e) {
          var s = getComputedStyle(e);
          if (s.backgroundColor !== 'rgba(0, 0, 0, 0)' && e.getBoundingClientRect().width > 200) e.classList.add('pb-glass');
        });
      });
    });
  }


  /* ظهور تدريجي */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('pb-in'); io.unobserve(e.target); } });
  }, { threshold: .1 }) : null;
  function reveal(node) { if (!node || node.classList.contains('pb-reveal')) return; node.classList.add('pb-reveal'); if (io) io.observe(node); else node.classList.add('pb-in'); }

  /* التمرير: الشريط العلوي وخطوات القسم الثابت */
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var p = document.getElementById('pb-pin');
      if (p) {
        var r = p.getBoundingClientRect(), prog = Math.max(0, Math.min(1, -r.top / (r.height - innerHeight)));
        var n = Math.min(2, Math.floor(prog * 3));
        p.querySelectorAll('.step').forEach(function (s, i) { s.classList.toggle('on', i === n); });
      }
    });
  }, { passive: true });

  wait(function () { return document.querySelector('.mobile-bottom-bar, .site-header'); }, glass);

  /* فوتر مميز (كل الصفحات) */
    /* فوتر مميز */
  wait(function () { return document.querySelector('footer img'); }, function () {
      var footer = document.querySelector('footer.store-footer, footer');
      if (!footer || document.getElementById('pb-foot')) return;
      var srcOf = function (alt) { var i = [].slice.call(footer.querySelectorAll('img')).find(function (x) { return x.alt === alt; }); return i ? (i.currentSrc || i.src) : ''; };
      var logo = srcOf('PIONEERING BEAUTY');
      var PAYI = {
        mada: ['https://upload.wikimedia.org/wikipedia/commons/f/fb/Mada_Logo.svg'],
        credit_card: ['https://cdn.simpleicons.org/visa', 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg'],
        apple_pay: ['https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_Pay_logo.svg'],
        samsung_pay: ['https://cdn.simpleicons.org/samsungpay']
      };
      var GEN = {
        bank: ['تحويل بنكي', '<svg viewBox="0 0 24 24" fill="none" stroke="#02747C" stroke-width="1.8" stroke-linejoin="round"><path d="M3 9l9-5 9 5H3z"/><path d="M5 9v8M10 9v8M14 9v8M19 9v8M3 20h18"/></svg>'],
        customer_wallet: ['المحفظة', '<svg viewBox="0 0 24 24" fill="none" stroke="#02747C" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M16 12.5h3M3 9h15a3 3 0 0 0-3-3"/></svg>'],
        cod: ['الدفع عند الاستلام', '<svg viewBox="0 0 24 24" fill="none" stroke="#02747C" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="7" width="18" height="11" rx="2"/><circle cx="12" cy="12.5" r="2.5"/><path d="M6 10v5M18 10v5"/></svg>']
      };
      var pays = [].slice.call(footer.querySelectorAll('img')).filter(function (i) { return /images\/payment\//.test(i.currentSrc || i.src); }).map(function (i) {
        var k = (i.alt || '').toLowerCase(), raw = (i.currentSrc || i.src).replace(/cdn-cgi\/image\/[^/]+\//, '');
        if (k === 'tamara_installment') k = 'tamara';
        if (PAYI[k]) return '<span class="pay">' + PAYI[k].map(function (u) { return '<img alt="' + i.alt + '" src="' + u + '">'; }).join('') + '</span>';
        if (GEN[k]) return '<span class="pay gen">' + GEN[k][1] + '<small>' + GEN[k][0] + '</small></span>';
        return '<span class="pay"><img alt="' + i.alt + '" src="' + raw + '"></span>';
      }).join('');
      var IG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>';
      var TT = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.3 2.1 1.6 3.6 3.9 3.8v3a7 7 0 0 1-3.9-1.2v6.3a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v3.1a2.6 2.6 0 1 0 1.8 2.5V3h2.9z"/></svg>';
      var WAI = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.4-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3z"/></svg>';
      var PH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>';
      var f = el('<section id="pb-foot"><div class="in">' +
        '<div class="col brand">' + (logo ? '<img class="logo" alt="الجمال الرائد" src="' + logo + '">' : '') +
          '<p>متخصصين في منتجات مستحضرات التجميل البرازيلية للعناية بالشعر وبمكونات طبيعية وذات جودة عالية ومستدامة.</p>' +
          '<div class="soc"><a href="https://www.instagram.com/pioneering.beauty" aria-label="انستجرام">' + IG + '</a><a href="https://www.tiktok.com/@pioneering.beauty" aria-label="تيك توك">' + TT + '</a><a href="' + WA + '" aria-label="واتساب">' + WAI + '</a></div></div>' +
        '<div class="col"><h4>روابط مهمة</h4>' +
          '<a class="lk" href="/ar/%D8%B3%D9%8A%D8%A7%D8%B3%D8%A9-%D8%A7%D9%84%D8%A5%D8%B3%D8%AA%D8%A8%D8%AF%D8%A7%D9%84-%D9%88%D8%A7%D9%84%D8%A5%D8%B3%D8%AA%D8%B1%D8%AC%D8%A7%D8%B9/page-1782276315">سياسة الاستبدال والاسترجاع</a>' +
          '<a class="lk" href="/ar/%D8%B3%D9%8A%D8%A7%D8%B3%D8%A9-%D8%A7%D9%84%D8%A5%D8%B3%D8%AA%D8%AE%D8%AF%D8%A7%D9%85-%D9%88%D8%A7%D9%84%D8%AE%D8%B5%D9%88%D8%B5%D9%8A%D8%A9/page-1032907815">سياسة الاستخدام والخصوصية</a>' +
          '<a class="lk" href="/ar/proojon-detox-vita-shine-set/page-771861777">الحل النهائي للحكة وقشرة الشعر</a></div>' +
        '<div class="col"><h4>تواصلي معنا</h4>' +
          '<a class="ct" href="' + WA + '"><i>' + WAI + '</i><span>واتساب<b dir="ltr">+966 54 525 9481</b></span></a>' +
          '<a class="ct" href="tel:+966545259481"><i>' + PH + '</i><span>اتصال<b dir="ltr">+966 54 525 9481</b></span></a></div>' +
        '<div class="col trust"><h4>موثوق</h4>' +
          '<a class="tr" href="https://eauthenticate.saudibusiness.gov.sa/certificate-details/0000154324"><img alt="منصة الأعمال" src="https://cdn.salla.network/images/sbc.png"><span>موثوق لدى منصة الأعمال</span></a>' +
          '<div class="tr"><span>الرقم الضريبي<b>312471489400003</b></span></div><div class="tr"><span>السجل التجاري<b>4030573785</b></span></div></div>' +
        '</div>' + (pays ? '<div class="pays">' + pays + '</div>' : '') +
        '<div class="mark" aria-hidden="true"><svg viewBox="-30 -730 5375 760" preserveAspectRatio="xMidYMid meet" shape-rendering="geometricPrecision"><defs><linearGradient id="pbShG" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#9FD3D6" stop-opacity="0"/><stop offset=".5" stop-color="#9FD3D6" stop-opacity=".3"/><stop offset="1" stop-color="#9FD3D6" stop-opacity="0"/><animateTransform attributeName="gradientTransform" type="translate" values="-1 0;1 0;1 0" keyTimes="0;.6;1" dur="6s" repeatCount="indefinite"/></linearGradient></defs><path d="M70 0V-700H390Q485 -700 555.0 -668.5Q625 -637 663.0 -579.0Q701 -521 701 -441Q701 -362 663.0 -304.0Q625 -246 555.0 -214.5Q485 -183 390 -183H268V0ZM268 -339H378Q440 -339 470.5 -366.0Q501 -393 501 -441Q501 -490 470.5 -517.0Q440 -544 378 -544H268Z M807 0V-700H1120Q1274 -700 1356.0 -630.5Q1438 -561 1438 -441Q1438 -364 1402.0 -307.5Q1366 -251 1300 -220L1452 0H1240L1113 -186H1005V0ZM1005 -339H1115Q1177 -339 1207.5 -366.0Q1238 -393 1238 -441Q1238 -490 1207.5 -517.0Q1177 -544 1115 -544H1005Z M1900 14Q1816 14 1745.0 -13.0Q1674 -40 1621.5 -89.0Q1569 -138 1540.0 -204.5Q1511 -271 1511 -350Q1511 -429 1540.0 -495.5Q1569 -562 1621.5 -611.0Q1674 -660 1745.0 -687.0Q1816 -714 1900 -714Q1984 -714 2055.0 -687.0Q2126 -660 2178.5 -611.0Q2231 -562 2260.0 -495.5Q2289 -429 2289 -350Q2289 -271 2260.0 -204.5Q2231 -138 2178.5 -89.0Q2126 -40 2055.0 -13.0Q1984 14 1900 14ZM1900 -150Q1953 -150 1996.0 -174.5Q2039 -199 2064.0 -244.0Q2089 -289 2089 -350Q2089 -411 2064.0 -456.0Q2039 -501 1996.0 -525.5Q1953 -550 1900 -550Q1847 -550 1804.0 -525.5Q1761 -501 1736.0 -456.0Q1711 -411 1711 -350Q1711 -289 1736.0 -244.0Q1761 -199 1804.0 -174.5Q1847 -150 1900 -150Z M2743 6Q2663 6 2596.0 -20.5Q2529 -47 2479.5 -95.0Q2430 -143 2402.5 -208.0Q2375 -273 2375 -350Q2375 -427 2402.5 -492.0Q2430 -557 2479.5 -605.0Q2529 -653 2596.0 -679.5Q2663 -706 2743 -706Q2822 -706 2889.0 -679.5Q2956 -653 3005.5 -605.0Q3055 -557 3082.5 -492.0Q3110 -427 3110 -350Q3110 -273 3082.5 -208.0Q3055 -143 3005.5 -95.0Q2956 -47 2889.0 -20.5Q2822 6 2743 6ZM2743 -60Q2827 -60 2893.5 -97.5Q2960 -135 2998.0 -201.0Q3036 -267 3036 -350Q3036 -433 2998.0 -499.0Q2960 -565 2893.5 -602.5Q2827 -640 2743 -640Q2658 -640 2591.5 -602.5Q2525 -565 2486.5 -499.0Q2448 -433 2448 -350Q2448 -267 2486.5 -201.0Q2525 -135 2591.5 -97.5Q2658 -60 2743 -60Z M3351 6Q3292 6 3240.5 -20.0Q3189 -46 3158 -94L3201 -144Q3260 -58 3352 -58Q3482 -58 3482 -212V-636H3226V-700H3555V-215Q3555 6 3351 6Z M4083 6Q4003 6 3936.0 -20.5Q3869 -47 3819.5 -95.0Q3770 -143 3742.5 -208.0Q3715 -273 3715 -350Q3715 -427 3742.5 -492.0Q3770 -557 3819.5 -605.0Q3869 -653 3936.0 -679.5Q4003 -706 4083 -706Q4162 -706 4229.0 -679.5Q4296 -653 4345.5 -605.0Q4395 -557 4422.5 -492.0Q4450 -427 4450 -350Q4450 -273 4422.5 -208.0Q4395 -143 4345.5 -95.0Q4296 -47 4229.0 -20.5Q4162 6 4083 6ZM4083 -60Q4167 -60 4233.5 -97.5Q4300 -135 4338.0 -201.0Q4376 -267 4376 -350Q4376 -433 4338.0 -499.0Q4300 -565 4233.5 -602.5Q4167 -640 4083 -640Q3998 -640 3931.5 -602.5Q3865 -565 3826.5 -499.0Q3788 -433 3788 -350Q3788 -267 3826.5 -201.0Q3865 -135 3931.5 -97.5Q3998 -60 4083 -60Z M4616 0V-700H4677L5128 -132V-700H5201V0H5140L4690 -568V0Z" fill="rgba(159,211,214,.06)" stroke="#9FD3D6" stroke-opacity=".5" stroke-width="1.3" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg></div>' +
        '<div class="copy">جميع الحقوق محفوظة · الجمال الرائد PIONEERING BEAUTY © ' + new Date().getFullYear() + '</div></section>');
      footer.parentElement.insertBefore(f, footer);
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { f.classList.toggle('pb-vis', es[0].isIntersecting); }).observe(f); else f.classList.add('pb-vis');
      footer.style.display = 'none';
      if (io) { var io4 = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { f.classList.add('in-view'); io4.disconnect(); } }, { threshold: .15 }); io4.observe(f); } else f.classList.add('in-view');
    });

  /* الشريط السفلي بطريقة Apple (iOS 26 Liquid Glass):
     - أول ما الصباع يلمس: الاختيار "بيتشال" ويتحول لفقاعة زجاج شفافة أكبر شوية فوق الزرار، ونور خفيف بيطلع من مكان الصباع
     - لو سحبتي الصباع على الشريط: الفقاعة بتمشي ورا الصباع بمرونة زي الچيل وبتمطّ مع السرعة
     - لما تشيلي الصباع: الفقاعة بتتزحلق بزنبرك للزرار اللي سبتي عليه، وبتتجسّد فيه وترجع تركواز */
  wait(function () { return document.querySelector('.mobile-bottom-bar__inner'); }, function (inner) {
    if (inner.classList.contains('pb-dropbar')) return;
    inner.classList.add('pb-dropbar');
    var lens = document.createElement('span'); lens.className = 'pb-lens'; inner.appendChild(lens);
    function items() { return [].slice.call(inner.querySelectorAll('.mobile-bottom-bar__item')); }
    function active() { return inner.querySelector('.mobile-bottom-bar__item.is-active'); }
    function itemAt(x) { var best = null, bd = 1e9; items().forEach(function (it) { var r = it.getBoundingClientRect(), c = r.left + r.width / 2, d = Math.abs(c - x); if (d < bd) { bd = d; best = it; } }); return best; }
    var X = 0, V = 0, TX = 0, W = 64, H = 44, Y = 0, raf = 0, down = false, pressed = null, pid = null, startX = 0, moved = false, settleT = null, holdT = null, lifted = false;
    function geom(it) { var ir = inner.getBoundingClientRect(), ic = it.querySelector('.mobile-bottom-bar__icon') || it, r = ic.getBoundingClientRect(), b = it.getBoundingClientRect(); return { cx: r.left + r.width / 2 - ir.left, cy: b.top + b.height / 2 - ir.top, w: 64, h: b.height + 12 }; }
    function draw() { var st = Math.min(.28, Math.abs(V) * .012); lens.style.transform = 'translate3d(' + (X - W / 2) + 'px,' + (Y - H / 2) + 'px,0) scale(' + (1 + st) + ',' + (1 - st * .55) + ')'; }
    function loop() {
      raf = 0; var k = down ? .32 : .2, d = down ? .62 : .72;
      V = (V + (TX - X) * k) * d; X += V; draw();
      if (Math.abs(V) > .05 || Math.abs(TX - X) > .3) raf = requestAnimationFrame(loop); else { X = TX; V = 0; draw(); if (!down && lifted) land(); }
    }
    function kick() { if (!raf) raf = requestAnimationFrame(loop); }
    function lift(it, cx) {
      clearTimeout(settleT);
      var g = geom(it); W = g.w; H = g.h; Y = g.cy;
      lens.style.width = W + 'px'; lens.style.height = H + 'px';
      if (!inner.classList.contains('pb-lifted')) { var a = active(), ga = a ? geom(a) : g; X = ga.cx; V = 0; }
      TX = cx; lifted = true; inner.classList.add('pb-lifted'); lens.classList.remove('out'); lens.classList.add('on'); kick();
    }
    function land() {
      settleT = setTimeout(function () { lifted = false; lens.classList.add('out'); lens.classList.remove('on'); inner.classList.remove('pb-lifted'); }, 60);
    }
    inner.style.touchAction = 'pan-y';
    inner.addEventListener('pointerdown', function (e) {
      var it = e.target.closest('.mobile-bottom-bar__item'); if (!it) return;
      down = true; pressed = it; pid = e.pointerId; startX = e.clientX; moved = false;
      /* زي Apple: الضغطة العادية بتنقل الاختيار بس؛ الفقاعة بتطلع لو ضغطتي مطوّل أو زحلقتي صباعك */
      clearTimeout(holdT); holdT = setTimeout(function () { if (down && !lifted) lift(pressed, geom(pressed).cx); }, 220);
      /* نور بيطلع من تحت الصباع */
      var r = it.getBoundingClientRect(), s = document.createElement('span'), dd = Math.max(r.width, r.height) * 1.8;
      s.className = 'pb-ripple'; s.style.width = s.style.height = dd + 'px';
      s.style.left = (e.clientX - r.left - dd / 2) + 'px'; s.style.top = (e.clientY - r.top - dd / 2) + 'px';
      it.appendChild(s); setTimeout(function () { s.remove(); }, 650);
    }, { passive: true });
    addEventListener('pointermove', function (e) {
      if (!down || e.pointerId !== pid) return;
      if (Math.abs(e.clientX - startX) > 8) moved = true;
      if (!moved) return;
      if (!lifted) { clearTimeout(holdT); lift(pressed, geom(pressed).cx); }
      var ir = inner.getBoundingClientRect(), x = Math.max(ir.left + W / 2 - 6, Math.min(ir.right - W / 2 + 6, e.clientX));
      TX = x - ir.left; kick();
    }, { passive: true });
    function release(e, cancel) {
      if (!down || (e && e.pointerId !== pid)) return; down = false; clearTimeout(holdT);
      if (!lifted) return;
      var target = moved && e && !cancel ? itemAt(e.clientX) : pressed;
      if (target) { var g = geom(target); TX = g.cx; Y = g.cy; kick(); }
      if (moved && target && target !== pressed && !cancel) { setTimeout(function () { target.click(); }, 0); }
      if (cancel) { var a = active(); if (a) { TX = geom(a).cx; kick(); } }
    }
    addEventListener('pointerup', function (e) { release(e, false); }, { passive: true });
    addEventListener('pointercancel', function (e) { release(e, true); }, { passive: true });
    /* لو فيه قايمة أو بحث أو حسابي مفتوح، والضغط على زرار تاني، نقفله الأول */
    inner.addEventListener('click', function (e) {
      var it = e.target.closest('.mobile-bottom-bar__item'); if (!it) return;
      var id = it.getAttribute('data-testid') || '';
      var nav = document.querySelector('.site-nav-drawer-root.is-open'), sheet = document.querySelector('.bottom-sheet-root.is-open');
      var srch = document.querySelector('salla-modal.s-search-modal:not(.s-hidden) .s-modal-body');
      if (nav && !/categories/.test(id)) { var c = document.querySelector('.site-nav-drawer button[aria-label="إغلاق"]'); if (c) c.click(); }
      if (sheet && !/account/.test(id)) { var ac = document.querySelector('.bottom-sheet .bottom-sheet__close'); if (ac) ac.click(); }
      if (srch && !/search/.test(id)) { var ov = document.querySelector('salla-modal.s-search-modal .s-modal-overlay'); if (ov) ov.click(); }
      if (/home/.test(id) && /^\/(ar|en)?\/?$/.test(location.pathname)) { if (window.__pbLenis) window.__pbLenis.scrollTo(0, { duration: 1.1 }); else scrollTo({ top: 0, behavior: 'smooth' }); }
    }, true);
  });

  /* سكرول ناعم جدًا على الكمبيوتر (الموبايل سكروله ناعم أصلًا من النظام) */
  (function () {
    if (!matchMedia('(pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/lenis@1.3.30/dist/lenis.min.js';
    s.onload = function () {
      if (!window.Lenis || window.__pbLenis) return;
      var lenis = new Lenis({
        lerp: .085, wheelMultiplier: .95, smoothWheel: true, autoRaf: true, anchors: true, allowNestedScroll: true,
        prevent: function (n) { return !!(n.closest && n.closest('[role="dialog"],dialog,[aria-modal="true"],.s-modal,.s-drawer,salla-modal,.drawer,.modal,[data-lenis-prevent]')); }
      });
      window.__pbLenis = lenis;
      /* لو اتفتحت نافذة أو قائمة جانبية تقفل سكرول الصفحة، نوقف الناعم ونرجّعه بعدها */
      function chk() {
        var b = getComputedStyle(document.body).overflowY, h = document.documentElement.style.overflow || document.body.style.overflow;
        if (b === 'hidden' || /hidden/.test(h)) lenis.stop(); else lenis.start();
      }
      var mo = new MutationObserver(chk);
      mo.observe(document.body, { attributes: true, attributeFilter: ['style', 'class'] });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
    };
    document.head.appendChild(s);
  })();


  /* الهيدر (موبايل وكمبيوتر): أول 90 بكسل بيفضل في مكانه وبيتحرك مع الصفحة عادي،
     وبعدها بينزل من فوق ككبسولة ثابتة بحركة transform بس (من غير ما الصفحة تتنطّ أو عرضه يتحرك) */
  wait(function () { return document.querySelector('.site-header__bar'); }, function (bar) {
    var outer = bar.parentElement, TH = 90, tick = false;
    function lock() { if (outer && !bar.classList.contains('is-scrolled') && outer.offsetHeight && !outer.style.minHeight) outer.style.minHeight = outer.offsetHeight + 'px'; }
    function enforce() {
      var top = scrollY < TH, has = bar.classList.contains('is-scrolled');
      if (top && has) bar.classList.remove('is-scrolled');
      else if (!top && !has) {
        bar.classList.remove('pb-hdr-in'); bar.style.transform = 'translate3d(0,-120%,0)'; bar.style.opacity = '0';
        bar.classList.add('is-scrolled'); void bar.offsetWidth;
        bar.classList.add('pb-hdr-in'); bar.style.transform = ''; bar.style.opacity = '';
        setTimeout(function () { bar.classList.remove('pb-hdr-in'); }, 550);
      }
    }
    lock();
    new MutationObserver(function () { enforce(); }).observe(bar, { attributes: true, attributeFilter: ['class'] });
    addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; lock(); enforce(); }); } }, { passive: true });
    enforce();
  });
  /* الصفحة الرئيسية: الكود بيشتغل حتى لو الزائر دخلها من صفحة تانية من غير ريفرش */
  /* إخفاء البانرات الأصلية (الرئيسي والصالونات) في كل المقاسات لأنها صارت داخل البانر المتحرك */
  (function () { var st = document.createElement('style'); st.textContent = 'main .s-block--photos-slider{display:none!important}main .s-block--fixed-banner:has(img[src*="17095491"]),main .s-block--fixed-banner:has([style*="17095491"]),main .s-block--fixed-banner:has(source[srcset*="17095491"]){display:none!important}'; document.head.appendChild(st); })();

  var CDN = 'https://cdn.files.salla.network/homepage/760854332/';
  var IMG = {
    hero: CDN + '5310d02c-e75c-4af8-aab6-69d7c1e62212-standard.webp',
    home: 'https://cdn.jsdelivr.net/gh/pioneeringbeautyofficial-bot/pb-tmp-videos@32f3ae9/site/home_banner.jpg',
    salon: CDN + '17095491-b68e-476f-89ab-94a4cfdf9436-standard.webp'
  };
  var P = {
    vita: { href: '/ar/proojon-vita-shine/p296473323', title: 'بخاخ فيتا شاين لتنشيط فروة الرأس', img: 'https://cdn.salla.sa/BrwEml/a2d8afd3-5785-4784-ab68-028f8ebfa86d-805.6640625x1000-PqSICyKKO4SSWh2tgj5EwSWmMPLnlkW4IVilmNW0.jpg' },
    detox: { href: '/ar/proojon-hairdetox-set/p671211716', title: 'مجموعة هارد ديتوكس شامبو وماسك', img: 'https://cdn.salla.sa/BrwEml/8881a8ec-15c9-46cf-b665-51f96727196c-805.6640625x1000-bEEmPyCtd047Ygd7C6QYMheMXrn5uNblnpq3ucFI.jpg' },
    argan: { href: '/ar/proojon-argan-capilar-serum/p1977188905', title: 'سيروم الأرغان كابيلار', img: 'https://cdn.salla.sa/BrwEml/b43e1482-c46d-48a0-b440-a88962887b42-805.6640625x1000-62kG4o5dznGiCc9fFBrSn3gFBZWokz2bkHGNX2vg.jpg' },
    thermal: { href: '/ar/proojon-thermal-matiz-progress/p157593386', title: 'بروتين ثرمال', img: 'https://cdn.salla.sa/BrwEml/7d5c0e17-e0ba-4507-8e03-73b34ac7959b-805.6640625x1000-z5lvOejCpX0ZDU5AUDhvDZlkjwFxvpPo6tnILBXB.jpg' },
    botox: { href: '/ar/proojon-b-tox-6/p535162571', title: 'بوتكس 6', img: 'https://cdn.salla.sa/BrwEml/20a8a075-5aca-4d96-8d9f-bca7c62e3c83-805.6640625x1000-h5IyoNiU2i4l4CqridBQrzce9KK0NIx0S2xu49xr.jpg' }
  };
  P.healthy = { href: '/ar/proojon-healthy-hair/p280527145', title: 'أمبولات هيلثي هير', img: 'https://cdn.salla.sa/BrwEml/e3fe94c8-9c55-4066-ae20-0b498137b75e-402.83203125x500-7RnEdIvhfpf2xICeZVhHwhg1x3fbKxDvSe8Uzpwg.jpg' };
  P.revita = { href: '/ar/proojon-revita-complex/p493505165', title: 'ريفيتا كومبلكس', img: 'https://cdn.salla.sa/BrwEml/71fdd279-ae35-4dd5-a61c-32464a2e1979-460.0079586152x500-BXBG5X18EiDP9D2vpnhsozIUAMm4jMHquG3GXTC5.jpg' };
  P.anabolic = { href: '/ar/proojon-magic-anabolic-blue-mask/p538423999', title: 'ماجيك أنابوليك الأزرق', img: 'https://cdn.salla.sa/BrwEml/e311dd26-4832-47a2-9744-29195debf8a3-402.77777777778x500-rQRjyyiyCIP3y0pc1NJ4D3mRa1M3LAhUg7CiIqHx.png' };
  P.stem = { href: '/ar/proojon-green-apple-stem-cells/p658096330', title: 'أمبولات جرين آبل بالخلايا الجذعية', img: 'https://cdn.salla.sa/BrwEml/5a155e41-37f3-42ae-b065-e9f498c0417a-402.83203125x500-jUsnduDBJWNsFRVDDrzvvYbMmoFUXGk4Gk6jHfOQ.jpg' };
  P.detoxvita = { href: '/ar/proojon-detox-vita-shine-set/p1479943868', title: 'مجموعة ديتوكس الفروة وبخاخ فيتا شاين', img: 'https://cdn.salla.sa/BrwEml/16039c5a-0161-4812-8ae3-3cc4166ada1d-805x1000-eRlUsrx0VWgL46rN6nO2evBHKhEDMb5f0Q2YSenJ.jpg' };
  P.gold = { href: '/ar/-/p1976805872', title: 'ماسك باور جولد', img: 'https://cdn.salla.sa/BrwEml/e84189e7-b10d-44b7-ae16-2e1f410f24fa-402.77777777778x500-XNI6wemI5pVo9753TDpSGMrrDnFIbLlhLwwf5e28.png' };
  function find(k) { return P[k]; }
  /* ضعي هنا روابط صورتي قبل وبعد الحقيقيتين (بموافقة العميلة)، وسيظهر القسم تلقائيًا */
  var BA_BEFORE = 'https://cdn.jsdelivr.net/gh/pioneeringbeautyofficial-bot/pb-tmp-videos@ac466bc/ba/before.mp4';
  var BA_AFTER = 'https://cdn.jsdelivr.net/gh/pioneeringbeautyofficial-bot/pb-tmp-videos@ac466bc/ba/after.mp4';

  var building = false;
  var bStart = 0;
  function buildHome() {
  if (!isHomeNow()) return;
  building = true; bStart = Date.now();
  wait(function () {
    if (!isHomeNow() || document.getElementById('pb-acc')) return null;
    var main = document.querySelector('main');
    var heroImg = main && (main.querySelector('.s-block--photos-slider') || [].slice.call(main.querySelectorAll('img')).find(function (i) { return /photos-slider-0/.test(i.alt); }));
    var head = main && [].slice.call(main.querySelectorAll('h1,h2,h3,h4,div,span')).find(function (e) { return e.children.length === 0 && /هل تعاني من/.test(e.textContent); });
    return heroImg ? { main: main, heroImg: heroImg, head: head || null } : null;
  }, function (o) {
    if (document.getElementById('pb-acc')) { building = false; return; }
    var main = o.main;
    var heroBlock = topBlock(o.heroImg, main);
    var container = heroBlock.parentElement;

    /* 1) البانر الرئيسي: 3 بانرات جنب بعض، واحد يتفرد والباقي يقفلوا بالدور */
    var MB = 'https://cdn.jsdelivr.net/gh/pioneeringbeautyofficial-bot/pb-tmp-videos@27d40f1/site/';
    var HS = [[IMG.hero, '#pb-chips', '80% 50%', MB + 'hero_m2.jpg'], [IMG.home, '/ar/-/c1673626576', '50% 45%', ''], [IMG.salon, WA, '80% 50%', MB + 'salon_m.jpg']];
    var hero = el('<section id="pb-acc">' + HS.map(function (s, i) { return '<a class="sl' + (i ? '' : ' on') + '" href="' + s[1] + '"><picture>' + (s[3] ? '<source media="(max-width:768px)" srcset="' + s[3] + '">' : '') + '<img alt="" src="' + s[0] + '" style="object-position:' + s[2] + '"></picture><span class="bar"></span></a>'; }).join('') + '</section>');
    container.insertBefore(hero, heroBlock); heroBlock.style.display = 'none';
    /* سلايد المقر: خريطة مرسومة بشوارع المنطقة الحقيقية + كارت العنوان */
    var GMAP = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('مؤسسة الجمال الرائد') + '&query_place_id=ChIJ1bwRQm_PwxURlpqW1OjncCM';
    var WAICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';
    var PINICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>';
    var ms = el('<div class="sl sl-map" role="group" aria-label="موقع مقرّنا في جدة"><div class="mwrap"></div>' +
      '<div class="mcard"><span class="mk">زورينا في المقر</span><h3>مقرّنا في جدة</h3>' +
      '<p class="ma">مركز السلام للأعمال<span class="fl"> · الدور الأول يسار الأسانسير</span></p><p class="mb">حي البغدادية الغربية · جدة</p>' +
      '<p class="mp">استلمي طلبك من المقر</p>' +
      '<div class="mbtn"><a class="go" href="' + GMAP + '" target="_blank" rel="noopener">' + PINICON + '<span class="l">الاتجاهات والمواعيد</span><span class="sh">الموقع</span></a>' +
      '<a class="wa" href="' + WA + '" target="_blank" rel="noopener" aria-label="واتساب">' + WAICON + '<span>واتساب</span></a></div></div>' +
      '<span class="bar"></span></div>');
    hero.appendChild(ms);
    fetch('https://cdn.jsdelivr.net/gh/pioneeringbeautyofficial-bot/pb-tmp-videos@58241df/site/map.svg').then(function (r) { return r.text(); }).then(function (t) { if (/^<svg/.test(t.trim())) ms.querySelector('.mwrap').innerHTML = t; }).catch(function () {});
    (function () {
      var sl = [].slice.call(hero.querySelectorAll('.sl')), cur = 0, timer;
      function size() { var n = sl.length, w = hero.clientWidth - 24 - 10 * (n - 1); hero.style.setProperty('--ow', (w * 0.75) + 'px'); hero.style.setProperty('--g', 3 * (n - 1)); }
      size(); window.addEventListener('resize', size);
      function go(n) { if (n === cur) return; sl[cur].classList.remove('on'); sl[n].classList.add('on'); cur = n; }
      function start() { clearInterval(timer); timer = setInterval(function () { if (!vis(hero)) return; go((cur + 1) % sl.length); }, 4000); }
      sl.forEach(function (s, i) {
        s.addEventListener('mouseenter', function () { clearInterval(timer); go(i); });
        s.addEventListener('click', function (e) {
          if (i !== cur) { e.preventDefault(); go(i); start(); return; }
          if (s === ms && !(e.target.closest && e.target.closest('a'))) { e.preventDefault(); window.open(GMAP, '_blank', 'noopener'); return; }
          if (i === 0) { var c = document.getElementById('pb-chips'); if (c) { e.preventDefault(); if (window.__pbLenis) window.__pbLenis.scrollTo(c, { offset: -80, duration: 1.4 }); else c.scrollIntoView({ behavior: 'smooth' }); } }
        });
      });
      hero.addEventListener('mouseleave', start); start();
      /* سوايب: يمين = البانر اللي بعده، شمال = اللي قبله (الاتجاه العربي) */
      var sx = 0, sy = 0, swiped = false, tracking = false;
      hero.addEventListener('touchstart', function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; tracking = true; swiped = false; }, { passive: true });
      hero.addEventListener('touchmove', function (e) {
        if (!tracking) return; var t = e.touches[0], dx = t.clientX - sx, dy = t.clientY - sy;
        if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.2 && e.cancelable) e.preventDefault();
      }, { passive: false });
      hero.addEventListener('touchend', function (e) {
        if (!tracking) return; tracking = false;
        var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
        if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
        swiped = true; setTimeout(function () { swiped = false; }, 400);
        go(dx > 0 ? (cur + 1) % sl.length : (cur - 1 + sl.length) % sl.length); start();
      }, { passive: true });
      hero.addEventListener('click', function (e) { if (swiped) { e.preventDefault(); e.stopPropagation(); } }, true);
      hero.style.touchAction = 'pan-y';
    })();

    /* 4) شعرك يعاني من وش؟ */
    var head = o.head;
    var IC = 'https://cdn.files.salla.network/homepage/760854332/';
    var icons = {
      'تساقطالشعر': IC + '78b8bc34-5ca2-4720-b973-cc2f47e8e681-standard.webp',
      'أفريقيتالف': IC + '0ccc88d9-68a7-414e-8976-b3b730f4b533-standard.webp',
      'قشرةوترسبات': IC + '6fc8d504-d342-4df4-bbe2-cc228910189f-standard.webp',
      'جفافوهيشان': IC + 'cd615cb1-5aa6-42f1-b6c5-c6f6c26c0d4f-standard.webp',
      'مصبوغ': IC + '5a179497-50a8-4efb-9c56-bf791f7506b8-standard.webp'
    };
    if (head) {
      var probBlock = topBlock(head, container);
      probBlock.querySelectorAll('a').forEach(function (a) {
        var k = a.textContent.trim().replace(/^شعر\s*/, '').replace(/\s/g, '');
        var im = a.querySelector('img'); if (im) icons[k] = big(im.currentSrc || im.src, 160);
      });
      probBlock.style.display = 'none';
    }
    var D = {
      vita: 'بخاخ للفروة بالمنثول والشاي الأخضر والفيتامينات، يساعد على تقليل الدهون والشعر الساقط.',
      healthy: 'أمبولات بإكليل الجبل والبانثينول وحمض الهيالورونيك، تنشّط الفروة وتقوّي البصيلات وتحفّز نمو الشعر.',
      detoxvita: 'شامبو وماسك هارد ديتوكس مع بخاخ فيتا شاين: ينظّفون الفروة من القشرة والدهون والترسبات، والبخاخ ينشّط الفروة ويقلل تساقط الشعر.',
      detox: 'شامبو وماسك بالنعناع والشاي الأخضر يزيلان القشرة والدهون وبقايا الحنة والصبغة.',
      revita: 'بلسم بخاخ يُترك على الشعر، يفك التشابك فورًا ويقلل الهيشان ويحمي من حرارة السشوار.',
      anabolic: 'ماسك بزيت التين الشوكي والبروتين، يرطّب بعمق ويرمّم الشعر بعد الصبغة وسحب اللون.',
      stem: 'أمبولات بخلايا التفاح الأخضر الجذعية، تغذّي البصيلات وتمنح الشعر نعومة ولمعان.',
      botox: 'بوتكس يفرد مع كثافة وحجم للشعر التالف والمجعّد.'
    };
    var NAME = { vita: 'فيتا شاين', healthy: 'هيلثي هير', anabolic: 'أنابوليك', stem: 'خلايا جذعية' };
    var T = [
      ['تساقط الشعر', ['healthy']],
      ['قشرة وترسبات', ['detoxvita']],
      ['جفاف وهيشان', ['revita']],
      ['شعر مصبوغ', ['anabolic']],
      ['أفريقي تالف', ['botox']]
    ].map(function (t) { return [t[0], t[1].filter(function (k) { return P[k]; })]; }).filter(function (t) { return t[1].length; });
    function iconFor(label) {
      var k = label.replace(/^شعر\s*/, '').replace(/\s/g, '');
      if (icons[k]) return icons[k];
      var m = Object.keys(icons).find(function (x) { return x.indexOf(k.slice(0, 4)) > -1; });
      return m ? icons[m] : '';
    }
    var chips = el('<section id="pb-chips"><h2>شعرك يعاني من وش؟</h2><div class="sub">اختاري مشكلتك ويظهر لك الحل</div><div class="row"></div>' +
      '<div class="panel"><div class="im"><img alt=""></div><div class="tx"><div class="pp"></div><h3></h3><p></p><ol class="steps"></ol><a class="pb-btn" href="#">شوفي المنتج</a></div></div></section>');
    var row = chips.querySelector('.row'), panel = chips.querySelector('.panel');
    T.forEach(function (t, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'chip' + (i ? '' : ' on');
      var ic = iconFor(t[0]); if (ic) { var im = document.createElement('img'); im.src = ic; im.alt = ''; b.appendChild(im); }
      b.appendChild(document.createTextNode(t[0]));
      b.onclick = function () { row.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); show(i); };
      row.appendChild(b);
    });
    var STEPS = {
      vita: [['رشّي على الفروة', 'بعد غسل الشعر'], ['دلّكي بلطف', 'لتوزيع المنتج على الفروة'], ['اتركيه من غير شطف', 'وجفّفي الشعر بشكل طبيعي']],
      healthy: [['ضعي كمية صغيرة', 'على الفروة بعد الغسل والتنشيف بالمنشفة'], ['دلّكي الفروة بلطف', 'لمدة ٢ إلى ٣ دقائق'], ['اتركيه من غير شطف', 'ويمكن استخدامه مع الديرما بن']],
      detoxvita: [['الشامبو', 'دلّكي الفروة واتركيه ١٠ دقائق ثم اشطفي'], ['الماسك', 'اتركيه ٢٠ دقيقة ثم اشطفي جيدًا'], ['بخاخ فيتا شاين', 'رشّيه على الفروة ودلّكي بلطف ولا تشطفيه']],
      detox: [['الشامبو', 'دلّكي الفروة واتركيه ١٠ دقائق ثم اشطفي'], ['الماسك', 'اتركيه ٢٠ دقيقة ثم اشطفي جيدًا']],
      revita: [['رشّيه على شعر نظيف ورطب', 'بعد الشامبو'], ['وزّعيه على الطول والأطراف', 'بالتساوي'], ['اتركيه من غير شطف', 'وصفّفي بالسشوار أو خليه ينشف طبيعي']],
      anabolic: [['وزّعي الماسك', 'على الشعر والفروة بعد الشامبو'], ['اتركيه من ٢٠ إلى ٤٠ دقيقة', 'مع تغطية الشعر'], ['اشطفيه بماء فاتر', 'ثم جففي بالسشوار']],
      stem: [['امزجي ٥ سم من المنتج', 'مع ٥٠ مل ماء بارد'], ['وزّعيه على الفروة والشعر', 'مع تدليك لطيف'], ['اتركيه ٤٠ دقيقة', 'ثم اشطفي مع إبقاء ١٠٪ تقريبًا']],
      botox: [['ضعي البوتكس', 'واتركيه من ٤٠ إلى ٦٠ دقيقة'], ['مرّري المكواة', 'من ٦ إلى ١٠ مرات']]
    };
    var ul = chips.querySelector('.steps');
    /* الخطوات تضيء مع التمرير */
    function lightStep() {
      var li = ul.querySelectorAll('li'); if (!li.length) return;
      var r = ul.getBoundingClientRect(), a = innerHeight * .85, b = innerHeight * .3;
      if (r.bottom < 0 || r.top > innerHeight) return;
      var p = Math.max(0, Math.min(.999, (a - (r.top + r.height / 2)) / (a - b)));
      var n = Math.floor(p * li.length);
      li.forEach(function (x, i) { x.classList.toggle('on', i === n); });
    }
    var stepTick = false;
    window.addEventListener('scroll', function () { if (stepTick) return; stepTick = true; requestAnimationFrame(function () { stepTick = false; lightStep(); }); }, { passive: true });
    function fillSteps(label) {
      var s = STEPS[label]; ul.innerHTML = '';
      if (!s) { ul.style.display = 'none'; return; }
      ul.style.display = '';
      ul.innerHTML = s.map(function (x) { return '<li>' + x[0] + '<small>' + x[1] + '</small></li>'; }).join('');
      lightStep();
    }
    var pp = chips.querySelector('.pp');
    function fill(k, now) { /* now: first paint fills at once, so the section doesn't grow 300px a moment later and shove the page */
      var pr = P[k]; if (!now) panel.classList.add('sw');
      pp.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b.dataset.k === k); });
      var doFill = function () {
        var pim = panel.querySelector('img'); pim.src = pr.img.replace(/\/BrwEml\/[0-9a-f-]{36}-[\d.]+x[\d.]+-/, '/BrwEml/'); pim.onerror = function () { pim.onerror = null; pim.src = pr.img; }; panel.style.setProperty('--pbg', 'url("' + pr.img + '")'); panel.querySelector('h3').textContent = pr.title;
        panel.querySelector('p').textContent = D[k] || ''; panel.querySelector('a.pb-btn').href = pr.href; panel.classList.remove('sw'); fillSteps(k);
      };
      if (now) doFill(); else setTimeout(doFill, 260);
    }
    function show(i, now) {
      var ks = T[i][1]; pp.innerHTML = '';
      pp.style.display = ks.length > 1 ? '' : 'none';
      if (ks.length > 1) ks.forEach(function (k) {
        var b = document.createElement('button'); b.type = 'button'; b.dataset.k = k; b.textContent = NAME[k] || P[k].title;
        b.onclick = function () { if (!b.classList.contains('on')) fill(k); };
        pp.appendChild(b);
      });
      fill(ks[0], now);
    }
    if (T.length) { container.insertBefore(chips, heroBlock); show(0, true); }

    /* آراء حقيقية من تقييمات المتجر تتبدّل تحت لوحة المنتج */
    var R = [['M', '«ماسك الباور جولد فاجئني صراحة بترطيبو رهيب، ترطيب عالي و ريحتو تجنن»', 'M Za · جدة'],
      ['M', '«بوتوكس برواوجون ادمااان بالنسبة لي… نتيجتو روعة للشعر و خفيف ع الشعر و يرطب»', 'M Za · جدة'],
      ['ن', '«بالنسبه لي ماستغني ع هالشامبو والبلسم جد جد تحسين شعرك افضل حتى من ناحيه النفشه»', 'نوره م · المبرز'],
      ['M', '«امبولات الخلايا الجذعية ريحتها حلللوة و ترطيب و لمعة بعد الاستشوار فرق واضح»', 'M Za · جدة']];
    var rvBox = el('<div id="pb-rv">' + R.map(function (r, i) { return '<div class="rv' + (i ? '' : ' on') + '"><i>' + r[0] + '</i><div><p>' + r[1] + '</p><small>' + r[2] + ' · من تقييمات المتجر</small></div></div>'; }).join('') +
      '<div class="dots">' + R.map(function (_, i) { return '<b class="' + (i ? '' : 'on') + '"></b>'; }).join('') + '</div></div>');
    chips.appendChild(rvBox);
    var rk = 0, rvs = rvBox.querySelectorAll('.rv'), rds = rvBox.querySelectorAll('.dots b');
    setInterval(function () { if (rvBox.matches(':hover') || !vis(rvBox)) return; rvs[rk].classList.remove('on'); rds[rk].classList.remove('on'); rk = (rk + 1) % rvs.length; rvs[rk].classList.add('on'); rds[rk].classList.add('on'); }, 5000);


    /* قبل وبعد بالسحب — يظهر فقط بعد وضع روابط صور حقيقية في BA_BEFORE و BA_AFTER */
    if (BA_BEFORE && BA_AFTER) {
      var EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="#1E3A3C" stroke-width="2"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>';
      var ba = el('<section id="pb-ba"><h2>شوفي الفرق بنفسك</h2><p class="sub">نتيجة حقيقية بعد <b>بوتكس 6</b> · اسحبي الخط يمين ويسار</p><div class="box"><div class="im bf"></div><div class="im af"></div><span class="tag t1">قبل</span><span class="tag t2">بعد</span><div class="ln"></div><div class="hd">⇆</div><button class="eye" type="button" aria-label="شوفي الصورة بعد كاملة">' + EYE + '</button></div><a class="prod" href="' + P.botox.href + '"><img alt="بوتكس 6" loading="lazy" src="' + P.botox.img + '"><span class="tx"><small>النتيجة اللي شفتيها باستخدام</small><b>بوتكس 6</b><span>تنعيم وكثافة ملحوظة للشعر التالف والمجعد</span></span><span class="go">شوفي المنتج ←</span></a></section>');
      var box = ba.querySelector('.box'), af = ba.querySelector('.af'), ln = ba.querySelector('.ln'), hd = ba.querySelector('.hd');
      var mkV = function (src) { var v = document.createElement('video'); v.src = src; v.poster = src.replace(/\.mp4$/, '.jpg'); v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.preload = 'metadata'; var full = function () { if (v.preload !== 'auto') { v.preload = 'auto'; try { v.load(); } catch (e) {} } }; v.__full = full; if (document.readyState === 'complete') setTimeout(full, 2500); else addEventListener('load', function () { setTimeout(full, 2500); }); return v; };
      var vB = mkV(BA_BEFORE), vA = mkV(BA_AFTER);
      ba.querySelector('.bf').appendChild(vB); af.appendChild(vA);
      if ('IntersectionObserver' in window) {
        var baVis = false, ready = function () { return vB.readyState >= 4 && vA.readyState >= 4; };
        var force = false, go = function () { if (!baVis) return; if (!ready() && !force) return; [vB, vA].forEach(function (v) { if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }); };
        [vB, vA].forEach(function (v) { v.addEventListener('canplaythrough', go); v.addEventListener('waiting', function () { [vB, vA].forEach(function (o) { if (o !== v) o.pause(); }); }); v.addEventListener('playing', go); });
        new IntersectionObserver(function (es) { baVis = es[0].isIntersecting; if (baVis) { go(); setTimeout(function () { force = true; go(); }, 1500); } else [vB, vA].forEach(function (v) { v.pause(); }); }, { threshold: .25 }).observe(ba);
        new IntersectionObserver(function (es) { if (es[0].isIntersecting) [vB, vA].forEach(function (v) { v.__full && v.__full(); }); }, { rootMargin: '120% 0px' }).observe(ba);
      }
      var pos = 50, drag = false, anim;
      var setP = function (v) { pos = Math.max(0, Math.min(100, v)); af.style.clipPath = 'inset(0 0 0 ' + pos + '%)'; ln.style.left = pos + '%'; hd.style.left = pos + '%'; };
      var at = function (e) { var r = box.getBoundingClientRect(); setP((e.clientX - r.left) / r.width * 100); };
      box.addEventListener('pointerdown', function (e) { if (e.target.closest('.eye')) return; drag = true; cancelAnimationFrame(anim); box.setPointerCapture(e.pointerId); at(e); });
      box.addEventListener('pointermove', function (e) { if (drag) at(e); });
      box.addEventListener('pointerup', function () { drag = false; });
      var tween = function (to) { cancelAnimationFrame(anim); var f = pos, t0 = performance.now(); (function k(n) { var x = Math.min(1, (n - t0) / 700), e = 1 - Math.pow(1 - x, 3); setP(f + (to - f) * e); if (x < 1) anim = requestAnimationFrame(k); })(t0); };
      ba.querySelector('.eye').onclick = function () { tween(pos > 5 ? 0 : 50); };
      if (io) { var io3 = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io3.disconnect(); setP(80); setTimeout(function () { tween(50); }, 200); } }, { threshold: .5 }); io3.observe(box); }
      container.insertBefore(ba, heroBlock);
    }


    /* قسم واحد يقلّب: خطوات الاستخدام + اكتشفي المنتج (بدل القسمين الأصليين) */
    var SL = [
      ['fe7db515-e67a-454c-a716-1fa30757d5da-standard.webp', 'p296473323'], ['40d83891-1c63-4281-a11f-d6a768feaf5f-standard.webp', 'p280527145'],
      ['6e6f2aff-8d8f-4982-9aa7-7d066b2d451d-standard.webp', 'p535162571'], ['7ea6357b-874f-43e4-848b-0e2f79e4c0e5-standard.webp', 'p1976805872'],
      ['f362a6d8-8cb9-40ab-99b8-295316ea1d3b-standard.webp', 'p671211716'], ['9eebc6db-8c11-4c60-a3c0-c8b84c3ad546-standard.webp', 'p229120130'],
      ['34416056-2d52-45a6-bede-a24c29442805-standard.webp', 'p1333974142'], ['52b592ad-3a10-4caa-afa1-eb0227ef9d5d-standard.webp', 'p538423999'],
      ['93560e00-a407-474e-a8a4-e6ec83d79e30-standard.webp', 'p157593386'], ['bd26af4c-7e53-4d15-8ea5-6f5e7264a9b7-standard.webp', 'p1179400354'],
      ['0eb613f2-0f70-409f-aff0-3f49f9f27a6a-standard.webp', 'p1113058325'], ['20892667-a614-462a-8fd8-2e265b1d614e-standard.webp', 'p493505165'],
      ['f8a66793-7c64-42a8-bc19-dfd4952c01d8-standard.webp', 'p1977188905']
    ];
    var rail = el('<section id="pb-rail"><div class="hd"><h2>اكتشفي منتجك وطريقة استخدامه</h2><div class="nav"><button type="button" class="nx" aria-label="التالي">‹</button><button type="button" class="pv" aria-label="السابق">›</button></div></div><div class="tr"></div></section>');
    var tr = rail.querySelector('.tr');
    SL.forEach(function (s) { var a = el('<a class="cd"><img alt="" loading="lazy"></a>'); a.href = '/ar/-/' + s[1]; a.querySelector('img').src = CDN + s[0]; tr.appendChild(a); });
    var step = function (d) { var c = tr.querySelector('.cd'); var w = c ? c.getBoundingClientRect().width + 16 : 300; tr.scrollBy({ left: d * w, behavior: 'smooth' }); };
    rail.querySelector('.nx').onclick = function () { step(-1); }; rail.querySelector('.pv').onclick = function () { step(1); };
    var auto = setInterval(function () { if (rail.matches(':hover') || !vis(rail)) return; var max = tr.scrollWidth - tr.clientWidth; if (Math.abs(tr.scrollLeft) >= max - 4) tr.scrollTo({ left: 0, behavior: 'smooth' }); else step(-1); }, 3800);
    tr.addEventListener('pointerdown', function () { clearInterval(auto); }, { once: true });
    var oldSteps = [].slice.call(container.querySelectorAll('.s-block--enhanced-square-banners, .s-block--photos-slider-with-text'));
    if (oldSteps.length) { container.insertBefore(rail, oldSteps[0]); oldSteps.forEach(function (b) { b.style.display = 'none'; }); }

    /* إخفاء بانر الصالونات الأصلي لأنه صار ضمن البانر الرئيسي */
    [].slice.call(main.querySelectorAll('img')).forEach(function (i) { if (/17095491/.test(i.currentSrc || i.src) && !i.closest('#pb-acc')) topBlock(i, container).style.display = 'none'; });

    /* ظهور تدريجي لباقي الأقسام */
    [].slice.call(container.children).forEach(function (c) {
      if (c.id === 'pb-acc' ||  c.style.display === 'none') return;
      if (c.getBoundingClientRect().top > innerHeight * .6) reveal(c);
    });
    building = false;
  });
  }
  buildHome();
  /* لو الثيم أعاد رسم الصفحة ومسح الأقسام، أو الزائر رجع للرئيسية من صفحة تانية، نبنيها تاني */
  var PBH = ['pb-acc', 'pb-chips', 'pb-ba', 'pb-rail'];
  /* روابط أقسامنا تفتح الصفحة فتح كامل بدل تنقّل الثيم الداخلي، عشان الصفحة الرئيسية ما تفضلش فوق صفحة المنتج */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('#pb-acc a[href], #pb-chips a[href], #pb-ba a[href], #pb-rail a[href]');
    if (!a || e.defaultPrevented || window.__pbZoomOn || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return; /* product opens with the zoom animation route inside the app — never force a full reload for them */
    var u = new URL(a.href, location.href); if (u.origin !== location.origin) return;
    e.preventDefault(); e.stopImmediatePropagation(); location.assign(u.href);
  }, true);
  setInterval(function () {
    if (!isHomeNow()) {
      /* خرجنا من الرئيسية بتنقّل داخلي: نشيل أقسام الرئيسية من الصفحة */
      PBH.forEach(function (id) { var n = document.getElementById(id); if (n) n.remove(); });
      building = false; return;
    }
    if (document.getElementById('pb-acc')) return;
    if (building && Date.now() - bStart < 6000) return;
    ['pb-chips', 'pb-ba', 'pb-rail'].forEach(function (id) { var n = document.getElementById(id); if (n) n.remove(); });
    building = false; buildHome();
  }, 700);
})();

/* SEO: عنوان كلمات مفتاحية + فقرة تعريفية لصفحات الأقسام */
(function () {
  if (window.__pbCat) return; window.__pbCat = 1;
  var CAT = {
    '672670934': ['بروتين وبوتوكس الشعر لفرد وتنعيم الشعر', 'معالجات حرارية برازيلية من برو أوجون تُستخدم بالسشوار والمكواة: <b>بروتين ثرمال</b> لتنعيم الشعر وحماية الشعر المصبوغ، و<b>بروتين الفحم والأرز</b> للترميم العميق والفرد، و<b>بوتكس 6</b> للتنعيم والكثافة، و<b>ماجيك كولاجين</b> لفرد خفيف وطبيعي. ابدئي بكلارفينج نانو شامبو لتنظيف الشعر قبل الجلسة، واختمي بماسك الذهب الأسود لتثبيت النتيجة.'],
    '812747225': ['ماسكات ترطيب وإصلاح الشعر الجاف والهايش', 'ماسكات وأمبولات بدون مكواة للترطيب العميق وإصلاح الشعر الجاف والتالف: <b>ماسك باور جولد</b> للمعان ومقاومة الهيشان، و<b>ماسكات ماجيك أنابوليك</b> بزيت التين الشوكي لترطيب الشعر وإصلاح الأطراف المتقصفة، و<b>أمبولات ووتر كريم</b> لامتلاء الشعر وترطيبه.'],
    '1205804675': ['علاج تساقط الشعر والقشرة وتنقية فروة الرأس', 'منتجات فروة الرأس من برو أوجون: <b>شامبو وماسك هارد ديتوكس</b> بالنعناع والشاي الأخضر لتنظيف القشرة والدهون وترسبات الحناء والصبغة، و<b>بخاخ فيتا شاين</b> و<b>أمبولات هيلثي هير</b> لتنشيط الفروة وتقليل تساقط الشعر وتحفيز نموه.'],
    '432040281': ['شامبو للشعر: للقشرة وقبل وبعد البروتين وللشعر المصبوغ', 'اختاري الشامبو حسب حالة شعرك: <b>شامبو هارد ديتوكس</b> للقشرة وتنظيف فروة الرأس من الدهون وترسبات الحناء والسدر، و<b>كلارفينج نانو شامبو</b> بالفحم للتنظيف العميق قبل البروتين والبوتوكس، و<b>بيست سيلف</b> شامبو وبلسم بعد البروتين وجلسات التنعيم، و<b>برو ريفايف</b> شامبو وماسك للشعر المصبوغ والتالف.'],
    '1673626576': ['منتجات العناية بالشعر في البيت', 'عناية يومية بالشعر في البيت: <b>سيروم الأرغان</b> للشعر الجاف واللمعان، و<b>ريفيتا كومبلكس</b> ليف إن لفك التشابك والحماية من حرارة السشوار، و<b>ويف هير</b> للشعر الكيرلي، ومجموعات <b>شامبو</b> للشعر المصبوغ وبعد البروتين.']
  };
  var st = document.createElement('style');
  st.textContent = '.pb-catintro{max-width:820px;margin:-6px 0 22px;line-height:1.9;font-size:15px;opacity:.85}.pb-catintro b{font-weight:700;color:#02747C}html.dark .pb-catintro b{color:#7FD3D8}';
  document.head.appendChild(st);
  function run() {
    var m = location.pathname.match(/\/c(\d+)\/?$/); if (!m || !CAT[m[1]]) return;
    var h = document.querySelector('main h1, h1'); if (!h || h.dataset.pbCat === m[1]) return;
    h.dataset.pbCat = m[1]; h.textContent = CAT[m[1]][0];
    var old = h.parentElement.querySelector('.pb-catintro'); if (old) old.remove();
    var p = document.createElement('p'); p.className = 'pb-catintro'; p.innerHTML = CAT[m[1]][1];
    h.insertAdjacentElement('afterend', p);
  }
  run(); setInterval(run, 800);
})();

/* منتج خلصان: كارت بديل متوفر تحت اسم المنتج */
(function () {
  if (window.__pbAlt) return; window.__pbAlt = 1;
  var A = {
    anaBlue: ['ماجيك أنابوليك الأزرق', '/ar/proojon-magic-anabolic-blue-mask/p538423999', 'https://cdn.salla.sa/BrwEml/b71d7d03-7b81-4670-820f-4fef01e0dd17-805.55555555556x1000-rQRjyyiyCIP3y0pc1NJ4D3mRa1M3LAhUg7CiIqHx.png'],
    thermal: ['بروتين ثرمال', '/ar/proojon-thermal-matiz-progress/p157593386', 'https://cdn.salla.sa/BrwEml/7d5c0e17-e0ba-4507-8e03-73b34ac7959b-805.6640625x1000-z5lvOejCpX0ZDU5AUDhvDZlkjwFxvpPo6tnILBXB.jpg'],
    charcoal: ['بروتين الفحم والأرز', '/ar/proojon-charcoal-rice-protein/p966254299', 'https://cdn.salla.sa/BrwEml/6c013247-77f3-42f1-a9dd-9bf7e2c5b17d-805.55555555556x1000-A3N685SpuZAXawmdWn3wPpjKvyP8BO1sK3iqMjIT.png'],
    healthy: ['أمبولات هيلثي هير', '/ar/proojon-healthy-hair/p280527145', 'https://cdn.salla.sa/BrwEml/0b251926-f5a4-47f1-b5ec-1312807de2ef-805.6640625x1000-7RnEdIvhfpf2xICeZVhHwhg1x3fbKxDvSe8Uzpwg.jpg'],
    revita: ['ريفيتا كومبلكس', '/ar/proojon-revita-complex/p493505165', 'https://cdn.salla.sa/BrwEml/c6391e75-475c-49d3-b98c-d6e6f1c8d91f-920.0159172304x1000-BXBG5X18EiDP9D2vpnhsozIUAMm4jMHquG3GXTC5.jpg']
  };
  var MAP = { '535162571': 'thermal', '1869901570': 'anaBlue', '1333974142': 'anaBlue', '1976805872': 'anaBlue', '132366083': 'anaBlue', '1366405569': 'charcoal', '1708474084': 'charcoal', '658096330': 'healthy', '1997443545': 'revita' };
  var st = document.createElement('style');
  st.textContent = '.pb-alt{display:flex;align-items:center;gap:12px;margin:4px 0 16px;padding:10px 12px;border-radius:18px;background:rgba(255,255,255,.55);border:1px solid rgba(255,255,255,.9);box-shadow:0 8px 24px rgba(30,58,60,.08);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);text-decoration:none;color:inherit}.pb-alt img{width:52px;height:64px;object-fit:cover;border-radius:12px;flex:none}.pb-alt small{display:block;opacity:.7;font-size:12px}.pb-alt b{display:block;font-size:15px;color:#02747C}.pb-alt i{margin-inline-start:auto;font-style:normal;font-weight:700;font-size:13px;padding:8px 14px;border-radius:999px;background:#02747C;color:#fff;white-space:nowrap}html.dark .pb-alt{background:rgba(10,24,26,.55);border-color:rgba(127,211,216,.18)}html.dark .pb-alt b{color:#7FD3D8}';
  document.head.appendChild(st);
  function run() {
    var m = location.pathname.match(/\/p(\d+)\/?$/); if (!m || !MAP[m[1]]) return;
    if (document.querySelector('.pb-alt[data-p="' + m[1] + '"]')) return;
    var h = document.querySelector('h1'); if (!h) return;
    var out = [].some.call(document.querySelectorAll('.sticky-product-bar, salla-add-product-button, main'), function (e) { return /نفدت الكمية|غير متوفر/.test(e.textContent); });
    if (!out) return;
    var o = document.querySelector('.pb-alt'); if (o) o.remove();
    var a = A[MAP[m[1]]], row = h.parentElement && h.parentElement.parentElement || h;
    var el = document.createElement('a'); el.className = 'pb-alt'; el.dataset.p = m[1]; el.href = a[1];
    el.innerHTML = '<img alt="" loading="lazy" src="' + a[2] + '"><span><small>المنتج خلصان حاليًا، والبديل المتوفر:</small><b>' + a[0] + '</b></span><i>شوفي البديل</i>';
    row.insertAdjacentElement('afterend', el);
  }
  run(); setInterval(run, 900);
})();

/* كارت تمارا: ليكويد جلاس + نسخة داكنة (العنصر داخل shadow DOM) */
(function () {
  if (window.__pbTam) return; window.__pbTam = 1;
  var L = '.tamara-summary-widget__container{background:linear-gradient(160deg,rgba(255,255,255,.7),rgba(252,248,244,.5))!important;border:1px solid rgba(255,255,255,.9)!important;border-radius:20px!important;box-shadow:0 10px 30px rgba(30,58,60,.08),inset 0 1px 0 rgba(255,255,255,.9)!important;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}';
  var D = '.tamara-summary-widget__container{background:linear-gradient(160deg,rgba(22,44,47,.75),rgba(12,26,28,.6))!important;border:1px solid rgba(127,211,216,.18)!important;border-radius:20px!important;box-shadow:0 10px 30px rgba(0,0,0,.35)!important}.tamara-summary-widget__container *{color:#EAF5F5!important}.tamara-inline-learn-more-link{color:#7FD3D8!important}';
  function run() {
    document.querySelectorAll('tamara-widget').forEach(function (w) {
      var sr = w.shadowRoot; if (!sr) return;
      var dk = document.documentElement.classList.contains('dark');
      var st = sr.getElementById('pb-tam');
      if (!st) { st = document.createElement('style'); st.id = 'pb-tam'; sr.appendChild(st); }
      var css = L + (dk ? D : '');
      if (st.textContent !== css) st.textContent = css;
    });
  }
  run(); setInterval(run, 800);
})();

/* فتح صفحة المنتج: يطلع لأول الصفحة (الصورة) فورًا + دخول ناعم + صورة راونديد */
(function () {
  if (window.__pbRoute) return; window.__pbRoute = 1;
  var st = document.createElement('style');
  st.textContent = '@keyframes pbPgFade{from{opacity:0}to{opacity:1}}@keyframes pbPgImg{from{opacity:0;transform:translate3d(0,22px,0) scale(.97)}to{opacity:1;transform:none}}@keyframes pbPgUp{from{opacity:0;transform:translate3d(0,16px,0)}to{opacity:1;transform:none}}'
    + 'html.pb-enter main{animation:pbPgFade .35s ease both}'
    + 'html.pb-enter .details-slider{animation:pbPgImg .6s cubic-bezier(.2,.75,.25,1) both}'
    + 'html.pb-enter main h1{animation:pbPgUp .55s cubic-bezier(.2,.75,.25,1) .08s both}'
    + '@media(prefers-reduced-motion:reduce){html.pb-enter main,html.pb-enter .details-slider,html.pb-enter main h1{animation:none}}'
    + '@media(max-width:768px){.details-slider{display:block;padding:10px 10px 0!important;box-sizing:border-box}}';
  document.head.appendChild(st);
  function isP(p) { return /\/p\d+\/?$/.test(p); }
  function toTop() {
    if (window.__pbLenis) try { window.__pbLenis.scrollTo(0, { immediate: true, force: true }); } catch (e) {}
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }
  function enter() {
    if (window.__pbZoomOn) return;
    var h = document.documentElement; h.classList.remove('pb-enter'); void h.offsetWidth; h.classList.add('pb-enter');
    clearTimeout(enter.t); enter.t = setTimeout(function () { h.classList.remove('pb-enter'); }, 800);
  }
  var last = location.pathname;
  function onRoute(pop) {
    var p = location.pathname; if (p === last) return; last = p;
    if (!isP(p)) return;
    var oldH = (document.querySelector('main h1') || {}).textContent || '';
    if (!pop) toTop();
    var n = 0;
    (function w() {
      var h1 = document.querySelector('main h1'), ok = h1 && h1.textContent !== oldH && document.querySelector('.details-slider');
      if (ok || n++ > 90) { if (!pop) toTop(); enter(); return; }
      requestAnimationFrame(w);
    })();
  }
  ['pushState', 'replaceState'].forEach(function (k) {
    var o = history[k];
    history[k] = function () { var r = o.apply(this, arguments); setTimeout(function () { onRoute(false); }, 0); return r; };
  });
  addEventListener('popstate', function () { setTimeout(function () { onRoute(true); }, 0); });
  if (isP(location.pathname)) { if (!location.hash) toTop(); enter(); }
})();

/* سحب للتحديث زي سفاري (بيشتغل بس لما الموقع مفتوح كتطبيق من الشاشة الرئيسية — سفاري نفسه مش بيتأثر) */
(function () {
  if (window.__pbPTR) return; window.__pbPTR = 1;
  var standalone = window.navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  if (!standalone) return;
  var st = document.createElement('style');
  st.textContent = '#pb-ptr{position:fixed;left:50%;top:14px;width:28px;height:28px;margin-left:-14px;z-index:0;pointer-events:none;opacity:0}'
    + '#pb-ptr line{stroke:#8E8E93;stroke-width:2.6;stroke-linecap:round}html.dark #pb-ptr line{stroke:#AEAEB2}'
    + '#pb-ptr.go svg{animation:pbIosSpin .8s steps(8) infinite}@keyframes pbIosSpin{to{transform:rotate(360deg)}}'
    + 'html,body{overscroll-behavior-y:none}';
  document.head.appendChild(st);
  var NS = 'http://www.w3.org/2000/svg', el = document.createElement('div'); el.id = 'pb-ptr';
  var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 28 28'); svg.style.width = svg.style.height = '28px';
  var spokes = [];
  for (var k = 0; k < 8; k++) {
    var l = document.createElementNS(NS, 'line'); var a = k * 45 * Math.PI / 180;
    l.setAttribute('x1', 14 + Math.sin(a) * 6); l.setAttribute('y1', 14 - Math.cos(a) * 6);
    l.setAttribute('x2', 14 + Math.sin(a) * 11.5); l.setAttribute('y2', 14 - Math.cos(a) * 11.5);
    l.style.opacity = 0; svg.appendChild(l); spokes.push(l);
  }
  el.appendChild(svg); document.body.appendChild(el);
  function movers() { var S = 'main, .site-header__bar-outer, footer, .store-footer'; return [].slice.call(document.querySelectorAll(S)).filter(function (n) { return !n.parentElement.closest(S) && getComputedStyle(n).display !== 'contents'; }); }
  var y0 = null, x0 = 0, d = 0, on = false, busy = false, TH = 64, HOLD = 64, mv = [], hb0 = 0;
  function blocked(t) { return t.closest && t.closest('[role="dialog"],dialog,salla-modal,.s-modal,.s-drawer,.bottom-sheet,.site-nav-drawer,[data-lenis-prevent],input,textarea,select'); }
  function paint(v, anim) {
    var tr = anim ? 'translate .45s cubic-bezier(.2,.9,.25,1)' : 'none';
    mv.forEach(function (n) { n.style.transition = tr; n.style.setProperty('translate', v ? '0 ' + v + 'px' : '', 'important'); });
    el.style.top = 'calc(env(safe-area-inset-top, 0px) + ' + Math.max(2, (v - 28) / 2) + 'px)';
    var prog = Math.min(v / TH, 1), n = busy ? 8 : Math.round(prog * 8);
    el.style.transition = anim ? 'opacity .3s' : 'none';
    el.style.opacity = v > 4 ? 1 : 0;
    spokes.forEach(function (l, k) { l.style.opacity = busy ? (1 - k / 9) : (k < n ? (.35 + .65 * (k + 1) / 8) : 0); });
  }
  addEventListener('touchstart', function (e) {
    if (busy || window.scrollY > 0 || e.touches.length > 1 || blocked(e.target) || document.body.style.overflow === 'hidden') { y0 = null; return; }
    y0 = e.touches[0].clientY; x0 = e.touches[0].clientX; d = 0; on = false;
  }, { passive: true });
  addEventListener('touchmove', function (e) {
    if (y0 === null) return;
    var dy = e.touches[0].clientY - y0, dx = Math.abs(e.touches[0].clientX - x0);
    if (!on) {
      if (dy > 0 && dy >= dx && window.scrollY <= 0) {
        if (e.cancelable) e.preventDefault();
        if (dy < 3) return;
        on = true; mv = movers(); hb0 = 0; var bar = document.querySelector('.site-header__bar'); if (bar) { var r = bar.getBoundingClientRect(); if (r.bottom > 0 && r.bottom < 220) hb0 = r.bottom; } document.documentElement.classList.add('pb-ptr-on');
      } else { y0 = null; return; }
    }
    d = Math.max(0, dy) * .55 / (1 + Math.max(0, dy) / 700);
    paint(d, false);
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  addEventListener('touchend', function () {
    if (y0 === null || !on) { y0 = null; return; }
    y0 = null;
    if (d >= TH) {
      busy = true; el.classList.add('go'); paint(HOLD, true); try { document.cookie = 'theme_color_scheme=' + (document.documentElement.classList.contains('dark') ? 'dark' : 'light') + '; path=/; max-age=31536000; samesite=lax'; } catch (e) {}
      setTimeout(function () { location.reload(); }, 450);
    } else {
      paint(0, true);
      setTimeout(function () { mv.forEach(function (n) { n.style.transition = ''; }); document.documentElement.classList.remove('pb-ptr-on'); }, 460);
    }
  }, { passive: true });
})();


/* مزامنة اختيار الوضع الداكن مع الكوكي عشان أول رسم للصفحة (قبل ما سلة تحمّل) يطلع بنفس الوضع */
(function () {
  if (window.__pbScheme) return; window.__pbScheme = 1;
  var h = document.documentElement, last = null;
  function sync() {
    var m = h.classList.contains('dark') ? 'dark' : (h.classList.contains('hydrated') ? 'light' : null);
    if (!m || m === last) return; last = m;
    var c = document.cookie.match(/(?:^|;\s*)theme_color_scheme=(light|dark)/);
    if (!c || c[1] !== m) document.cookie = 'theme_color_scheme=' + m + '; path=/; max-age=31536000; samesite=lax';
    h.setAttribute('data-color-scheme', m);
  }
  sync(); new MutationObserver(sync).observe(h, { attributes: true, attributeFilter: ['class'] });
})();

/* أول تحميل: نظهر الصفحة بعد ما المحتوى يستقر (مرة واحدة بنعومة) */
(function () {
  if (window.__pbReady) return; window.__pbReady = 1;
  var h = document.documentElement, t0 = Date.now();
  function home() { return /^\/(ar|en)?\/?$/.test(location.pathname); }
  function stable() {
    if (!h.classList.contains('hydrated')) return false;
    var m = document.querySelector('main'); if (!m || m.scrollHeight < 300) return false;
        if (home() && !(document.getElementById('pb-acc') && document.getElementById('pb-chips'))) return false;
    return true;
  }
  function imgsReady() {
    var ims = [].slice.call(document.querySelectorAll('main img')).filter(function (i) { var r = i.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0 && r.width > 40; });
    return ims.every(function (i) { return i.complete; });
  }
  function show() { if (h.classList.contains('pb-ready')) return; h.classList.add('pb-ready', 'pb-fadein'); setTimeout(function () { h.classList.remove('pb-fadein'); }, 700); setTimeout(function () { h.classList.add('pb-calm'); }, 2500); }
  (function tick() {
    if (h.classList.contains('pb-ready')) return;
    var el = Date.now() - t0;
    if (el > 1000 || stable()) { requestAnimationFrame(function () { requestAnimationFrame(show); }); return; }
    setTimeout(tick, 60);
  })();
})();

/* fill the strip left under the lifted card photo with the same photo */
(function () {
  if (window.__pbCardBg) return; window.__pbCardBg = 1;
  function run() {
    document.querySelectorAll('.s-product-card-vertical .s-product-card-image:not([data-pbbg])').forEach(function (b) {
      var i = b.querySelector('img'); var u = i && (i.currentSrc || i.src);
      if (!u || /^data:/.test(u)) return;
      b.setAttribute('data-pbbg', '1'); b.style.setProperty('background-image', 'url("' + u + '")', 'important');
    });
  }
  setInterval(run, 1200); run();
})();

/* once a section has fully entered, drop its blur animation so glass (backdrop blur) inside works */
(function () {
  if (window.__pbDone) return; window.__pbDone = 1;
  var t = 0;
  function chk() { t = 0; document.querySelectorAll('.pb-reveal:not(.pb-done)').forEach(function (e) { var r = e.getBoundingClientRect(); if (r.top <= innerHeight - .82 * Math.min(r.height, innerHeight)) e.classList.add('pb-done'); }); }
  addEventListener('scroll', function () { if (!t) t = requestAnimationFrame(chk); }, { passive: true });
  setInterval(chk, 1000);
})();


/* فتح وقفل صفحة المنتج زي التطبيقات على الآيفون — طبقة فوق الصفحة:
   صورة المنتج بتكبر من الكارت لمكانها في صفحة المنتج، والصفحة بتتبني تحت الطبقة لحد ما تخلص، وبعدين الطبقة تختفي بهدوء.
   الحركة كلها transform/opacity على كارت الشاشة (مفيش View Transitions — سفاري كان بيعمل فيها ومضة بيضا/سودا). */
(function () {
  if (window.__pbZoom) return; window.__pbZoom = 1;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate) return;
  var E = 'cubic-bezier(.32,.72,0,1)', H = document.documentElement;
  var st = document.createElement('style');
  st.textContent = '#pb-ov{position:fixed;inset:0;z-index:58;pointer-events:none;contain:strict;will-change:opacity}'
    + '#pb-ov .bg{position:absolute;inset:0;will-change:opacity}'
    + '#pb-ov .im{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform;backface-visibility:hidden;overflow:hidden;border-radius:24px;background:#EDE6DD;transform:translateZ(0)}'
    + 'html.dark #pb-ov .im{background:#1A2C2E}'
    + '#pb-ov .im img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 0;display:block;transform-origin:50% 0;will-change:transform;backface-visibility:hidden}';
  document.head.appendChild(st);
  function isP(p) { return /\/p\d+\/?$/.test(p); }
  function pathOf(u) { try { return new URL(u, location.href).pathname; } catch (e) { return ''; } }
  function vis(el) { var r = el && el.getBoundingClientRect(); return r && r.width > 60 && r.height > 60 && r.bottom > 0 && r.top < innerHeight; }
  function photoOf(a) {
    var c = a.closest('.s-product-card-vertical, .s-product-card-entry, .pb-alt, .it, #pb-chips .panel, #pb-rail a, #pb-rail [class*="card"]') || a;
    var imgs = [].slice.call(c.querySelectorAll('img')).filter(function (i) { var r = i.getBoundingClientRect(); return r.width >= 90 && r.height >= 90 && vis(i) && (i.currentSrc || i.src); });
    imgs.sort(function (x, y) { return y.getBoundingClientRect().width - x.getBoundingClientRect().width; });
    var img = imgs[0]; if (!img) return null;
    var box = img.closest('.s-product-card-image') || img;
    return { img: img, box: box };
  }
  function bgColor() { var c = getComputedStyle(document.body).backgroundColor; return (!c || c === 'rgba(0, 0, 0, 0)') ? getComputedStyle(H).backgroundColor : c; }
  function finalRect() { /* where the product photo sits on this phone (learned from the last open), else the default */
    try { var m = JSON.parse(localStorage.getItem('pbGal') || 'null'); if (m && m.vw === innerWidth) return { left: m.left, top: m.top, width: m.width, height: m.height }; } catch (e) {}
    var w = Math.min(innerWidth, 768) - 20; return { left: 10, top: 93, width: w, height: Math.round(w * 450 / 390) }; }
  var barOff = false; function hideBar(on) { /* the product page's sticky cart bar sits above the overlay: hide it on the element itself, not via a page-wide class */
    barOff = on; document.querySelectorAll('.sticky-product-bar').forEach(function (b) { b.style.visibility = on ? 'hidden' : ''; });
    if (on) (function k() { if (!barOff) return; document.querySelectorAll('.sticky-product-bar').forEach(function (b) { if (b.style.visibility !== 'hidden') b.style.visibility = 'hidden'; }); setTimeout(k, 60); })(); }
  function mk(src, panel, card) {
    var ov = document.createElement('div'); ov.id = 'pb-ov';
    var bg = document.createElement('div'); bg.className = 'bg'; bg.style.background = bgColor();
    var im = document.createElement('div'); im.className = 'im'; var f = panel ? { left: 0, top: 0, width: innerWidth, height: innerHeight } : finalRect();
    im.style.width = f.width + 'px'; im.style.height = f.height + 'px';
    var i = document.createElement('img'); i.decoding = 'sync'; i.src = src; im.appendChild(i);
    if (panel && card) { im.style.background = bgColor(); i.style.width = card.width + 'px'; i.style.height = card.height + 'px'; i.style.objectPosition = '50% 50%'; i.style.transformOrigin = '0 0'; }
    ov.appendChild(bg); ov.appendChild(im); document.body.appendChild(ov); hideBar(true);
    return { ov: ov, bg: bg, im: im, img: i, f: f, panel: !!panel, card: card };
  }
  function tf(r, f) { return 'translate3d(' + r.left + 'px,' + r.top + 'px,0) scale(' + (r.width / f.width) + ',' + (r.height / f.height) + ')'; }
  function tfF(f) { return 'translate3d(' + f.left + 'px,' + f.top + 'px,0)'; }
  function rad(r, f) { return (22 / (r.width / f.width)) + 'px'; }
  /* Apple curve, evaluated in JS so the frame window and the photo inside it move from the same numbers */
  function bez(x) { var a = .32, b = .72, c = 0, d = 1, t = x;
    for (var k = 0; k < 8; k++) { var cx = 3 * a * t * (1 - t) * (1 - t) + 3 * c * t * t * (1 - t) + t * t * t - x, dx = 3 * a * (1 - t) * (1 - 3 * t) + 3 * c * t * (2 - 3 * t) + 3 * t * t; if (Math.abs(cx) < 1e-5 || !dx) break; t -= cx / dx; t = Math.min(1, Math.max(0, t)); }
    return 3 * b * t * (1 - t) * (1 - t) + 3 * d * t * t * (1 - t) + t * t * t; }
  function R4(r) { return { left: r.left, top: r.top, width: r.width, height: r.height }; }
  /* morph the window from rect A to rect B; the photo inside keeps its shape (cover, top-centred) so the crop opens up instead of the picture stretching */
  function morph(o, A, B, dur, ease) {
    var K = [], J = [], n = 30, f = o.f;
    for (var k = 0; k <= n; k++) { var p = k / n, e = ease === false ? p : bez(p);
      var l = A.left + (B.left - A.left) * e, t = A.top + (B.top - A.top) * e, w = A.width + (B.width - A.width) * e, h = A.height + (B.height - A.height) * e;
      var sx = w / f.width, sy = h / f.height, u = Math.max(sx, sy);
      K.push({ offset: p, transform: 'translate3d(' + l + 'px,' + t + 'px,0) scale(' + sx + ',' + sy + ')' });
      J.push({ offset: p, transform: o.panel ? 'scale(' + (f.width / o.card.width) + ',' + ((w / o.card.width) / sy) + ')' : 'scale(' + (u / sx) + ',' + (u / sy) + ')' }); } /* panel: the card picture keeps its own shape, spans the panel width, sits at the top */
    o.cur = R4(B);
    o.img.animate(J, { duration: dur, easing: 'linear', fill: 'forwards', composite: 'replace' });
    return o.im.animate(K, { duration: dur, easing: 'linear', fill: 'forwards' });
  }
  function wait(test, max) { return new Promise(function (res) { var t0 = Date.now(); (function w() { if (test() || Date.now() - t0 > max) return res(); setTimeout(w, 40); })(); }); }
  function settled(path) { /* product page done: title + gallery image loaded + height stable */
    var lastH = 0, same = 0;
    return function () {
      if (location.pathname !== path) return false;
      var h1 = document.querySelector('main h1'), s = document.querySelector('.details-slider');
      var i = s && [].slice.call(s.querySelectorAll('img')).filter(function (x) { return x.getBoundingClientRect().width > 150; })[0];
      if (!h1 || !i || !i.complete) return false;
      var hh = document.querySelector('main').offsetHeight; same = hh === lastH ? same + 1 : 0; lastH = hh;
      if (scrollY > 2) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return same >= 2 && quiet(160);
    };
  }
  function showNow() { /* content already on screen appears at once (no slow blur reveal behind the overlay) */
    document.querySelectorAll('.pb-reveal:not(.pb-done)').forEach(function (e) { var r = e.getBoundingClientRect(); if (r.top < innerHeight * 1.2) { e.style.transition = 'none'; e.classList.add('pb-in', 'pb-done'); requestAnimationFrame(function () { e.style.transition = ''; }); } });
  }
  function fadeOut(o, extra) { /* all page changes happen first (under the overlay), two frames to paint them, then a fade that touches nothing but opacity */
    showNow(); hideBar(false);
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      window.__pbDiag && __pbDiag.mark('overlay:fade');
      var a = o.ov.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease', fill: 'forwards' });
      a.onfinish = function () { o.ov.remove(); window.__pbDiag && __pbDiag.mark('overlay:end'); if (extra) extra(); };
    }); });
  }
  var skip = false, busy = false, last = null, DOC = Math.random().toString(36).slice(2), STACK = [];
  function save() { try { sessionStorage.setItem('pbStack', JSON.stringify(STACK.slice(-8))); } catch (e) {} }
  function topFor(p) { var t = STACK[STACK.length - 1]; return t && t.path === p ? t : null; }
  try { STACK = JSON.parse(sessionStorage.getItem('pbStack') || '[]') || []; last = topFor(location.pathname); } catch (e) {}
  /* DOM quiet detector: the store is done building when nothing has changed for a moment */
  var lastMut = performance.now(); new MutationObserver(function () { lastMut = performance.now(); }).observe(document.documentElement, { childList: true, subtree: true });
  function quiet(ms) { return performance.now() - lastMut > ms; }
  function routeTo(a) { /* hand the click to the store's router; if it ignores it, route inside the app ourselves instead of letting the browser reload the page */
    var href = a.getAttribute('href'), url = new URL(a.href, location.href);
    var guard = function (ev) { if (!ev.defaultPrevented) { ev.preventDefault(); history.pushState(history.state, '', url.pathname + url.search + url.hash); dispatchEvent(new PopStateEvent('popstate', { state: history.state })); window.__pbDiag && __pbDiag.mark('route:fallback', url.pathname); } };
    addEventListener('click', guard, { once: true });
    skip = true; try { a.click(); } finally { skip = false; }
    setTimeout(function () { removeEventListener('click', guard); }, 0);
  }
  function spaGo(p) { var x = document.createElement('a'); x.href = p; x.style.display = 'none'; document.body.appendChild(x); routeTo(x); x.remove(); }
  window.addEventListener('click', function (e) {
    if (skip || busy || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || a.target === '_blank') return;
    var path = pathOf(a.href);
    if (isP(location.pathname) && last && last.path === location.pathname && path === last.from) { e.preventDefault(); e.stopImmediatePropagation(); closeTo(); return; }
    if (!isP(path) || path === location.pathname) return;
    var railCard = a.closest('#pb-rail') && (a.closest('#pb-rail .cd') || a);
    var p = photoOf(a); /* every product link on the site gets the same fade, with or without a photo */
    e.preventDefault(); e.stopImmediatePropagation();
    busy = true; window.__pbZoomOn = true; window.__pbDiag && __pbDiag.mark('open:start', path);
    var panel = !!railCard, pic = p ? p.img : (railCard || a).querySelector('img');
    var r = (panel ? railCard : p ? p.img : a).getBoundingClientRect(), src = pic ? (pic.currentSrc || pic.src) : '';
    var tr = panel && railCard.closest('.tr');
    last = { path: path, from: location.pathname, y: scrollY, py: scrollY + r.top, src: src, r: { left: r.left, top: r.top, width: r.width, height: r.height }, doc: DOC, panel: panel, sx: tr ? tr.scrollLeft : null }; STACK.push(last); save();
    /* FINAL (user's choice): plain soft fade everywhere — a page-coloured veil fades in, the product page builds under it, then the veil fades away */
    var o = mk(src, panel, R4(r)); o.fade = true; o.im.style.display = 'none';
    o.bg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease-out', fill: 'forwards' });
    setTimeout(function () { window.__pbDiag && __pbDiag.mark('open:route'); routeTo(a); }, 190); /* the store renders only after the photo has (nearly) landed, so nothing heavy runs during the motion */
    Promise.all([new Promise(function (r) { setTimeout(r, 220); }), new Promise(function (r) { setTimeout(r, 200); }).then(function () { return wait(settled(path), 2500); })]).then(function () {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      if (window.__pbLenis) try { window.__pbLenis.scrollTo(0, { immediate: true, force: true }); } catch (x) {}
      requestAnimationFrame(function () {
        var s = document.querySelector('.details-slider'), gi = s && [].slice.call(s.querySelectorAll('img')).filter(function (x) { return x.getBoundingClientRect().width > 150 && vis(x); })[0];
        var g = gi && gi.getBoundingClientRect(); if (g && !o.panel) try { localStorage.setItem('pbGal', JSON.stringify({ vw: innerWidth, left: Math.round(g.left * 10) / 10, top: Math.round(g.top * 10) / 10, width: Math.round(g.width * 10) / 10, height: Math.round(g.height * 10) / 10 })); } catch (e) {}
        var fin = function () { fadeOut(o, function () { busy = false; window.__pbZoomOn = false; }); };
        if (!o.fade && !o.panel && g && (Math.abs(g.top - o.f.top) > 1 || Math.abs(g.width - o.f.width) > 1 || Math.abs(g.height - o.f.height) > 1)) {
          morph(o, o.cur, R4(g), 200).onfinish = fin;
        } else fin();
      });
    });
  }, true);
  var origBack = history.back.bind(history);
  /* CLOSE: the product image shrinks straight back to where its card was (same scroll spot), the page under it rebuilds, then the overlay melts away */
  function closeAnim(nav) {
    var lc = last; busy = true; window.__pbZoomOn = true; window.__pbDiag && __pbDiag.mark('close:start', lc && lc.from);
    var s = document.querySelector('.details-slider'), gi = s && [].slice.call(s.querySelectorAll('img')).filter(vis)[0];
    var g = gi ? gi.getBoundingClientRect() : null;
    var o = mk(lc.src, lc.panel, lc.r); o.fade = true; o.im.style.display = 'none';
    var shrink = o.bg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease-out', fill: 'forwards' });
    var card = null, same = 0, lastH = 0, mine = -1, extT = 0, tStart = Date.now();
    var want = lc.py != null ? lc.py : lc.y + lc.r.top;
    var pid = (lc.path.match(/p\d+\/?$/) || [''])[0].replace(/\/$/, ''), cached = null;
    function findCard() {
      if (cached && cached.box.isConnected && (!cached.img || cached.img.isConnected)) return cached;
      var best = null, bd = 1e9;
      if (lc.panel && lc.sx != null) { var trk = document.querySelector('#pb-rail .tr'); if (trk && !trk.__pbSx) { trk.__pbSx = 1; trk.style.scrollSnapType = 'none'; trk.scrollLeft = lc.sx; requestAnimationFrame(function () { trk.style.scrollSnapType = ''; }); } }
      [].slice.call(document.querySelectorAll(pid ? 'a[href*="' + pid + '"]' : 'a[href]')).forEach(function (x) { if (pathOf(x.href) !== lc.path) return; if (lc.panel && !x.closest('#pb-rail')) return; var c = x.closest('.s-product-card-vertical, .s-product-card-entry') || x, rr = c.getBoundingClientRect(); if (rr.height <= 8) return; var dd = Math.abs(rr.top + scrollY - want) + Math.abs(rr.left - lc.r.left); if (dd < bd) { bd = dd; best = x; } });
      if (!best || bd > innerHeight * 1.5) return null;
      if (lc.panel) return (cached = { box: best.closest('#pb-rail .cd') || best });
      var p = photoOf(best) || { box: (best.closest('.s-product-card-vertical, .s-product-card-entry') || best).querySelector('.s-product-card-image') };
      return (cached = p && p.box ? p : null);
    }
    function setY(y) { y = Math.max(0, Math.round(y)); mine = y; window.scrollTo({ top: y, left: 0, behavior: 'instant' }); }
    function onScr() { if (Math.abs(scrollY - mine) > 2) extT = performance.now(); } /* something else (the store / Safari) moved the page */
    addEventListener('scroll', onScr, { passive: true });
    function pinOnce() { var p = findCard(); if (!p) return null; var d = (p.img || p.box).getBoundingClientRect().top - lc.r.top; if (Math.abs(d) > 2) setY(scrollY + d); return { p: p, d: d }; }
    var ready = shrink.finished.then(function () { window.__pbDiag && __pbDiag.mark('close:shrunk'); if (nav) nav(); }).then(function () { return wait(function () {
      if (isP(location.pathname) && location.pathname !== lc.from) return false;
      if (location.pathname !== lc.from) return false;
      if (document.documentElement.scrollHeight < lc.y + innerHeight * .9) { if (Math.abs(scrollY - lc.y) > 2) setY(lc.y); return false; }
      var r = pinOnce(); if (!r) { if (Math.abs(scrollY - lc.y) > 2) setY(lc.y); var hh0 = document.documentElement.scrollHeight; same = (hh0 === lastH) ? same + 1 : 0; lastH = hh0; return Date.now() - tStart > 1200 && same >= 4 && quiet(200); } /* no card to match (e.g. a text button): just come back to the same scroll spot */
      var hh = document.documentElement.scrollHeight; same = (hh === lastH && Math.abs(r.d) <= 2) ? same + 1 : 0; lastH = hh;
      /* done only when: card on its spot for a while, page stopped changing, nobody else moved the scroll lately, photo loaded */
      if (same >= 4 && quiet(200) && performance.now() - extT > 250 && (!r.p.img || r.p.img.complete)) { card = r.p; return true; }
      return false;
    }, 3500); });
    ready.then(function () { window.__pbDiag && __pbDiag.mark('close:homeReady');
      showNow(); hideBar(false);
      requestAnimationFrame(function () { requestAnimationFrame(function () {
      var end = card ? (card.img || card.box).getBoundingClientRect() : null;
      var done = function () { window.__pbDiag && __pbDiag.mark('overlay:end'); o.ov.remove(); busy = false; window.__pbZoomOn = false; STACK.pop(); save(); last = topFor(location.pathname);
        /* for a while after, keep the card where it is if the store/Safari tries to move the page; stop as soon as the user touches */
        var stop = false, off = function () { stop = true; removeEventListener('scroll', onScr); }, t0 = Date.now();
        addEventListener('touchstart', off, { once: true, passive: true }); addEventListener('wheel', off, { once: true, passive: true }); addEventListener('click', off, { once: true, capture: true });
        (function g() { if (stop || Date.now() - t0 > 1200) { removeEventListener('scroll', onScr); return; } pinOnce(); requestAnimationFrame(g); })();
      };
      if (!o.fade && end && (Math.abs(end.top - lc.r.top) > 2 || Math.abs(end.left - lc.r.left) > 2)) /* card moved a little: glide onto it */
        morph(o, o.cur, R4(end), 220);
      var f = o.bg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease', fill: 'forwards' });
      f.onfinish = done;
      }); });
    });
  }
  function closeTo() {
    if (busy || !last || last.path !== location.pathname) return false;
    var lc = last; closeAnim(lc.doc === DOC ? function () { origBack(); } : function () { spaGo(lc.from); }); /* after a refresh the home page isn't in this tab's memory: go there inside the app instead */
    return true;
  }
  /* back from anywhere else (Safari back button / swipe): same close, the browser already navigated */
  var prevPath = location.pathname;
  addEventListener('popstate', function () {
    var from = prevPath; prevPath = location.pathname;
    if (!busy && last && last.path === from && location.pathname === last.from) closeAnim(null);
  }, true);
  ['pushState', 'replaceState'].forEach(function (k) { var o = history[k]; history[k] = function () { var r = o.apply(this, arguments); prevPath = location.pathname; return r; }; });
  addEventListener('pagehide', function () { if (last && isP(location.pathname)) try { sessionStorage.setItem('pbRet', JSON.stringify(Object.assign({ t: Date.now() }, last))); } catch (e) {} });
  (function () { try {
    var rt = JSON.parse(sessionStorage.getItem('pbRet') || 'null'); sessionStorage.removeItem('pbRet');
    var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (rt && !isP(location.pathname) && rt.from === location.pathname && Date.now() - rt.t < 8000 && nav && nav.type === 'back_forward') { last = rt; closeAnim(null); }
  } catch (e) {} })();
  history.back = function () { if (!closeTo()) origBack(); };
  window.__pbClose = closeTo;
})();


/* أداة تشخيص (مخفية): تتفتح بـ 5 دوسات سريعة على اللوجو، أو ?pbdebug=1 — تسجّل كل تقطيع/تعليق/نطة ومكانها وتطلع تقرير يتنسخ */
(function () {
  if (window.__pbDiagInit) return; window.__pbDiagInit = 1;
  var KEY = 'pbDiag';
  try { var q = location.search.match(/pbdebug=(\d)/); if (q) localStorage.setItem(KEY, q[1]); } catch (e) {}
  var taps = [];
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('.site-header__brand, .site-header__logo, [class*="logo"]')) return;
    var t = Date.now(); taps = taps.filter(function (x) { return t - x < 2500; }); taps.push(t);
    if (taps.length >= 5) { taps = []; e.preventDefault(); e.stopPropagation(); try { localStorage.setItem(KEY, localStorage.getItem(KEY) === '1' ? '0' : '1'); } catch (x) {} location.reload(); }
  }, true);
  var on = false; try { on = localStorage.getItem(KEY) === '1'; } catch (e) {}
  if (!on) return;

  var T0 = performance.now(), LOG = [], MAX = 600, phase = '', phaseT = 0, ph = {}, mut = 0, imgs = 0, touching = false, lastY = scrollY;
  /* keep the log across refreshes / page loads */
  var SK = 'pbDiagLog', base = 0;
  try { var sv = JSON.parse(localStorage.getItem(SK) || 'null'); if (sv) { LOG = sv.log || []; ph = sv.ph || {}; base = sv.t || 0; LOG.push('—— تحميل/ريفريش جديد (' + ((performance.getEntriesByType && performance.getEntriesByType('navigation')[0] || {}).type || '?') + ') ——'); } } catch (e) {}
  var svT = 0; function persist() { clearTimeout(svT); svT = setTimeout(function () { try { localStorage.setItem(SK, JSON.stringify({ log: LOG, ph: ph, t: now() })); } catch (e) {} }, 400); }
  addEventListener('pagehide', function () { try { localStorage.setItem(SK, JSON.stringify({ log: LOG, ph: ph, t: now() })); } catch (e) {} });
  function now() { return Math.round(performance.now() - T0 + base); }
  function path() { return location.pathname.replace(/^\/ar/, '') || '/'; }
  function add(type, msg) { LOG.push(now() + 'ms ' + type + ' ' + msg); if (LOG.length > MAX) LOG.shift(); upd(); persist(); }
  function stat(name) { return ph[name] || (ph[name] = { n: 0, dur: [], frames: 0, jank: 0, worst: 0, lost: 0 }); }
  window.__pbDiag = { mark: function (k, v) {
    add('●', k + (v ? ' ' + v : '') + ' @' + path() + ' y=' + Math.round(scrollY));
    var base = k.split(':')[0];
    if (k === 'open:start' || k === 'close:start') { phase = base; phaseT = performance.now(); stat(base).n++; }
    if (k === 'overlay:end' && phase) { stat(phase).dur.push(Math.round(performance.now() - phaseT)); phase = ''; }
  } };

  /* device */
  var nav = navigator, info = [
    'UA: ' + nav.userAgent,
    'شاشة: ' + screen.width + 'x' + screen.height + ' @' + devicePixelRatio + 'x — نافذة ' + innerWidth + 'x' + innerHeight,
    'تطبيق من الشاشة الرئيسية: ' + (nav.standalone === true || matchMedia('(display-mode: standalone)').matches ? 'أيوه' : 'لا (متصفح)'),
    'وضع داكن: ' + (document.documentElement.classList.contains('dark') ? 'أيوه' : 'لا') + ' — تقليل الحركة: ' + (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'مفعّل' : 'لا'),
    'رام: ' + (nav.deviceMemory || '?') + 'GB — أنوية: ' + (nav.hardwareConcurrency || '?') + ' — نت: ' + ((nav.connection && nav.connection.effectiveType) || '?'),
    'Low Power/تقليل فريمات: يتقاس من معدل الفريمات تحت'
  ];

  function animSum() { if (!document.getAnimations) return '?'; var A = document.getAnimations(), m = {};
    A.forEach(function (x) { var k = x.animationName || x.transitionProperty || 'js'; m[k] = (m[k] || 0) + 1; });
    return A.length + ' (' + Object.keys(m).sort(function (a, b) { return m[b] - m[a]; }).slice(0, 3).map(function (k) { return k + '×' + m[k]; }).join(' ') + ')'; }
  /* frame monitor: every gap > 25ms = dropped frames, with what was going on */
  var last = performance.now(), fps = [], winStart = last, winFrames = 0;
  function frame(t) {
    var gap = t - last; last = t; winFrames++;
    if (t - winStart > 1000) { fps.push(winFrames); if (fps.length > 120) fps.shift(); winFrames = 0; winStart = t; }
    var y = scrollY;
    if (Math.abs(y - lastY) > 120 && !touching) add('↕', 'نطة سكرول ' + Math.round(lastY) + '→' + Math.round(y) + ' (من غير لمس) @' + path() + (phase ? ' [' + phase + ']' : ''));
    lastY = y;
    if (phase) { var s = stat(phase); s.frames++; }
    if (gap > 25 && document.visibilityState === 'visible') {
      var lost = Math.round(gap / 16.7) - 1;
      if (phase) { var s2 = stat(phase); s2.jank++; s2.lost += lost; s2.worst = Math.max(s2.worst, Math.round(gap)); }
      if (gap > 34) add(gap > 100 ? '⛔' : '⚠', 'فريم ' + Math.round(gap) + 'ms (' + lost + ' فريم واقع) @' + path() + ' y=' + Math.round(y) + (phase ? ' [' + phase + ']' : '') + ' تغييرات DOM=' + mut + ' صور=' + imgs + ' أنيميشن=' + animSum() + (touching ? ' لمس' : ''));
    }
    mut = 0; imgs = 0;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  new MutationObserver(function (l) { mut += l.length; }).observe(document.documentElement, { childList: true, subtree: true, attributes: true });
  document.addEventListener('load', function (e) { if (e.target.tagName === 'IMG') imgs++; }, true);
  addEventListener('touchstart', function () { touching = true; }, { passive: true, capture: true });
  addEventListener('touchend', function () { setTimeout(function () { touching = false; }, 600); }, { passive: true, capture: true });
  addEventListener('scroll', function () { if (touching) lastY = scrollY; }, { passive: true });
  try { new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { add('🧱', 'مهمة طويلة ' + Math.round(e.duration) + 'ms @' + path() + (phase ? ' [' + phase + ']' : '')); }); }).observe({ type: 'longtask', buffered: true }); } catch (e) {}
  try { new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { if (e.value > .02 && !e.hadRecentInput) add('⇅', 'إزاحة تصميم ' + e.value.toFixed(3) + ' @' + path() + ' ' + (e.sources || []).map(function (s) { var n = s.node; return n && n.nodeType === 1 ? n.tagName.toLowerCase() + '.' + String(n.className).split(' ')[0] : ''; }).join(',')); }); }).observe({ type: 'layout-shift', buffered: true }); } catch (e) {}
  try { new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { if (e.duration > 120) add('👆', 'استجابة لمسة بطيئة ' + Math.round(e.duration) + 'ms ' + e.name + ' @' + path()); }); }).observe({ type: 'event', durationThreshold: 120, buffered: true }); } catch (e) {}
  try { new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { if (e.duration > 1500 || e.transferSize > 900000) add('📦', 'ملف تقيل/بطيء ' + Math.round(e.duration) + 'ms ' + Math.round((e.transferSize || 0) / 1024) + 'KB ' + e.name.split('?')[0].slice(-60)); }); }).observe({ type: 'resource', buffered: true }); } catch (e) {}
  ['pushState', 'replaceState'].forEach(function (k) { var o = history[k]; history[k] = function () { var r = o.apply(this, arguments); add('→', k + ' ' + path()); return r; }; });
  addEventListener('popstate', function () { add('←', 'رجوع ' + path()); });
  addEventListener('error', function (e) { add('✖', 'خطأ JS: ' + (e.message || '') + ' ' + (e.filename || '').split('/').pop() + ':' + (e.lineno || '')); });
  addEventListener('unhandledrejection', function (e) { add('✖', 'خطأ Promise: ' + String(e.reason).slice(0, 120)); });
  var nt = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if (nt) setTimeout(function () { add('⏱', 'تحميل الصفحة: أول بايت ' + Math.round(nt.responseStart) + 'ms — DOM جاهز ' + Math.round(nt.domContentLoadedEventEnd) + 'ms — كامل ' + Math.round(nt.loadEventEnd) + 'ms — نوع ' + nt.type); }, 4000);

  /* UI */
  var st = document.createElement('style');
  st.textContent = '#pbd{position:fixed;left:8px;top:calc(env(safe-area-inset-top) + 84px);z-index:2147483647;font:600 11px/1.3 system-ui;direction:rtl}'
    + '#pbd .pill{background:#c0392b;color:#fff;border-radius:99px;padding:6px 10px;box-shadow:0 4px 14px rgba(0,0,0,.25)}'
    + '#pbd .pan{display:none;position:fixed;inset:auto 8px calc(env(safe-area-inset-bottom) + 90px) 8px;max-height:60vh;overflow:auto;background:#111;color:#eee;border-radius:16px;padding:12px;white-space:pre-wrap;font:500 11px/1.45 ui-monospace,monospace;direction:ltr;text-align:left}'
    + '#pbd.open .pan{display:block}#pbd .bt{display:flex;gap:8px;margin-bottom:8px;direction:rtl}#pbd .bt b{flex:1;text-align:center;background:#2d7d78;color:#fff;border-radius:10px;padding:9px;font:600 13px system-ui}';
  document.head.appendChild(st);
  var box = document.createElement('div'); box.id = 'pbd';
  box.innerHTML = '<div class="pill">🔴 تشخيص</div><div class="pan"><div class="bt"><b data-a="copy">نسخ التقرير</b><b data-a="share">مشاركة</b><b data-a="clr">مسح</b><b data-a="off">إيقاف</b></div><div class="txt"></div></div>';
  function mount() { if (!document.body.contains(box)) document.body.appendChild(box); }
  mount(); setInterval(mount, 2000);
  var pill = box.querySelector('.pill'), txt = box.querySelector('.txt');
  function summary() {
    var out = ['=== تقرير تشخيص PROOJON ===', 'وقت: ' + new Date().toLocaleString('en-GB') + ' — مدة التسجيل ' + Math.round(now() / 1000) + 'ث', ''].concat(info);
    var avg = fps.length ? Math.round(fps.reduce(function (a, b) { return a + b; }, 0) / fps.length) : 0;
    out.push('فريمات/ثانية: متوسط ' + avg + ' — أقل ثانية ' + (fps.length ? Math.min.apply(0, fps) : '?') + ' (60 = ناعم، 30 = وضع توفير بطارية أو تقطيع)', '');
    Object.keys(ph).forEach(function (k) { var s = ph[k];
      out.push((k === 'open' ? 'فتح منتج' : 'قفل منتج') + ': ' + s.n + ' مرة — مدة ' + (s.dur.length ? s.dur.join('/') + 'ms' : '?') + ' — فريمات متأخرة ' + s.jank + ' من ' + s.frames + ' — فريمات واقعة ' + s.lost + ' — أسوأ فريم ' + s.worst + 'ms'); });
    out.push('', '--- الأحداث (● خطوة، ⚠ تقطيع، ⛔ تعليق >100ms، ↕ نطة سكرول، ⇅ إزاحة، 🧱 مهمة طويلة، ✖ خطأ) ---');
    return out.concat(LOG).join('\n');
  }
  function upd() { var b = LOG.filter(function (l) { return /⚠|⛔|↕|✖/.test(l); }).length; pill.textContent = '🔴 تشخيص · ' + b; if (box.classList.contains('open')) txt.textContent = summary(); }
  pill.addEventListener('click', function () { box.classList.toggle('open'); upd(); });
  box.querySelector('.bt').addEventListener('click', function (e) {
    var a = e.target.getAttribute('data-a'), r = summary();
    if (a === 'copy') { (navigator.clipboard ? navigator.clipboard.writeText(r) : Promise.reject()).then(function () { e.target.textContent = 'اتنسخ ✓'; }, function () { var t = document.createElement('textarea'); t.value = r; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); e.target.textContent = 'اتنسخ ✓'; }); }
    if (a === 'share' && navigator.share) navigator.share({ text: r }).catch(function () {});
    if (a === 'clr') { LOG = []; ph = {}; fps = []; T0 = performance.now(); base = 0; try { localStorage.removeItem(SK); } catch (x) {} upd(); }
    if (a === 'off') { try { localStorage.setItem(KEY, '0'); } catch (x) {} location.reload(); }
  });
  add('●', 'بدأ التسجيل @' + path());
})();
