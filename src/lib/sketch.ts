/**
 * Tiny "hand-drawn" helpers. Drawings are described with a few hand-placed points; these
 * functions add small seeded wobble and turn the points into smooth, slightly irregular paths,
 * so no circle is perfect and no line is dead straight.
 */
export type Pt = [number, number];

export function rng(seed: number) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
}

export function jitter(pts: Pt[], amt: number, seed: number): Pt[] {
  const r = rng(seed);
  return pts.map(([x, y]) => [x + (r() - 0.5) * 2 * amt, y + (r() - 0.5) * 2 * amt] as Pt);
}

const f = (n: number) => Math.round(n * 10) / 10;

/** Catmull-Rom spline through the points, as a cubic-bezier SVG path. */
export function smooth(pts: Pt[], closed = true, tension = 0.5): string {
  const n = pts.length;
  if (n < 2) return '';
  const p = (i: number): Pt => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = p(i - 1), p1 = p(i), p2 = p(i + 1), p3 = p(i + 2);
    const c1: Pt = [p1[0] + ((p2[0] - p0[0]) * tension) / 3, p1[1] + ((p2[1] - p0[1]) * tension) / 3];
    const c2: Pt = [p2[0] - ((p3[0] - p1[0]) * tension) / 3, p2[1] - ((p3[1] - p1[1]) * tension) / 3];
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return closed ? d + 'Z' : d;
}

/** Points around an imperfect ellipse (a "hand-drawn circle"). */
export function blobPts(cx: number, cy: number, rx: number, ry: number, n = 12, jit = 0.05, seed = 1, rot = 0): Pt[] {
  const r = rng(seed);
  const out: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + (r() - 0.5) * 0.12;
    const k = 1 + (r() - 0.5) * 2 * jit;
    const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
    const c = Math.cos(rot), s = Math.sin(rot);
    out.push([cx + x * c - y * s, cy + x * s + y * c]);
  }
  return out;
}

export const blob = (cx: number, cy: number, rx: number, ry: number, n = 12, jit = 0.05, seed = 1, rot = 0) =>
  smooth(blobPts(cx, cy, rx, ry, n, jit, seed, rot), true);

/** Short parallel strokes inside a box: coloured-pencil shading. */
export function hatch(x: number, y: number, w: number, h: number, gap = 5, angle = -35, seed = 1): string {
  const r = rng(seed);
  const a = (angle * Math.PI) / 180;
  const dx = Math.cos(a), dy = Math.sin(a);
  let d = '';
  for (let t = -h; t < w + h; t += gap + (r() - 0.5) * 1.6) {
    const len = (h * 0.55) * (0.6 + r() * 0.6);
    const sx = x + t, sy = y + h * 0.2 + r() * h * 0.2;
    d += `M${f(sx)} ${f(sy)}l${f(dx * len)} ${f(-dy * len)}`;
  }
  return d;
}

/** A wobbly, slightly bowed line. */
export function line(x1: number, y1: number, x2: number, y2: number, bend = 2, seed = 1): string {
  const r = rng(seed);
  const mx = (x1 + x2) / 2 + (r() - 0.5) * bend * 2, my = (y1 + y2) / 2 + (r() - 0.5) * bend * 2;
  return `M${f(x1)} ${f(y1)}Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}`;
}

/** An irregular rounded rectangle. */
export function box(x: number, y: number, w: number, h: number, r = 6, jit = 1.2, seed = 1): string {
  const pts: Pt[] = [
    [x + r, y], [x + w / 2, y - 0.4], [x + w - r, y],
    [x + w, y + r], [x + w + 0.4, y + h / 2], [x + w, y + h - r],
    [x + w - r, y + h], [x + w / 2, y + h + 0.4], [x + r, y + h],
    [x, y + h - r], [x - 0.4, y + h / 2], [x, y + r],
  ];
  return smooth(jitter(pts, jit, seed), true, 0.35);
}
