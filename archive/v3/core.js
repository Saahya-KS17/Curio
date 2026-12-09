// Small shared helpers (kept separate to avoid circular imports).
export const motionOn = () => document.documentElement.dataset.motion !== 'off';

let toastTimer;
export function toast(msg) {
  const t = document.getElementById('toast'); if (!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

// Sound is OFF by default and nothing is downloaded until the visitor turns it on.
let soundEnabled = false, soundMod = null;
export const isSoundOn = () => soundEnabled;
export async function setSound(on) {
  soundEnabled = on;
  try { localStorage.setItem('curio-sound', on ? 'on' : 'off'); } catch {}
  if (on && !soundMod) { try { soundMod = await import('./sound.js'); } catch { soundEnabled = false; } }
  if (on && soundMod) soundMod.play('pop');
}
export function sfx(name) { if (soundEnabled && soundMod) soundMod.play(name); }
export async function restoreSound() {
  try { if (localStorage.getItem('curio-sound') === 'on') { soundEnabled = true; soundMod = await import('./sound.js'); } } catch {}
}
