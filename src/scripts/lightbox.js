// Accessible photo lightbox: native <dialog> (focus trapped, Esc closes), arrows/swipe to move, fixed-size stage.
const dlg = document.querySelector('dialog.lightbox');
if (dlg) {
  const items = [...document.querySelectorAll('[data-lb]')];
  const img = dlg.querySelector('.lb-img'), cap = dlg.querySelector('.lb-cap'), count = dlg.querySelector('.lb-count');
  const prev = dlg.querySelector('.lb-prev'), next = dlg.querySelector('.lb-next');
  let i = 0, opener = null;
  const show = (n) => {
    i = (n + items.length) % items.length;
    const it = items[i];
    img.src = it.dataset.full; img.alt = it.dataset.cap || it.querySelector('img')?.alt || '';
    cap.textContent = it.dataset.cap || ''; cap.hidden = !it.dataset.cap;
    count.textContent = items.length > 1 ? `${i + 1} / ${items.length}` : '';
    prev.hidden = next.hidden = items.length < 2;
  };
  items.forEach((b, n) => b.addEventListener('click', () => { opener = b; show(n); dlg.showModal(); document.body.style.overflow = 'hidden'; dlg.querySelector('.lb-close').focus(); }));
  const close = () => dlg.close();
  dlg.addEventListener('close', () => { document.body.style.overflow = ''; opener?.focus(); });
  dlg.querySelector('.lb-close').addEventListener('click', close);
  prev.addEventListener('click', () => show(i - 1));
  next.addEventListener('click', () => show(i + 1));
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(i - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(i + 1); }
  });
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.classList.contains('lb-stage')) close(); });
  let x0 = null;
  dlg.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); });
}
