/* Micro animations for the portfolio page. Does nothing if the visitor prefers reduced motion. */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* 1. scroll progress bar */
  const bar = document.createElement('div');
  bar.id = 'm-progress';
  document.body.appendChild(bar);
  const hero = document.querySelector('.port-hero-right img');
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(scrollY / max, 1) : 0) + ')';
    if (hero && scrollY < innerHeight * 1.2) hero.style.transform = 'translateY(' + (scrollY * 0.08).toFixed(1) + 'px)';
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 2. hero headline: wrap each word so it can rise in */
  const h1 = document.querySelector('.port-hero-headline');
  if (h1) {
    let i = 0;
    const wrap = function (node) {
      Array.from(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const s = document.createElement('span');
            s.className = 'm-w';
            s.style.setProperty('--i', i++);
            s.textContent = part;
            frag.appendChild(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') {
          wrap(n);
        }
      });
    };
    wrap(h1);
  }

  /* 3. client blocks: staggered entrance + number count-up */
  const blocks = document.querySelectorAll('.cl-wb');
  if (blocks.length) {
    document.documentElement.classList.add('m-ready');

    const countUp = function (el) {
      const txt = el.textContent.trim();
      const m = txt.match(/^([^\d]*)([\d][\d,]*\.?\d*)(.*)$/);
      if (!m) return;
      const target = parseFloat(m[2].replace(/,/g, ''));
      if (!isFinite(target)) return;
      const dec = (m[2].split('.')[1] || '').length;
      const start = performance.now(), dur = 1400;
      (function tick(now) {
        const t = Math.min((now - start) / dur, 1), e = 1 - Math.pow(1 - t, 3);
        el.textContent = m[1] + (target * e).toFixed(dec) + m[3];
        if (t < 1) requestAnimationFrame(tick); else el.textContent = txt;
      })(start);
    };

    const io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        const blk = e.target;
        blk.querySelectorAll('.cl-profile, .cl-stat, .cl-card').forEach(function (el, k) {
          el.style.setProperty('--d', (k * 0.09) + 's');
          setTimeout(function () { el.style.removeProperty('--d'); }, 1800);
        });
        blk.classList.add('m-on');
        blk.querySelectorAll('.cl-stat b').forEach(countUp);
        io.unobserve(blk);
      });
    }, { threshold: 0.18 });
    blocks.forEach(function (b) { io.observe(b); });
  }

  /* 4. video frames tilt toward the pointer */
  document.querySelectorAll('.cl-card').forEach(function (card) {
    const th = card.querySelector('.cl-thumb');
    if (!th) return;
    card.addEventListener('mousemove', function (e) {
      const r = th.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      th.style.transform = 'perspective(800px) rotateY(' + (x * 8).toFixed(2) + 'deg) rotateX(' + (-y * 8).toFixed(2) + 'deg) translateY(-4px)';
    });
    card.addEventListener('mouseleave', function () { th.style.transform = ''; });
  });
})();
