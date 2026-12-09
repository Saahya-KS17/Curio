// Curio client script — vanilla JS, no dependencies, no inline scripts needed.
import { motionOn, toast, sfx, isSoundOn, setSound, restoreSound } from './core.js';
import { initScenes } from './scenes.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const inr = (n) => '₹' + new Intl.NumberFormat('en-IN').format(n);
const pageStart = Date.now();

/* ── input hygiene: strip control characters, trim, length-limit ── */
const clean = (v, max = 500) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E]/g, '').trim().slice(0, max);
const isEmail = (v) => /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(v);

const cfg = (() => {
  try { const c = JSON.parse($('#curio-config').textContent); return { contact: c.contact || {}, formKey: clean(c.formKey, 80), upiNote: clean(c.upiNote, 200) }; }
  catch { return { contact: {}, formKey: '', upiNote: '' }; }
})();

/* ── toggles: motion / theme / sound (there can be several buttons for each) ── */
function paintToggles() {
  const m = motionOn(), night = document.documentElement.dataset.theme === 'night', s = isSoundOn();
  $$('[data-toggle="motion"]').forEach((b) => { b.setAttribute('aria-pressed', String(m)); b.setAttribute('aria-label', m ? 'Motion on (click to turn off)' : 'Motion off (click to turn on)'); const t = $('[data-motion-text]', b); if (t) t.textContent = m ? 'Motion on' : 'Motion off'; });
  $$('[data-toggle="theme"]').forEach((b) => { b.setAttribute('aria-label', night ? 'Switch to day' : 'Switch to night'); const i = $('[data-theme-icon]', b), t = $('[data-theme-text]', b); if (i) i.textContent = night ? '☾' : '☀'; if (t) t.textContent = night ? 'Night' : 'Day'; });
  $$('[data-toggle="sound"]').forEach((b) => { b.setAttribute('aria-pressed', String(s)); b.setAttribute('aria-label', s ? 'Sound on (click to turn off)' : 'Sound off (click to turn on)'); const i = $('[data-sound-icon]', b), t = $('[data-sound-text]', b); if (i) i.textContent = s ? '🔊' : '🔇'; if (t) t.textContent = s ? 'Sound on' : 'Sound off'; });
}
const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-toggle]'); if (!b) return;
  const kind = b.dataset.toggle, d = document.documentElement;
  if (kind === 'motion') { d.dataset.motion = motionOn() ? 'off' : 'on'; save('curio-motion', d.dataset.motion); }
  if (kind === 'theme') { d.dataset.theme = d.dataset.theme === 'night' ? 'day' : 'night'; save('curio-theme', d.dataset.theme); }
  if (kind === 'sound') await setSound(!isSoundOn());
  paintToggles();
});

/* ── dialogs: order slip, search, key rack ── */
let lastFocus = null;
const dialogIds = ['order-slip', 'search-overlay', 'keyrack'];
function openDialog(el, focusEl) {
  lastFocus = document.activeElement;
  el.hidden = false; $('#scrim').hidden = el.id !== 'order-slip';
  document.body.style.overflow = 'hidden';
  (focusEl || el).focus();
  if (el.id === 'keyrack') $('#key-btn').setAttribute('aria-expanded', 'true');
}
function closeDialogs() {
  dialogIds.forEach((id) => { const e = document.getElementById(id); if (e) e.hidden = true; });
  $('#scrim').hidden = true; document.body.style.overflow = '';
  $('#key-btn').setAttribute('aria-expanded', 'false');
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}
document.addEventListener('keydown', (e) => {
  const open = dialogIds.map((id) => document.getElementById(id)).find((d) => d && !d.hidden);
  if (!open) return;
  if (e.key === 'Escape') { closeDialogs(); return; }
  if (open.id === 'keyrack' && e.key.startsWith('Arrow')) {
    const keys = $$('[data-key]', open); const i = keys.indexOf(document.activeElement);
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 3, ArrowUp: -3 }[e.key];
    e.preventDefault();
    const next = i < 0 ? 0 : (i + step + keys.length) % keys.length;
    keys[next].focus(); return;
  }
  if (e.key === 'Tab') {
    const f = $$('button:not([hidden]), a[href], input:not(.hp input), textarea, select', open).filter((x) => !x.disabled && x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === open)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
$('#scrim').addEventListener('click', closeDialogs);
$('#slip-close').addEventListener('click', closeDialogs);
$('#search-close').addEventListener('click', closeDialogs);
$('#rack-close').addEventListener('click', closeDialogs);
$('#search-overlay').addEventListener('click', (e) => { if (e.target.id === 'search-overlay') closeDialogs(); });
$('#keyrack').addEventListener('click', (e) => { if (e.target.id === 'keyrack') closeDialogs(); });
$('#key-btn').addEventListener('click', () => { sfx('page'); openDialog($('#keyrack'), $('[data-key]')); });
// key tags: jiggle, then go
$('#keyrack').addEventListener('click', (e) => {
  const a = e.target.closest('[data-key]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
  e.preventDefault(); a.classList.add('jiggle'); sfx('page');
  setTimeout(() => { location.href = a.getAttribute('href'); }, motionOn() ? 380 : 0);
});

/* ── order slip (cart) with defensive parsing ── */
const KEY = 'curio-slip', MAX_ITEMS = 30;
function sanitizeItem(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const price = Number(raw.price), qty = Math.trunc(Number(raw.qty));
  const url = typeof raw.url === 'string' && /^\/[^/\\]/.test(raw.url) ? raw.url.replace(/^\/portfolio\//, '/work/').slice(0, 200) : '/';
  if (!Number.isFinite(price) || price < 0 || price > 1000000 || !Number.isFinite(qty) || qty < 1 || qty > 10) return null;
  const id = clean(raw.id, 80), title = clean(raw.title, 120);
  if (!id || !title) return null;
  return { id, title, price, medium: clean(raw.medium, 40), url, type: raw.type === 'workshop' ? 'workshop' : 'artwork', qty };
}
const load = () => {
  try {
    const arr = JSON.parse(localStorage.getItem(KEY));
    if (!Array.isArray(arr)) return [];
    return arr.slice(0, MAX_ITEMS).map(sanitizeItem).filter(Boolean);
  } catch { return []; }
};
const store = (items) => { try { localStorage.setItem(KEY, JSON.stringify(items.slice(0, MAX_ITEMS))); } catch {} render(); };
const total = (items) => items.reduce((s, i) => s + i.price * i.qty, 0);

function render() {
  const items = load();
  const n = items.reduce((s, i) => s + i.qty, 0);
  $('#bag-count').textContent = n; $('#bag-count').hidden = n === 0;
  $('#fab-count').textContent = n; $('#fab-slip').hidden = n === 0;
  $('#slip-empty').hidden = n > 0; $('#slip-body').hidden = n === 0;
  $('#slip-date').textContent = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const ul = $('#slip-items'); ul.textContent = '';
  items.forEach((it, idx) => {
    const li = document.createElement('li');
    const t = document.createElement('div'); t.className = 't';
    const a = document.createElement('a'); a.href = it.url; a.textContent = it.title;
    const sm = document.createElement('small'); sm.textContent = it.type === 'workshop' ? 'Workshop seat' : it.medium;
    t.append(a, sm);
    const p = document.createElement('div'); p.className = 'p'; p.textContent = inr(it.price * it.qty);
    li.append(t, p);
    const q = document.createElement('div'); q.className = 'q';
    if (it.type === 'workshop') {
      const minus = Object.assign(document.createElement('button'), { type: 'button', textContent: '−' }); minus.setAttribute('aria-label', 'Fewer seats');
      const plus = Object.assign(document.createElement('button'), { type: 'button', textContent: '+' }); plus.setAttribute('aria-label', 'More seats');
      minus.onclick = () => { const l = load(); l[idx].qty = Math.max(1, l[idx].qty - 1); store(l); };
      plus.onclick = () => { const l = load(); l[idx].qty = Math.min(10, l[idx].qty + 1); store(l); };
      q.append(minus, Object.assign(document.createElement('span'), { textContent: `${it.qty} seat${it.qty > 1 ? 's' : ''}` }), plus);
    }
    const rm = Object.assign(document.createElement('button'), { type: 'button', className: 'link-btn rm', textContent: 'Remove' });
    rm.onclick = () => { const l = load(); l.splice(idx, 1); store(l); };
    li.append(q, rm); ul.append(li);
  });
  $('#slip-total').textContent = inr(total(items));
}

function flyToBag(from) {
  if (!motionOn() || !from) return;
  const bagEl = $('#fab-slip').offsetParent ? $('#fab-slip') : $('#bag-btn'); const bag = bagEl.getBoundingClientRect(), s = from.getBoundingClientRect();
  const el = document.createElement('div'); el.className = 'fly';
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('viewBox', '0 0 24 24');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M12 2c.8 5.5 2.5 8 10 10-7.5 2-9.2 4.5-10 10-.8-5.5-2.5-8-10-10 7.5-2 9.2-4.5 10-10z');
  path.setAttribute('fill', '#f7d774'); path.setAttribute('stroke', '#3b2a2a'); path.setAttribute('stroke-width', '1.5'); path.setAttribute('stroke-linejoin', 'round');
  svg.append(path); el.append(svg); document.body.append(el);
  const dx = bag.left + bag.width / 2 - (s.left + s.width / 2), dy = bag.top + bag.height / 2 - (s.top + s.height / 2);
  el.style.left = s.left + s.width / 2 - 13 + 'px'; el.style.top = s.top + s.height / 2 - 13 + 'px';
  const anim = el.animate([
    { transform: 'translate(0,0) scale(1) rotate(0)', opacity: 1 },
    { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 70}px) scale(1.7) rotate(180deg)`, opacity: 1, offset: 0.5 },
    { transform: `translate(${dx}px, ${dy}px) scale(.5) rotate(360deg)`, opacity: .4 },
  ], { duration: 750, easing: 'ease-in-out' });
  anim.onfinish = () => { el.remove(); [$('#bag-btn'), $('#fab-slip')].forEach((x) => { x.classList.add('bump'); setTimeout(() => x.classList.remove('bump'), 600); }); };
}

document.addEventListener('click', (e) => {
  const add = e.target.closest('[data-add]');
  if (!add) return;
  const item = sanitizeItem({ id: add.dataset.id, title: add.dataset.title, price: add.dataset.price, medium: add.dataset.medium, url: add.dataset.url, type: add.dataset.type, qty: 1 });
  if (!item) return;
  const items = load();
  if (items.length >= MAX_ITEMS) { toast('Your slip is full — send this one first ♡'); return; }
  const found = items.find((i) => i.id === item.id);
  if (found && item.type !== 'workshop') { toast('Already on your order slip ♡'); return; }
  if (found) found.qty = Math.min(10, found.qty + 1); else items.push(item);
  store(items); flyToBag(add); sfx('pop'); toast(`“${item.title}” added to your order slip`);
});
[$('#bag-btn'), $('#fab-slip')].forEach((x) => x.addEventListener('click', () => { render(); sfx('page'); openDialog($('#order-slip')); }));
$('#slip-clear').addEventListener('click', () => store([]));
$('#slip-done').addEventListener('click', () => { $('#slip-thanks').hidden = true; closeDialogs(); render(); });

/* ── composing messages (email / whatsapp / instagram / optional form service) ── */
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.append(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} ta.remove(); return ok;
  }
}
const digits = (v) => String(v || '').replace(/\D/g, '');
async function deliver(channel, subject, body, replyTo) {
  const c = cfg.contact;
  if (channel === 'email') {
    location.href = `mailto:${encodeURIComponent(c.email || '').replace('%40', '@')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  } else if (channel === 'whatsapp') {
    window.open(`https://wa.me/${digits(c.whatsapp)}?text=${encodeURIComponent(subject + '\n\n' + body)}`, '_blank', 'noopener,noreferrer');
  } else if (channel === 'instagram') {
    const ok = await copyText(subject + '\n\n' + body);
    toast(ok ? 'Copied! Paste it into the Instagram DM ♡' : 'Could not copy — please copy the text manually');
    window.open(`https://ig.me/m/${encodeURIComponent(c.instagram || '')}`, '_blank', 'noopener,noreferrer');
  } else if (channel === 'web3') {
    const r = await fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: cfg.formKey, subject, message: body, from_name: 'Curio website', replyto: replyTo || undefined }),
    });
    if (!r.ok) throw new Error('send failed');
  }
}
if (cfg.formKey) {
  $$('[data-sendopts]').forEach((f) => { f.hidden = true; });
  $$('[data-channel="web3"]').forEach((b) => { b.hidden = false; });
}
// shared anti-spam + validation. Returns cleaned fields, or null (and tells the visitor why).
function checkForm(form, limits = {}) {
  const raw = Object.fromEntries(new FormData(form));
  if (clean(raw.website)) return null; // honeypot: bots fill it, people never see it
  if (Date.now() - pageStart < 2500) { toast('Whoa, that was quick! Please try again in a moment ♡'); return null; }
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    if (k === 'website') continue;
    const el = form.elements[k];
    const max = limits[k] || (el && Number(el.getAttribute('maxlength'))) || (el && el.tagName === 'TEXTAREA' ? 2000 : 200);
    out[k] = clean(v, max);
  }
  if (out.email && !isEmail(out.email)) { toast('That email address looks a little off'); form.elements.email.focus(); return null; }
  return out;
}
const labelOf = (form, name) => {
  if (name === 'kind') return 'Looking for';
  const el = form.elements[name]; const lab = el && el.closest && el.closest('label');
  const txt = lab ? [...lab.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' ').trim() : '';
  return (el && el.dataset.label) || txt || name;
};

/* order slip form */
$('#slip-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target; if (!form.reportValidity()) return;
  const f = checkForm(form); if (!f) return;
  const ch = e.submitter ? e.submitter.dataset.channel : 'email';
  const items = load(); if (!items.length) return;
  const lines = items.map((i, n) => `${n + 1}. ${i.title} (${i.type === 'workshop' ? 'workshop seat' : i.medium})${i.qty > 1 ? ` × ${i.qty}` : ''} — ${inr(i.price * i.qty)}\n   ${new URL(i.url, location.origin).href}`);
  const body = `Hi Curio!\nI'd like to order:\n\n${lines.join('\n')}\n\nTotal: ${inr(total(items))}\n\n— My details —\nName: ${f.name}\nEmail: ${f.email}\nPhone/WhatsApp: ${f.phone || '-'}\nShipping address: ${f.address || '-'}\nNote: ${f.notes || '-'}\n\nPlease send me the final quote and your UPI QR code. Thank you!`;
  try { await deliver(ch, `Curio order from ${f.name} (${inr(total(items))})`, body, f.email); } catch { toast('Hmm, that did not send. Try Email or WhatsApp instead.'); return; }
  $('#slip-thanks-text').textContent = cfg.upiNote || "I'll reply with a quote and my UPI QR code for payment ♡";
  store([]); $('#slip-body').hidden = true; $('#slip-empty').hidden = true; $('#slip-thanks').hidden = false; form.reset();
});

/* commission / contact forms */
$$('form[data-curio-form]').forEach((form) => {
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); if (!form.reportValidity()) return;
    const kind = form.dataset.curioForm;
    const data = checkForm(form); if (!data) return;
    const ch = e.submitter ? e.submitter.dataset.channel : 'email';
    const lines = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${labelOf(form, k)}: ${v}`);
    const k = ['commission', 'collaboration', 'workshop', 'hello'].includes(data.kind) ? data.kind : 'hello';
    const subjects = { commission: `Commission request from ${data.name}`, collaboration: `Collaboration idea from ${data.business || data.name}`, workshop: `Workshop enquiry from ${data.business || data.name}`, hello: `A hello from ${data.name}` };
    const intros = { commission: 'Hi Curio! I would love to commission something:', collaboration: 'Hi Curio! I would love to collaborate:', workshop: 'Hi Curio! I am looking for a workshop:', hello: 'Hi Curio!' };
    const intro = intros[k];
    try { await deliver(ch, subjects[k], `${intro}\n\n${lines.join('\n')}\n`, data.email); } catch { toast('Hmm, that did not send. Try Email or WhatsApp instead.'); return; }
    const box = form.closest('[data-form-box]') || form.parentElement;
    const thanks = $('[data-thanks]', box); form.hidden = true;
    if (thanks) { thanks.hidden = false; thanks.scrollIntoView({ behavior: motionOn() ? 'smooth' : 'auto', block: 'center' }); }
  });
});
/* inquiry form: the chooser shows/hides fields (hidden ones are disabled so they are never sent) */
(() => {
  const f = $('form[data-curio-form="inquiry"]'); if (!f) return;
  const radios = $$('input[name="kind"]', f);
  const setKind = (k) => {
    $$('[data-for]', f).forEach((l) => { const on = l.dataset.for.split(' ').includes(k); l.hidden = !on; $$('input,select,textarea', l).forEach((i) => { i.disabled = !on; }); });
    radios.forEach((r) => { r.checked = r.value === k; });
  };
  radios.forEach((r) => r.addEventListener('change', () => setKind(r.value)));
  const p = new URLSearchParams(location.search);
  const intent = ['commission', 'collaboration', 'workshop', 'hello'].includes(p.get('intent')) ? p.get('intent') : 'commission';
  setKind(intent);
  const ref = clean(p.get('ref'), 120), url = p.get('url') || '';
  const safeUrl = /^\/[^/\\]/.test(url) ? ` (${location.origin}${url.slice(0, 120)})` : '';
  if (ref && f.elements.reference) f.elements.reference.value = (ref + safeUrl).slice(0, 200);
  const med = clean(p.get('medium'), 20); if (med && f.elements.medium && [...f.elements.medium.options].some((o) => o.value === med)) f.elements.medium.value = med;
  if (ref && f.elements.description && !f.elements.description.value) f.elements.description.value = 'Something like “' + ref + '” but… ';
})();

/* ── search ── */
let searchIndex = null;
async function openSearch() {
  openDialog($('#search-overlay'), $('#search-input'));
  if (!searchIndex) { try { searchIndex = await (await fetch('/search.json')).json(); } catch { searchIndex = []; } }
}
document.addEventListener('click', (e) => { if (e.target.closest('[data-open-search]')) { closeDialogs(); openSearch(); } });
$('#search-input').addEventListener('input', (e) => {
  const q = clean(e.target.value, 60).toLowerCase(); const ul = $('#search-results'); ul.textContent = '';
  if (q.length < 2 || !searchIndex) return;
  const hits = searchIndex.filter((i) => typeof i.text === 'string' && i.text.includes(q)).slice(0, 8);
  if (!hits.length) { const li = document.createElement('li'); li.className = 'muted'; li.textContent = 'Nothing found… yet!'; ul.append(li); return; }
  hits.forEach((h) => {
    if (typeof h.url !== 'string' || !h.url.startsWith('/')) return;
    const li = document.createElement('li'); const a = document.createElement('a'); a.href = h.url;
    const s = document.createElement('span'); s.textContent = h.title; const m = document.createElement('small'); m.textContent = h.kind;
    a.append(s, m); li.append(a); ul.append(li);
  });
});

/* ── filters (Work page; state lives in the URL so filtered views can be shared) ── */
$$('[data-filter-group]').forEach((group) => {
  const tabs = $$('[data-filter]', group), buy = $('[data-filter-available]', group), items = $$('[data-medium]', group), search = $('[data-filter-search]', group), empty = $('[data-empty]', group);
  let active = 'all', onlyBuy = false;
  const apply = () => {
    const q = search ? clean(search.value, 60).toLowerCase() : ''; let shown = 0;
    items.forEach((it) => { const ok = (active === 'all' || it.dataset.medium === active) && (!onlyBuy || it.dataset.available === '1') && (!q || (it.dataset.text || '').includes(q)); it.hidden = !ok; if (ok) shown++; });
    if (empty) empty.hidden = shown > 0;
    tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.filter === active)));
    if (buy) buy.setAttribute('aria-pressed', String(onlyBuy));
  };
  const sync = () => { const p = new URLSearchParams(); if (active !== 'all') p.set('medium', active); if (onlyBuy) p.set('available', '1'); const qs = p.toString(); history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '')); };
  tabs.forEach((t) => t.addEventListener('click', () => { active = t.dataset.filter; apply(); sync(); }));
  if (buy) buy.addEventListener('click', () => { onlyBuy = !onlyBuy; apply(); sync(); });
  if (search) search.addEventListener('input', apply);
  const p = new URLSearchParams(location.search); const m = p.get('medium') || location.hash.slice(1);
  if (tabs.some((t) => t.dataset.filter === m)) active = m;
  onlyBuy = p.get('available') === '1';
  apply();
});

/* ── carousel + gallery ── */
$$('[data-carousel]').forEach((wrap) => {
  const track = $('[data-track]', wrap);
  const step = () => (track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width + 24 : 280);
  $('[data-prev]', wrap).addEventListener('click', () => track.scrollBy({ left: -step(), behavior: motionOn() ? 'smooth' : 'auto' }));
  $('[data-next]', wrap).addEventListener('click', () => track.scrollBy({ left: step(), behavior: motionOn() ? 'smooth' : 'auto' }));
});
$$('[data-gallery]').forEach((g) => {
  const main = $('[data-main]', g);
  $$('[data-thumb]', g).forEach((b) => b.addEventListener('click', () => { const s = b.dataset.thumb; if (/^\/[^/\\]/.test(s)) main.src = s; }));
});

/* ── reveal on scroll ── */
const rev = $$('.reveal');
if ('IntersectionObserver' in window && rev.length) {
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
  rev.forEach((el) => io.observe(el));
} else rev.forEach((el) => el.classList.add('in'));

/* ── about: scroll-driven chapters ── */
const chapters = $$('[data-chapter]');
if (chapters.length && 'IntersectionObserver' in window) {
  const dots = $$('[data-dot]');
  const co = new IntersectionObserver((es) => es.forEach((en) => {
    if (!en.isIntersecting) return;
    document.documentElement.style.setProperty('--page-bg', en.target.dataset.bg);
    dots.forEach((d) => d.classList.toggle('on', d.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-45% 0px -45% 0px' });
  chapters.forEach((c) => co.observe(c));
}

initScenes();
render();
paintToggles();
restoreSound().then(paintToggles);

// the floating order button fades out of the way while the page is scrolling, so it never covers text
{ const fab = document.getElementById("fab-slip"); let t; addEventListener("scroll", () => { fab?.classList.add("away"); clearTimeout(t); t = setTimeout(() => fab?.classList.remove("away"), 450); }, { passive: true }); }
