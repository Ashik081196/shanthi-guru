/* Hero v2: mouse + scroll parallax for the floating products. */
(() => {
  const hx = document.querySelector('.hx');
  if (!hx || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let tx = 0, ty = 0, cx = 0, cy = 0, running = false;

  const loop = () => {
    cx += (tx - cx) * 0.07;
    cy += (ty - cy) * 0.07;
    hx.style.setProperty('--mx', cx.toFixed(3));
    hx.style.setProperty('--my', cy.toFixed(3));
    if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) requestAnimationFrame(loop);
    else running = false;
  };
  const kick = () => { if (!running) { running = true; requestAnimationFrame(loop); } };

  if (fine) {
    hx.addEventListener('pointermove', e => {
      const r = hx.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      kick();
    });
    hx.addEventListener('pointerleave', () => { tx = 0; ty = 0; kick(); });
  }

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = Math.min(Math.max(-hx.getBoundingClientRect().top, 0), hx.offsetHeight);
      hx.style.setProperty('--sy', y.toFixed(0));
      ticking = false;
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
