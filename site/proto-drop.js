(function(){var st=document.createElement("style");st.textContent="\n/* \u0628\u0642\u0639\u0629 \u0627\u0644\u0645\u064a\u0629 \u0641\u064a \u0627\u0644\u0634\u0631\u064a\u0637 \u0627\u0644\u0633\u0641\u0644\u064a */\n.pb-dropbar{position:relative!important;isolation:isolate}\n.pb-dropbar .pb-drop{position:absolute;top:0;left:0;z-index:0;border-radius:999px;pointer-events:none;background:radial-gradient(120% 140% at 30% 20%,#1a9aa2 0%,#02747C 55%,#015A60 100%);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.45),inset 0 -2px 6px rgba(0,0,0,.18),0 6px 16px rgba(2,116,124,.28);will-change:transform,width,height;transition:opacity .3s}\n.pb-dropbar .mobile-bottom-bar__item{position:relative;z-index:1;overflow:hidden;border-radius:999px;transition:color .35s cubic-bezier(.22,1,.36,1)!important}\n.pb-dropbar .mobile-bottom-bar__item.is-active{background:transparent!important}\n.pb-dropbar .pb-ripple{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(2,116,124,.55),rgba(2,116,124,0) 70%);pointer-events:none;z-index:-1}\n";document.head.appendChild(st);function wait(test, cb, ms) { var t0 = Date.now(); (function loop() { var r = test(); if (r) return cb(r); if (Date.now() - t0 < (ms || 90000)) setTimeout(loop, 250); })(); }  /* بقعة مية تركواز تتحرك بين أزرار الشريط السفلي (فيزياء زنبرك: الطرف اللي قدّام يسبق، والتاني يلحقه) */
  wait(function () { return document.querySelector('.mobile-bottom-bar__inner'); }, function (inner) {
    if (inner.querySelector('.pb-drop')) return;
    inner.classList.add('pb-dropbar');
    var drop = document.createElement('span'); drop.className = 'pb-drop'; inner.insertBefore(drop, inner.firstChild);
    var L = 0, R = 0, vL = 0, vR = 0, Y = 0, H = 0, ready = false, raf = 0, still = 0, peek = null, peekT = null;
    function active() { return inner.querySelector('.mobile-bottom-bar__item.is-active'); }
    function rectOf(it) { var a = inner.getBoundingClientRect(), r = it.getBoundingClientRect(); return { l: r.left - a.left, r: r.right - a.left, y: r.top - a.top, h: r.height }; }
    function target() {
      var a = active(); if (!a) return null; var t = rectOf(a);
      if (peek && peek !== a) { var p = rectOf(peek), f = .55; t = { l: t.l + (Math.min(t.l, p.l) - t.l) * f, r: t.r + (Math.max(t.r, p.r) - t.r) * f, y: t.y, h: t.h }; }
      return t;
    }
    function draw() {
      var w = Math.max(0, R - L), speed = Math.abs(vL) + Math.abs(vR);
      var sq = Math.min(.2, speed * .006);
      drop.style.width = w + 'px'; drop.style.height = H + 'px';
      drop.style.transform = 'translate3d(' + L + 'px,' + (Y + H * sq / 2) + 'px,0) scaleY(' + (1 - sq) + ')';
    }
    function step() {
      raf = 0;
      var t = target();
      if (!t) { drop.style.opacity = '0'; return; }
      drop.style.opacity = '1';
      if (!ready) { L = t.l; R = t.r; Y = t.y; H = t.h; ready = true; draw(); return; }
      var goingLeft = t.l < L - .5, goingRight = t.r > R + .5;
      var kL = goingLeft ? .16 : .075, kR = goingRight ? .16 : .075, damp = .7;
      vL = (vL + (t.l - L) * kL) * damp; vR = (vR + (t.r - R) * kR) * damp;
      L += vL; R += vR; Y += (t.y - Y) * .3; H += (t.h - H) * .3;
      draw();
      var moving = Math.abs(vL) + Math.abs(vR) > .05 || Math.abs(t.l - L) > .3 || Math.abs(t.r - R) > .3;
      still = moving ? 0 : still + 1;
      if (still < 20) raf = requestAnimationFrame(step); else { L = t.l; R = t.r; vL = vR = 0; draw(); }
    }
    function kick() { still = 0; if (!raf) raf = requestAnimationFrame(step); }
    function ripple(it, e) {
      var r = it.getBoundingClientRect(), s = document.createElement('span'), d = Math.max(r.width, r.height) * 2.2;
      s.className = 'pb-ripple'; s.style.width = s.style.height = d + 'px';
      s.style.left = (e.clientX - r.left - d / 2) + 'px'; s.style.top = (e.clientY - r.top - d / 2) + 'px';
      it.appendChild(s);
      s.animate([{ transform: 'scale(0)', opacity: .45 }, { transform: 'scale(1)', opacity: 0 }], { duration: 700, easing: 'cubic-bezier(.22,1,.36,1)' }).onfinish = function () { s.remove(); };
    }
    inner.addEventListener('pointerdown', function (e) {
      var it = e.target.closest('.mobile-bottom-bar__item'); if (!it) return;
      ripple(it, e);
      if (it === active()) return;
      /* البقعة تمد ناحية الزرار؛ لو ما بقاش هو النشط (بحث/حساب/قائمة) ترجع مكانها بنعومة */
      peek = it; kick(); clearTimeout(peekT);
      peekT = setTimeout(function () { peek = null; kick(); }, 260);
    }, { passive: true });
    new MutationObserver(function () { peek = null; kick(); }).observe(inner, { subtree: true, attributes: true, attributeFilter: ['class'] });
    if ('ResizeObserver' in window) { var ro = new ResizeObserver(kick); ro.observe(inner); [].forEach.call(inner.querySelectorAll('.mobile-bottom-bar__item'), function (i) { ro.observe(i); }); }
    addEventListener('resize', kick);
    kick(); setTimeout(kick, 600);
  });
})();