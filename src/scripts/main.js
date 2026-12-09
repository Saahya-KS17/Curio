// Curio client script: vanilla JS, no dependencies, no inline scripts. Nothing here stores or sends data.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clean = (v, max = 500) => String(v ?? '').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim().slice(0, max);

/* ── filters (Work page): chips + search; the chosen medium lives in the URL so a filtered view can be shared ── */
$$('[data-filter-group]').forEach((group) => {
  const tabs = $$('[data-filter]', group), items = $$('[data-medium]', group), search = $('[data-filter-search]', group), empty = $('[data-empty]', group);
  let active = 'all';
  const apply = () => {
    const q = search ? clean(search.value, 60).toLowerCase() : ''; let shown = 0;
    items.forEach((it) => { const ok = (active === 'all' || it.dataset.medium === active) && (!q || (it.dataset.text || '').includes(q)); it.hidden = !ok; if (ok) shown++; });
    if (empty) empty.hidden = shown > 0;
    tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.filter === active)));
  };
  const sync = () => history.replaceState(null, '', location.pathname + (active !== 'all' ? '?medium=' + encodeURIComponent(active) : ''));
  tabs.forEach((t) => t.addEventListener('click', () => { active = t.dataset.filter; apply(); sync(); }));
  if (search) search.addEventListener('input', apply);
  const m = new URLSearchParams(location.search).get('medium');
  if (tabs.some((t) => t.dataset.filter === m)) active = m;
  apply();
});

/* ── "Ask about this piece": copy a ready-made message so the visitor can paste it into the Instagram DM (Instagram can't prefill messages) ── */
$$('[data-copy]').forEach((a) => a.addEventListener('click', () => {
  const t = clean(a.dataset.copy, 400);
  if (t && navigator.clipboard) navigator.clipboard.writeText(t).catch(() => {});
}));

/* ── contact: compose a WhatsApp message from name + message (nothing is stored or sent anywhere else) ── */
$$('[data-wa-form]').forEach((form) => {
  const err = $('[data-error]', form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = clean(form.elements.name.value, 60), msg = clean(form.elements.message.value, 800);
    const number = String(form.dataset.number || '').replace(/\D/g, '');
    if (!name || !msg) { err.textContent = form.dataset.errorText || '!'; err.hidden = false; return; }
    err.hidden = true;
    const url = `https://wa.me/${number}?text=${encodeURIComponent(`Hi Curio! I'm ${name}.\n\n${msg}`)}`;
    window.open(url, '_blank', 'noopener');
  });
});

/* ── dormant shop (order slip): compiled out unless features.shop is true ── */
if (__SHOP__) import('../features/shop/shop.js');
