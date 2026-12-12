/* PROOJON / الجمال الرائد — حركة وتصميم (نسخة تجريبية) */
(function () {
  if (window.__pbCustom) return; window.__pbCustom = 1;
  var isHome = /^\/(ar|en)?\/?$/.test(location.pathname);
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
        '<div class="mark" aria-hidden="true"><svg viewBox="0 0 1000 190" preserveAspectRatio="xMidYMid meet"><defs><linearGradient id="pbShG" x1="0" x2="1" y1="0" y2="0" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="#9FD3D6" stop-opacity="0"/><stop offset=".5" stop-color="#9FD3D6" stop-opacity=".35"/><stop offset="1" stop-color="#9FD3D6" stop-opacity="0"/><animateTransform attributeName="gradientTransform" type="translate" values="-1 0;1 0;1 0" keyTimes="0;.6;1" dur="6s" repeatCount="indefinite"/></linearGradient></defs><text x="500" y="160" text-anchor="middle" textLength="960" lengthAdjust="spacingAndGlyphs" font-family="Montserrat,Arial,sans-serif" font-size="190" font-weight="800" fill="url(#pbShG)" stroke="#9FD3D6" stroke-opacity=".45" stroke-width="1.4" vector-effect="non-scaling-stroke">PRO<tspan font-weight="400">OJON</tspan></text></svg></div>' +
        '<div class="copy">جميع الحقوق محفوظة · الجمال الرائد PIONEERING BEAUTY © ' + new Date().getFullYear() + '</div></section>');
      footer.parentElement.insertBefore(f, footer);
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { f.classList.toggle('pb-vis', es[0].isIntersecting); }).observe(f); else f.classList.add('pb-vis');
      footer.style.display = 'none';
      if (io) { var io4 = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { f.classList.add('in-view'); io4.disconnect(); } }, { threshold: .15 }); io4.observe(f); } else f.classList.add('in-view');
    });

  if (!isHome) return;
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
  P.gold = { href: '/ar/-/p1976805872', title: 'ماسك باور جولد', img: 'https://cdn.salla.sa/BrwEml/e84189e7-b10d-44b7-ae16-2e1f410f24fa-402.77777777778x500-XNI6wemI5pVo9753TDpSGMrrDnFIbLlhLwwf5e28.png' };
  function find(k) { return P[k]; }
  /* ضعي هنا روابط صورتي قبل وبعد الحقيقيتين (بموافقة العميلة)، وسيظهر القسم تلقائيًا */
  var BA_BEFORE = 'https://cdn.jsdelivr.net/gh/pioneeringbeautyofficial-bot/pb-tmp-videos@ac466bc/ba/before.mp4';
  var BA_AFTER = 'https://cdn.jsdelivr.net/gh/pioneeringbeautyofficial-bot/pb-tmp-videos@ac466bc/ba/after.mp4';

  var building = false;
  function buildHome() {
  building = true;
  wait(function () {
    var main = document.querySelector('main');
    var heroImg = main && [].slice.call(main.querySelectorAll('img')).find(function (i) { return /photos-slider-0/.test(i.alt); });
    var head = main && [].slice.call(main.querySelectorAll('h1,h2,h3,h4,div,span')).find(function (e) { return e.children.length === 0 && /هل تعاني من/.test(e.textContent); });
    return heroImg && head && head.closest('section,div') && head.parentElement.querySelectorAll ? { main: main, heroImg: heroImg, head: head } : null;
  }, function (o) {
    var main = o.main;
    var heroBlock = topBlock(o.heroImg, main);
    var container = heroBlock.parentElement;

    /* 1) البانر الرئيسي: 3 بانرات جنب بعض، واحد يتفرد والباقي يقفلوا بالدور */
    var HS = [[IMG.hero, '#pb-chips', '80% 50%'], [IMG.home, '/ar/-/c1673626576', '50% 45%'], [IMG.salon, WA, '80% 50%']];
    var hero = el('<section id="pb-acc">' + HS.map(function (s, i) { return '<a class="sl' + (i ? '' : ' on') + '" href="' + s[1] + '"><img alt="" src="' + s[0] + '" style="object-position:' + s[2] + '"><span class="bar"></span></a>'; }).join('') + '</section>');
    container.insertBefore(hero, heroBlock); heroBlock.style.display = 'none';
    (function () {
      var sl = [].slice.call(hero.querySelectorAll('.sl')), cur = 0, timer;
      function size() { var w = hero.clientWidth - 24 - 20; hero.style.setProperty('--ow', (w * 6 / 8) + 'px'); }
      size(); window.addEventListener('resize', size);
      function go(n) { if (n === cur) return; sl[cur].classList.remove('on'); sl[n].classList.add('on'); cur = n; }
      function start() { clearInterval(timer); timer = setInterval(function () { if (!vis(hero)) return; go((cur + 1) % sl.length); }, 4000); }
      sl.forEach(function (s, i) {
        s.addEventListener('mouseenter', function () { clearInterval(timer); go(i); });
        s.addEventListener('click', function (e) {
          if (i !== cur) { e.preventDefault(); go(i); start(); return; }
          if (i === 0) { var c = document.getElementById('pb-chips'); if (c) { e.preventDefault(); c.scrollIntoView({ behavior: 'smooth' }); } }
        });
      });
      hero.addEventListener('mouseleave', start); start();
    })();

    /* 4) شعرك يعاني من وش؟ */
    var head = o.head;
    var icons = {};
    if (head) {
      var probBlock = topBlock(head, container);
      probBlock.querySelectorAll('a').forEach(function (a) {
        var k = a.textContent.trim().replace(/^شعر\s*/, '').replace(/\s/g, '');
        var im = a.querySelector('img'); if (im) icons[k] = big(im.currentSrc || im.src, 160);
      });
      probBlock.style.display = 'none';
    }
    var T = [
      ['تساقط الشعر', find('vita'), 'بخاخ للفروة بالمنثول والشاي الأخضر والفيتامينات، يساعد على تقليل الدهون والشعر الساقط.'],
      ['قشرة وترسبات', find('detox'), 'شامبو وماسك بالنعناع والشاي الأخضر يزيلان القشرة والدهون وبقايا الحنة والصبغة.'],
      ['جفاف وهيشان', find('argan'), 'سيروم مركز لتغذية الشعر الجاف ومنحه لمعانًا.'],
      ['شعر مصبوغ', find('thermal'), 'بروتين حراري يفرد الشعر ويساعد على حماية لون الصبغة.'],
      ['تالف ومجعّد', find('botox'), 'بوتكس يفرد مع كثافة وحجم للشعر التالف والمجعّد.']
    ].filter(function (t) { return t[1]; });
    function iconFor(label) {
      var k = label.replace(/^شعر\s*/, '').replace(/\s/g, '');
      if (icons[k]) return icons[k];
      var m = Object.keys(icons).find(function (x) { return x.indexOf(k.slice(0, 4)) > -1; });
      return m ? icons[m] : '';
    }
    var chips = el('<section id="pb-chips"><h2>شعرك يعاني من وش؟</h2><div class="sub">اختاري مشكلتك ويظهر لك الحل</div><div class="row"></div>' +
      '<div class="panel"><div class="im"><img alt=""></div><div class="tx"><h3></h3><p></p><ol class="steps"></ol><a class="pb-btn" href="#">شوفي المنتج</a></div></div></section>');
    var row = chips.querySelector('.row'), panel = chips.querySelector('.panel');
    T.forEach(function (t, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'chip' + (i ? '' : ' on');
      var ic = iconFor(t[0]); if (ic) { var im = document.createElement('img'); im.src = ic; im.alt = ''; b.appendChild(im); }
      b.appendChild(document.createTextNode(t[0]));
      b.onclick = function () { row.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); show(i); };
      row.appendChild(b);
    });
    var STEPS = {
      'تساقط الشعر': [['رشّي على الفروة', 'بعد غسل الشعر'], ['دلّكي بلطف', 'لتوزيع المنتج على الفروة'], ['اتركيه من غير شطف', 'وجفّفي الشعر بشكل طبيعي']],
      'قشرة وترسبات': [['الشامبو', 'دلّكي الفروة واتركيه ١٠ دقائق ثم اشطفي'], ['الماسك', 'اتركيه ٢٠ دقيقة ثم اشطفي جيدًا']],
      'جفاف وهيشان': [['ضعي بضع قطرات', 'على يديكِ وافركيهما معًا'], ['وزّعيه على الأطراف', 'على أطراف الشعر بالكامل'], ['دلّكي حتى يُمتص', 'ولا تشطفيه']],
      'شعر مصبوغ': [['ضعي البروتين', 'واتركيه من ٥٠ إلى ٦٠ دقيقة'], ['جففي بالسشوار', 'ثم مرّري المكواة حوالي ١٠ مرات']],
      'تالف ومجعّد': [['ضعي البوتكس', 'واتركيه من ٤٠ إلى ٦٠ دقيقة'], ['مرّري المكواة', 'من ٦ إلى ١٠ مرات']]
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
    function show(i) {
      var t = T[i]; panel.classList.add('sw');
      setTimeout(function () {
        panel.querySelector('img').src = t[1].img; panel.style.setProperty('--pbg', 'url("' + t[1].img + '")'); panel.querySelector('h3').textContent = t[1].title;
        panel.querySelector('p').textContent = t[2]; panel.querySelector('a').href = t[1].href; panel.classList.remove('sw'); fillSteps(t[0]);
      }, 260);
    }
    if (T.length) { container.insertBefore(chips, heroBlock); show(0); }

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
      var ba = el('<section id="pb-ba"><h2>شوفي الفرق بنفسك</h2><p class="sub">اسحبي الخط يمين ويسار</p><div class="box"><div class="im bf"></div><div class="im af"></div><span class="tag t1">قبل</span><span class="tag t2">بعد</span><div class="ln"></div><div class="hd">⇆</div><button class="eye" type="button" aria-label="شوفي الصورة بعد كاملة">' + EYE + '</button></div></section>');
      var box = ba.querySelector('.box'), af = ba.querySelector('.af'), ln = ba.querySelector('.ln'), hd = ba.querySelector('.hd');
      var mkV = function (src) { var v = document.createElement('video'); v.src = src; v.poster = src.replace(/\.mp4$/, '.jpg'); v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.preload = 'none'; return v; };
      var vB = mkV(BA_BEFORE), vA = mkV(BA_AFTER);
      ba.querySelector('.bf').appendChild(vB); af.appendChild(vA);
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) { es.forEach(function (e) { [vB, vA].forEach(function (v) { if (e.isIntersecting) { v.preload = 'auto'; var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); }); }, { threshold: .25 }).observe(ba);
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
  /* لو الثيم أعاد رسم الصفحة ومسح الأقسام، نبنيها تاني */
  var t0 = Date.now();
  var dog = setInterval(function () {
    if (Date.now() - t0 > 60000) return clearInterval(dog);
    if (building || document.getElementById('pb-acc')) return;
    ['pb-chips', 'pb-ba', 'pb-rail'].forEach(function (id) { var n = document.getElementById(id); if (n) n.remove(); });
    buildHome();
  }, 1000);
})();
