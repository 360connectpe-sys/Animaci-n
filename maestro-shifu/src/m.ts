/** Deterministic time helpers. Everything is a pure function of seconds. */
export const INK = '#12101F';
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const io = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
export const out = (k: number) => 1 - Math.pow(1 - k, 3);
export const inn = (k: number) => k * k * k;
export const lin = (k: number) => k;
/** eased 0..1 progress of t between a and b */
export const pr = (t: number, a: number, b: number, e: (k: number) => number = io) => e(clamp((t - a) / (b - a)));
/** damped spring 0→1 starting at a (overshoots, then settles) */
export const spr = (t: number, a = 0, f = 2.2, z = 6) => (t <= a ? 0 : 1 - Math.exp(-z * (t - a)) * Math.cos((t - a) * f * Math.PI * 2));
/** piecewise keyframes [[t,v],...] */
export const kf = (t: number, ks: [number, number][], e = io) => {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) return lerp(ks[i - 1][1], ks[i][1], pr(t, ks[i - 1][0], ks[i][0], e));
  return ks[ks.length - 1][1];
};
export const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
/** irregular blink: 0 open .. 1 closed */
export const blink = (t: number, seed: number) => {
  let a = rnd(seed) * 1.5;
  for (let i = 0; i < 40 && a < t + 1; i++) {
    const d = t - a;
    if (d >= 0 && d < 0.17) return Math.sin((d / 0.17) * Math.PI);
    a += 1.6 + rnd(seed * 7 + i) * 3.2;
  }
  return 0;
};
export const wob = (t: number, s = 0, f = 1) => Math.sin(t * f * 1.7 + s) * 0.6 + Math.sin(t * f * 2.9 + s * 2.3) * 0.4;
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mix = (a: string, b: string, k: number) => {
  const A = hx(a);
  const B = hx(b);
  return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join('');
};
export const range = (n: number) => Array.from({length: n}, (_, i) => i);
export const fmt = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
