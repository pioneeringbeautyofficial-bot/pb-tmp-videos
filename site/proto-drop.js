(function(){var st=document.createElement("style");st.textContent="\n/* \u0628\u0642\u0639\u0629 \u0627\u0644\u0645\u064a\u0629 \u0641\u064a \u0627\u0644\u0634\u0631\u064a\u0637 \u0627\u0644\u0633\u0641\u0644\u064a */\n.pb-dropbar{position:relative!important;isolation:isolate}\n.pb-dropbar .pb-drop{position:absolute;top:0;left:0;z-index:0;border-radius:999px;pointer-events:none;background:radial-gradient(120% 140% at 30% 20%,#1a9aa2 0%,#02747C 55%,#015A60 100%);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.45),inset 0 -2px 6px rgba(0,0,0,.18),0 6px 16px rgba(2,116,124,.28);will-change:transform,width,height;transition:opacity .3s}\n.pb-dropbar .mobile-bottom-bar__item{position:relative;z-index:1;overflow:hidden;border-radius:999px;transition:color .35s cubic-bezier(.22,1,.36,1)!important}\n.pb-dropbar .mobile-bottom-bar__item.is-active{background:transparent!important}\n.pb-dropbar .pb-ripple{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(2,116,124,.55),rgba(2,116,124,0) 70%);pointer-events:none;z-index:-1}\n";document.head.appendChild(st);function wait(test, cb, ms) { var t0 = Date.now(); (function loop() { var r = test(); if (r) return cb(r); if (Date.now() - t0 < (ms || 90000)) setTimeout(loop, 250); })(); }  /* بقعة مية تركواز تتحرك بين أزرار الشريط السفلي */
  wait(function () { return document.querySelector('.mobile-bottom-bar__inner'); }, function (inner) {
    if (inner.querySelector('.pb-drop')) return;
    inner.classList.add('pb-dropbar');
    var drop = document.createElement('span'); drop.className = 'pb-drop'; inner.insertBefore(drop, inner.firstChild);
    var cur = null, anim = null, pressT = null;
    function items() { return [].slice.call(inner.querySelectorAll('.mobile-bottom-bar__item')); }
    function rectOf(it) { var a = inner.getBoundingClientRect(), r = it.getBoundingClientRect(); return { x: r.left - a.left, y: r.top - a.top, w: r.width, h: r.height }; }
    function set(r) { drop.style.width = r.w + 'px'; drop.style.height = r.h + 'px'; drop.style.transform = 'translate3d(' + r.x + 'px,' + r.y + 'px,0)'; }
    function frame(r, sx, sy) { return { width: r.w + 'px', height: r.h + 'px', transform: 'translate3d(' + r.x + 'px,' + r.y + 'px,0) scale(' + (sx || 1) + ',' + (sy || 1) + ')' }; }
    function active() { return inner.querySelector('.mobile-bottom-bar__item.is-active'); }
    /* حركة سائلة: تتمدد ناحية الهدف، تترقق، وبعدين ترتد مكانها */
    function flow(from, to, back) {
      if (anim) anim.cancel();
      var l = Math.min(from.x, to.x), rr = Math.max(from.x + from.w, to.x + to.w);
      var mid = { x: l, y: to.y + to.h * .09, w: rr - l, h: to.h * .82 };
      var kf = back
        ? [frame(from), frame({ x: Math.min(from.x, to.x + to.w * .35), y: from.y + from.h * .06, w: Math.abs(to.x - from.x) * .35 + from.w, h: from.h * .88 }), frame(from, 1.03, .97), frame(from)]
        : [frame(from), frame(mid), frame(to, 1.06, .92), frame(to, .98, 1.03), frame(to)];
      anim = drop.animate(kf, { duration: back ? 520 : 720, easing: 'cubic-bezier(.22,1,.36,1)' });
      anim.onfinish = function () { set(back ? from : to); anim = null; };
      set(back ? from : to);
    }
    function ripple(it, e) {
      var r = it.getBoundingClientRect(), s = document.createElement('span'), d = Math.max(r.width, r.height) * 2.2;
      s.className = 'pb-ripple'; s.style.width = s.style.height = d + 'px';
      s.style.left = ((e && e.clientX ? e.clientX : r.left + r.width / 2) - r.left - d / 2) + 'px';
      s.style.top = ((e && e.clientY ? e.clientY : r.top + r.height / 2) - r.top - d / 2) + 'px';
      it.appendChild(s); s.animate([{ transform: 'scale(0)', opacity: .38 }, { transform: 'scale(1)', opacity: 0 }], { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)' }).onfinish = function () { s.remove(); };
    }
    function sync(animate) {
      var a = active();
      if (!a) { drop.style.opacity = '0'; cur = null; return; }
      drop.style.opacity = '1';
      var to = rectOf(a);
      if (animate && cur && cur.el !== a) flow(cur.r, to); else if (!anim) set(to);
      cur = { el: a, r: to };
    }
    inner.addEventListener('pointerdown', function (e) {
      var it = e.target.closest('.mobile-bottom-bar__item'); if (!it) return;
      ripple(it, e);
      if (!cur || it === cur.el) return;
      var from = cur.r, el = cur.el;
      clearTimeout(pressT);
      /* لو الزرار ما بقاش هو النشط (زي البحث أو الحساب)، البقعة تمد ناحيته وترجع */
      pressT = setTimeout(function () { if (active() === el) flow(from, rectOf(it), true); }, 220);
    }, { passive: true });
    new MutationObserver(function () { requestAnimationFrame(function () { clearTimeout(pressT); sync(true); }); })
      .observe(inner, { subtree: true, attributes: true, attributeFilter: ['class'] });
    if ('ResizeObserver' in window) new ResizeObserver(function () { if (!anim) sync(false); }).observe(inner);
    setTimeout(function () { sync(false); }, 50); setTimeout(function () { sync(false); }, 600);
    addEventListener('resize', function () { sync(false); });
  });
})();