// DORMANT shop script (order slip). Only bundled when features.shop is true.
// The slip is kept in this browser's localStorage; "sending" it opens WhatsApp / Instagram / email with the order typed out.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const inr = (n) => '₹' + new Intl.NumberFormat('en-IN').format(n);
const clean = (v, max = 500) => String(v ?? '').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim().slice(0, max);
const KEY = 'curio-slip', MAX_ITEMS = 30;

function sanitize(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const price = Number(raw.price), qty = Math.trunc(Number(raw.qty));
  const url = typeof raw.url === 'string' && /^\/[^/\\]/.test(raw.url) ? raw.url.slice(0, 200) : '/';
  if (!Number.isFinite(price) || price < 0 || price > 1000000 || !Number.isFinite(qty) || qty < 1 || qty > 10) return null;
  const id = clean(raw.id, 80), title = clean(raw.title, 120);
  return id && title ? { id, title, price, medium: clean(raw.medium, 40), url, qty } : null;
}
const load = () => { try { const a = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(a) ? a.slice(0, MAX_ITEMS).map(sanitize).filter(Boolean) : []; } catch { return []; } };
const store = (items) => { try { localStorage.setItem(KEY, JSON.stringify(items.slice(0, MAX_ITEMS))); } catch {} };

const slip = $('#order-slip'), scrim = $('#scrim'), fab = $('#fab-slip');
let lastFocus = null;
const open = () => { lastFocus = document.activeElement; slip.hidden = false; scrim.hidden = false; document.body.style.overflow = 'hidden'; slip.focus(); };
const close = () => { slip.hidden = true; scrim.hidden = true; document.body.style.overflow = ''; lastFocus?.focus?.(); };

function render() {
  const items = load();
  const n = items.reduce((s, i) => s + i.qty, 0);
  $('#fab-count').textContent = String(n); fab.hidden = n === 0;
  $('#slip-empty').hidden = items.length > 0; $('#slip-body').hidden = items.length === 0;
  const ul = $('#slip-items'); ul.textContent = '';
  items.forEach((it) => {
    const li = document.createElement('li'); li.textContent = `${it.title} × ${it.qty} — ${inr(it.price * it.qty)} `;
    const rm = document.createElement('button'); rm.type = 'button'; rm.className = 'rm link-btn'; rm.textContent = 'Remove';
    rm.addEventListener('click', () => { store(load().filter((x) => x.id !== it.id)); render(); });
    li.append(rm); ul.append(li);
  });
  $('#slip-total').textContent = inr(items.reduce((s, i) => s + i.price * i.qty, 0));
}

fab.addEventListener('click', open);
$('#slip-close').addEventListener('click', close);
scrim.addEventListener('click', close);
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !slip.hidden) close(); });
$('#slip-clear').addEventListener('click', () => { store([]); render(); });
$$('[data-add]').forEach((b) => b.addEventListener('click', () => {
  const it = sanitize({ id: b.dataset.id, title: b.dataset.title, price: b.dataset.price, medium: b.dataset.medium, url: b.dataset.url, qty: 1 });
  if (!it) return;
  const items = load(); const ex = items.find((x) => x.id === it.id);
  if (ex) ex.qty = Math.min(10, ex.qty + 1); else items.push(it);
  store(items); render();
  const t = $('#toast'); if (t) { t.textContent = 'Added to your order slip'; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2500); }
}));

// send the slip: opens WhatsApp / Instagram / email with the order written out (nothing is uploaded anywhere)
const cfg = (() => { try { return JSON.parse($('#curio-config').textContent); } catch { return {}; } })();
$('#slip-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.currentTarget; if (clean(f.elements.website.value)) return; // honeypot
  const name = clean(f.elements.name.value, 80), email = clean(f.elements.email.value, 120);
  if (!name || !email) return;
  const items = load(); if (!items.length) return;
  const lines = items.map((i) => `• ${i.title} × ${i.qty} (${inr(i.price * i.qty)}) ${location.origin}${i.url}`);
  const body = `Hi Curio! I'd like to order:\n${lines.join('\n')}\nTotal: ${inr(items.reduce((s, i) => s + i.price * i.qty, 0))}\n\nName: ${name}\nEmail: ${email}\nPhone: ${clean(f.elements.phone.value, 30)}\nAddress: ${clean(f.elements.address.value, 300)}\nNote: ${clean(f.elements.notes.value, 500)}`;
  const ch = e.submitter?.dataset.channel, c = cfg.contact || {};
  const wa = String(c.whatsapp || '').replace(/\D/g, '');
  if (ch === 'whatsapp') window.open(`https://wa.me/${wa}?text=${encodeURIComponent(body)}`, '_blank', 'noopener');
  else if (ch === 'instagram') window.open(`https://ig.me/m/${encodeURIComponent(c.instagram || '')}`, '_blank', 'noopener');
  else location.href = `mailto:${c.email}?subject=${encodeURIComponent('Order request')}&body=${encodeURIComponent(body)}`;
  $('#slip-thanks-text').textContent = "I'll reply with a quote and my UPI QR code ♡";
  $('#slip-body').hidden = true; $('#slip-thanks').hidden = false;
});
$('#slip-done').addEventListener('click', () => { $('#slip-thanks').hidden = true; close(); render(); });
render();
