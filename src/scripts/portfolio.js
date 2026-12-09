// Portfolio download page: choose and order pieces, then print / save as PDF.
// Choices are kept in this browser only (localStorage). Nothing is sent anywhere.
const KEY = 'curio-portfolio-v1';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const list = $('[data-pf-pick]');
const grid = $('[data-pf-grid]');
if (list && grid) {
  const ids = $$('li', list).map((li) => li.dataset.id);
  const known = new Set(ids);
  const defaults = () => ({ order: [...ids], on: $$('[data-pf-check]', list).filter((c) => c.dataset.default === '1').map((c) => c.value) });

  const load = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!s || !Array.isArray(s.order) || !Array.isArray(s.on)) return defaults();
      const order = s.order.filter((id) => typeof id === 'string' && known.has(id));
      ids.forEach((id) => { if (!order.includes(id)) order.push(id); }); // new artworks go at the end
      return { order, on: s.on.filter((id) => known.has(id)) };
    } catch { return defaults(); }
  };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode: fine */ } };

  let state = load();

  const render = () => {
    const on = new Set(state.on);
    state.order.forEach((id) => {
      const li = list.querySelector(`li[data-id="${CSS.escape(id)}"]`);
      const fig = grid.querySelector(`[data-piece="${CSS.escape(id)}"]`);
      if (li) { list.appendChild(li); $('[data-pf-check]', li).checked = on.has(id); li.classList.toggle('off', !on.has(id)); }
      if (fig) { grid.appendChild(fig); fig.hidden = !on.has(id); }
    });
    const n = state.order.filter((id) => on.has(id)).length;
    $('[data-pf-count]').textContent = String(n);
    const empty = $('[data-pf-empty]'); if (empty) empty.hidden = n > 0;
  };

  list.addEventListener('change', (e) => {
    const c = e.target.closest('[data-pf-check]'); if (!c) return;
    const on = new Set(state.on); c.checked ? on.add(c.value) : on.delete(c.value);
    state.on = state.order.filter((id) => on.has(id)); save(); render();
  });
  list.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pf-up],[data-pf-down]'); if (!b) return;
    const id = b.closest('li').dataset.id, i = state.order.indexOf(id), j = i + (b.matches('[data-pf-up]') ? -1 : 1);
    if (j < 0 || j >= state.order.length) return;
    [state.order[i], state.order[j]] = [state.order[j], state.order[i]];
    save(); render(); b.focus();
  });
  $('[data-pf-all]')?.addEventListener('click', () => { state.on = [...state.order]; save(); render(); });
  $('[data-pf-none]')?.addEventListener('click', () => { state.on = []; save(); render(); });
  $('[data-pf-reset]')?.addEventListener('click', () => { state = defaults(); save(); render(); });
  render();
}

$('[data-pf-print]')?.addEventListener('click', () => window.print());
