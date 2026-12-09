// Tiny synthesized sounds (Web Audio) — no audio files, nothing downloaded.
// This module is only loaded (dynamic import) after the visitor turns Sound on.
let ctx;
const ac = () => (ctx ||= new (window.AudioContext || window.webkitAudioContext)());

function tone(freqs, dur, { type = 'sine', gain = 0.12, delay = 0, vibrato = 0 } = {}) {
  const c = ac(), t = c.currentTime + delay;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type;
  freqs.forEach(([f, at]) => o.frequency.linearRampToValueAtTime(f, t + at * dur));
  o.frequency.setValueAtTime(freqs[0][0], t);
  if (vibrato) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 22; lg.gain.value = vibrato; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + dur); }
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
}
function noise(dur, { gain = 0.08, freq = 1800, q = 0.8, delay = 0 } = {}) {
  const c = ac(), t = c.currentTime + delay, n = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const s = c.createBufferSource(); s.buffer = buf;
  const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
  const g = c.createGain(); g.gain.value = gain;
  s.connect(f).connect(g).connect(c.destination); s.start(t);
}
export const sounds = {
  creak() { // door creak: sliding sawtooth through a low-pass-ish sweep
    tone([[140, 0], [210, 0.4], [120, 1]], 1.1, { type: 'sawtooth', gain: 0.05, vibrato: 14 });
    noise(0.9, { gain: 0.03, freq: 500, q: 2 });
  },
  meow() { tone([[520, 0], [880, 0.3], [640, 1]], 0.6, { type: 'triangle', gain: 0.12, vibrato: 18 }); },
  page() { noise(0.28, { gain: 0.07, freq: 2600, q: 0.6 }); noise(0.18, { gain: 0.05, freq: 1400, q: 0.8, delay: 0.1 }); },
  pop() { tone([[600, 0], [900, 1]], 0.12, { gain: 0.08 }); },
};
export function play(name) { try { ac().resume(); sounds[name] && sounds[name](); } catch {} }
