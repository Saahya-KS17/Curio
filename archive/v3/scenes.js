// Cottage + Studio interactions. Imported by main.js.
import { motionOn, toast, sfx } from './core.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

export function initScenes() {
  const touch = matchMedia('(hover: none)');
  const small = matchMedia('(max-width: 767px)');

  /* portrait composition: crop the viewBox and slide the side props toward the house */
  const cottage = $('svg.cottage');
  if (cottage) {
    const shop = $('[data-hotspot=shop]', cottage), cat = $('[data-cat]', cottage), home = document.createComment('shop'); shop.before(home);
    const apply = () => {
      // in portrait the shop stands in the front yard, so it must be drawn after the lawn
      if (small.matches) cat.before(shop); else home.after(shop);
      cottage.setAttribute('viewBox', small.matches ? cottage.dataset.mobileBox : cottage.dataset.desktopBox);
      $$('[data-mt]', cottage).forEach((el) => el.setAttribute('transform', small.matches ? el.dataset.mt : ''));
    };
    apply(); small.addEventListener('change', apply);
  }

  /* studio: on phones the corner cards replace the full room */
  const room = $('.room-scroll');
  if (room) { const sync = () => { room.inert = small.matches; room.setAttribute('aria-hidden', String(small.matches)); }; sync(); small.addEventListener('change', sync); }

  /* hotspots: on touch, first tap shows the label, second tap goes */
  $$('.hs').forEach((hs) => {
    hs.addEventListener('click', (e) => {
      if (touch.matches && !hs.classList.contains('armed')) {
        e.preventDefault();
        $$('.hs.armed').forEach((o) => o.classList.remove('armed'));
        hs.classList.add('armed');
        return;
      }
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      if (hs.dataset.hotspot === 'door') { e.preventDefault(); openDoor(hs); }
      else sfx('page');
    });
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.hs')) $$('.hs.armed').forEach((o) => o.classList.remove('armed')); });

  function openDoor(hs) {
    const url = hs.getAttribute('href') + '?in=1';
    const wrap = $('[data-scene="cottage"]'), zoom = $('[data-zoom]', wrap), svg = $('svg.cottage', wrap);
    sfx('creak');
    if (!motionOn()) { location.href = url; return; }
    const r = hs.getBoundingClientRect(), z = zoom.getBoundingClientRect();
    zoom.style.setProperty('--zx', `${r.left + r.width / 2 - z.left}px`);
    zoom.style.setProperty('--zy', `${r.top + r.height * 0.62 - z.top}px`);
    zoom.style.setProperty('--zs', small.matches ? '12' : '9');
    svg.classList.add('opening');
    setTimeout(() => zoom.classList.add('zooming'), 650);
    setTimeout(() => { location.href = url; }, 2000);
  }
  // coming back with the browser's back button: reset the zoom
  addEventListener('pageshow', (e) => { if (e.persisted) { $$('.scene-zoom.zooming').forEach((z) => z.classList.remove('zooming')); $$('.scene.opening').forEach((s) => s.classList.remove('opening')); } });

  /* chimney easter egg */
  const chim = $('[data-chimney]');
  if (chim) {
    const svg = chim.closest('svg'); let t;
    const poke = () => { svg.classList.add('puffy'); sfx('pop'); clearTimeout(t); t = setTimeout(() => svg.classList.remove('puffy'), 3200); };
    chim.addEventListener('click', poke);
    chim.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); poke(); } });
  }

  /* the cat: stretch, meow, hearts; five pokes → sunglasses + peace sign */
  $$('[data-cat]').forEach((cat) => {
    const bubble = $('[data-cat-bubble]', cat), wrap = $('[data-cat-bubble-wrap]', cat), hearts = $('[data-hearts]', cat);
    const sounds = ['meow~', 'mrrrp?', 'purrrr…', 'prrr ♡', 'mew!']; let n = 0, clicks = 0, t, cool;
    const poke = () => {
      cat.classList.remove('stretch'); void cat.getBoundingClientRect(); cat.classList.add('stretch');
      if (bubble) { bubble.textContent = sounds[n++ % sounds.length]; wrap.classList.add('show'); }
      sfx('meow');
      if (motionOn() && hearts) for (let i = 0; i < 4; i++) {
        const h = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        h.textContent = '♥'; h.setAttribute('class', 'heart'); h.style.setProperty('--dx', (i - 1.5) * 18 + 'px'); h.style.animationDelay = i * 0.12 + 's';
        hearts.append(h); setTimeout(() => h.remove(), 1900);
      }
      clearTimeout(t); t = setTimeout(() => { wrap && wrap.classList.remove('show'); cat.classList.remove('stretch'); }, 1800);
      if (++clicks >= 5) { clicks = 0; cat.classList.add('cool'); toast('Too cool for school 😎✌'); clearTimeout(cool); cool = setTimeout(() => cat.classList.remove('cool'), 7000); }
    };
    cat.addEventListener('click', poke);
    cat.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); poke(); } });
  });

  /* arriving in the studio through the door */
  if ($('[data-scene="studio"]') && new URLSearchParams(location.search).get('in') && motionOn()) {
    $('[data-scene="studio"]').classList.add('studio-enter');
    history.replaceState(null, '', location.pathname);
  }
}
