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
