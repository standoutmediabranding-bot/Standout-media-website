/* Micro animations for the Home page. Does nothing if the visitor prefers reduced motion. */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* 1. scroll progress bar + hero picture drift */
  const bar = document.createElement('div');
  bar.id = 'm-progress';
  document.body.appendChild(bar);
  const heroPanel = document.querySelector('#hero .hero-img-panel');
  const wide = matchMedia('(min-width: 901px)');
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(scrollY / max, 1) : 0) + ')';
    if (heroPanel && wide.matches && scrollY < innerHeight * 1.2) heroPanel.style.transform = 'translateY(' + (scrollY * 0.07).toFixed(1) + 'px)';
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 2. section headings: wrap each word so it can rise in when scrolled into view */
  const heads = document.querySelectorAll('h2.display');
  if (heads.length && 'IntersectionObserver' in window) {
    const wrap = function (node, counter) {
      Array.from(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const s = document.createElement('span');
            s.className = 'm-hw';
            s.style.setProperty('--i', counter.i++);
            s.textContent = part;
            frag.appendChild(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') {
          wrap(n, counter);
        }
      });
    };
    heads.forEach(function (h) { wrap(h, { i: 0 }); });
    document.documentElement.classList.add('m-ready');
    const io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('m-hon');
        io.unobserve(e.target);
      });
    }, { threshold: 0.3 });
    heads.forEach(function (h) { io.observe(h); });
  }
})();

/* service cards: play the entrance when scrolled into view, spotlight + parallax follow the pointer */
(function () {
  const cards = document.querySelectorAll('.service-card');
  if (!cards.length) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('m-ready');
  const io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      const i = Array.prototype.indexOf.call(cards, e.target);
      setTimeout(function () { e.target.classList.add('sc-in'); }, i * 140);
      io.unobserve(e.target);
    });
  }, { threshold: 0.25 });
  cards.forEach(function (c) {
    io.observe(c);
    c.addEventListener('mousemove', function (e) {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      c.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      c.style.setProperty('--px', ((0.5 - x) * 16).toFixed(1) + 'px');
      c.style.setProperty('--py', ((0.5 - y) * 10).toFixed(1) + 'px');
    });
    c.addEventListener('mouseleave', function () { c.style.removeProperty('--px'); c.style.removeProperty('--py'); });
  });
})();

/* "Three steps" cards: play the entrance in order, spotlight + parallax follow the pointer */
(function () {
  const steps = document.querySelectorAll('#how .step');
  if (!steps.length) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('m-ready');
  const io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      const i = Array.prototype.indexOf.call(steps, e.target);
      setTimeout(function () { e.target.classList.add('hs-in'); }, i * 220);
      io.unobserve(e.target);
    });
  }, { threshold: 0.25 });
  steps.forEach(function (c) {
    io.observe(c);
    c.addEventListener('mousemove', function (e) {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      c.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      c.style.setProperty('--px', ((0.5 - x) * 14).toFixed(1) + 'px');
      c.style.setProperty('--py', ((0.5 - y) * 8).toFixed(1) + 'px');
    });
    c.addEventListener('mouseleave', function () { c.style.removeProperty('--px'); c.style.removeProperty('--py'); });
  });
})();

/* hero: place a pulsing glow on the figure (position follows the picture as it scales and crops) */
(function () {
  const panel = document.querySelector('#hero .hero-img-panel');
  const img = panel && panel.querySelector('.hero-img');
  if (!img) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const FX = 0.5, FY = 0.64;   // where the glowing figure sits inside the picture (0 to 1)
  const glow = document.createElement('div'); glow.className = 'hero-glow';
  const r1 = document.createElement('div'); r1.className = 'hero-glow ring';
  const r2 = document.createElement('div'); r2.className = 'hero-glow ring r2';
  [glow, r1, r2].forEach(function (g) { panel.appendChild(g); });
  function place() {
    const W = panel.clientWidth, H = panel.clientHeight, nw = img.naturalWidth, nh = img.naturalHeight;
    if (!nw || !W) return;
    const s = Math.max(W / nw, H / nh);              // object-fit: cover
    const dw = nw * s, dh = nh * s;
    const ox = (W - dw) * 0.5, oy = 0;               // object-position: 50% 0%
    const x = ox + dw * FX, y = oy + dh * FY, d = dh * 0.5;
    [glow, r1, r2].forEach(function (g, i) {
      const sz = i ? d * 0.9 : d * 1.1;
      g.style.left = x + 'px'; g.style.top = y + 'px'; g.style.width = sz + 'px'; g.style.height = sz + 'px';
    });
  }
  if (img.complete) place(); else img.addEventListener('load', place);
  addEventListener('resize', place);
})();
