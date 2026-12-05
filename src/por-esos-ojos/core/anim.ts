/** Deterministic animation helpers (time in seconds). */
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => {
  const x = clamp(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
/** Eased progress between two times. */
export const prog = (t: number, a: number, b: number) => ease((t - a) / (b - a));
/** Keyframes [time, value]: eased interpolation, holds outside. */
export const kf = (t: number, keys: [number, number][]): number => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], ease((t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])));
  }
  return keys[keys.length - 1][1];
};
/** Irregular natural blinks: returns closedness 0..1. */
export const blink = (t: number, offset = 0) => {
  const times = [1.7, 4.9, 6.2, 9.8, 13.1, 15.4, 19.0, 22.6, 24.1, 27.9, 31.2, 35.6, 38.1, 41.7].map((x) => x + offset);
  for (const b of times) {
    const d = t - b;
    if (d >= 0 && d < 0.18) return Math.sin((d / 0.18) * Math.PI);
  }
  return 0;
};
