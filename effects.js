/* Shanti Guru Foods — motion layer. Independent of app.js; safe to remove. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---- Scroll progress bar + header shadow ---- */
  const bar = $('.scroll-progress');
  const header = $('.site-header');
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
      if (header) header.classList.toggle('scrolled', scrollY > 8);
      ticking = false;
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Scroll reveal with sibling stagger ---- */
  const revealSelectors = [
    '.benefit', '.section-heading', '.shop-toolbar', '.product-card', '.category-copy', '.category-card',
    '.story-visual', '.story-content', '.timeline-item', '.values-intro', '.values-list > div',
    '.process-step', '.trade-grid > div', '.trade-points > div', '.governance-grid > div',
    '.committee-grid > div', '.investor-inner > div', '.investor-facts > *', '.contact-copy', '.contact-form'
  ];
  const targets = $$(revealSelectors.join(','));
  targets.forEach(el => el.setAttribute('data-reveal', ''));
  targets.forEach(el => {
    const sibs = [...el.parentElement.children].filter(c => c.hasAttribute('data-reveal'));
    el.style.setProperty('--i', sibs.indexOf(el));
  });
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('in');
        io.unobserve(el);
        // Hand the element back to its normal CSS (hover transitions etc.) once settled
        setTimeout(() => { el.removeAttribute('data-reveal'); el.classList.remove('in'); }, 1500);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(el => io.observe(el));
  } else {
    targets.forEach(el => el.removeAttribute('data-reveal'));
  }

  /* ---- Hero: parallax + spotlight ---- */
  const hero = $('.hero');
  const art = $('.hero-art');
  if (hero && art) {
    const spot = document.createElement('div');
    spot.className = 'hero-spot';
    spot.setAttribute('aria-hidden', 'true');
    hero.insertBefore(spot, $('.hero-grain', hero)?.nextSibling || hero.firstChild);

    if (fine && !reduce) {
      let tx = 0, ty = 0, cx = 0, cy = 0, running = false;
      const loop = () => {
        cx += (tx - cx) * 0.08;
        cy += (ty - cy) * 0.08;
        art.style.setProperty('--mx', cx.toFixed(3));
        art.style.setProperty('--my', cy.toFixed(3));
        if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) requestAnimationFrame(loop);
        else running = false;
      };
      const kick = () => { if (!running) { running = true; requestAnimationFrame(loop); } };
      hero.addEventListener('pointermove', e => {
        const r = hero.getBoundingClientRect();
        tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
        spot.style.setProperty('--sx', `${e.clientX - r.left}px`);
        spot.style.setProperty('--sy', `${e.clientY - r.top}px`);
        kick();
      });
      hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; kick(); });
    }
  }

  /* ---- Hero: drifting lime motes (canvas) ---- */
  if (hero && !reduce) {
    const canvas = document.createElement('canvas');
    canvas.className = 'hero-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    hero.insertBefore(canvas, $('.hero-spot', hero));
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, motes = [], visible = true, raf = 0;
    const rand = (a, b) => a + Math.random() * (b - a);
    const make = (initial) => ({
      x: rand(0, w), y: initial ? rand(0, h) : h + 10,
      r: rand(1, 3), vy: -rand(0.12, 0.42), vx: rand(-0.08, 0.08),
      ph: rand(0, 6.28), a: rand(0.2, 0.6)
    });
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = hero.clientWidth; h = hero.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(Math.max(w / 30, 16), 46));
      motes = Array.from({ length: n }, () => make(true));
    };
    const frame = t => {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.y += m.vy;
        m.x += m.vx + Math.sin(t * 0.001 + m.ph) * 0.14;
        if (m.y < -10) Object.assign(m, make(false), { x: rand(0, w) });
        ctx.beginPath(); ctx.arc(m.x, m.y, m.r * 3, 0, 6.283); ctx.fillStyle = `rgba(214,237,131,${m.a * 0.12})`; ctx.fill();
        ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, 6.283); ctx.fillStyle = `rgba(214,237,131,${m.a})`; ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    resize();
    new ResizeObserver(resize).observe(hero);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }).observe(hero);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    start();
  }

  /* ---- Count-up on "Since 2010" ---- */
  if (!reduce) {
    $$('[data-count]').forEach(el => {
      const to = +el.dataset.count, from = +el.dataset.from || 0;
      const t0 = performance.now() + 900, dur = 1500;
      el.textContent = from;
      const tick = t => {
        const p = Math.min(Math.max((t - t0) / dur, 0), 1);
        el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  /* ---- Product card tilt + glare, magnetic buttons (mouse only) ---- */
  if (fine && !reduce) {
    $$('.product-card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--ry', `${((x - 0.5) * 9).toFixed(2)}deg`);
        card.style.setProperty('--rx', `${((0.5 - y) * 7).toFixed(2)}deg`);
        card.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
        card.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
      });
      card.addEventListener('pointerleave', () => {
        ['--rx', '--ry', '--gx', '--gy'].forEach(p => card.style.removeProperty(p));
      });
    });
    $$('.btn:not([disabled])').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        btn.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.28}px`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.translate = ''; });
    });
  }
})();
