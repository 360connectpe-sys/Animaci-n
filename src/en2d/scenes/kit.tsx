import React from 'react';
import {Char, walk, type Light, type Look, type Pose} from '../characters/Char';
export type Sh = {t: number; d: number; g: number};
export const LT: Record<string, Light> = {
  canal: {side: -1, color: '#FFB3C7', amt: 0.75}, day: {side: 1, color: '#FFE08A', amt: 0.6}, night: {side: -1, color: '#A99BFF', amt: 0.7}, bank: {side: -1, color: '#C6EEFF', amt: 0.65},
  gold: {side: 1, color: '#FFD05A', amt: 0.85}, goldL: {side: -1, color: '#FFD05A', amt: 0.85}, amber: {side: -1, color: '#FFB458', amt: 0.8}, bag: {side: -1, color: '#FFD08A', amt: 0.7}, dawn: {side: 1, color: '#FF9F5E', amt: 0.75}, cyan: {side: 1, color: '#86E2F7', amt: 0.75},
};
/** Caminata con pies fijos al suelo: la distancia recorrida gobierna el ciclo. */
export const Walker: React.FC<{l: Look; x0: number; v: number; y: number; s: number; t: number; stop?: number; light?: Light; p?: Pose; stand?: Pose; inL?: React.ReactNode; inR?: React.ReactNode; front?: React.ReactNode; swing?: number; rim?: string}> = ({l, x0, v, y, s, t, stop = 1e9, light, p, stand, inL, inR, front, swing = 1, rim}) => {
  const tt = Math.min(t, stop);
  const dir = Math.sign(v) || 1;
  const u = s * (l.h ?? 1);
  const w = walk((Math.abs(v) * tt) / u, dir, 62, 17, swing);
  const st = t > stop && stand;
  const k = Math.min(1, Math.max(0, (t - stop) / 0.35));
  const e = k * k * (3 - 2 * k);
  let pose: Pose = {...w, nod: 0, ...p};
  if (st) {
    const m = (a = 0, b = 0) => a + (b - a) * e;
    const q = stand as Pose;
    const F = (a: {x: number; y: number; r?: number} | undefined, b: {x: number; y: number; r?: number}) => ({x: m(a?.x, b.x), y: m(a?.y, b.y), r: m(a?.r, b.r ?? 0)});
    pose = {...pose, ...q, yaw: m(w.yaw, q.yaw), lean: m(w.lean, q.lean), crouch: m(w.crouch, q.crouch), tilt: m(w.tilt, q.tilt), fl: F(w.fl, q.fl ?? {x: -24, y: 0}), fr: F(w.fr, q.fr ?? {x: 24, y: 0}), hl: F(p?.hl ?? w.hl, q.hl ?? {x: -68, y: -140}), hr: F(p?.hr ?? w.hr, q.hr ?? {x: 68, y: -140})};
  }
  return <Char l={l} x={x0 + v * tt} y={y} s={s} t={t} p={pose} light={light} inL={inL} inR={inR} front={front} rim={rim} />;
};
export const mixP = (a: Pose, b: Pose, k: number): Pose => {
  const o: Record<string, unknown> = {...(k < 0.5 ? a : b)};
  for (const q of ['yaw', 'lean', 'crouch', 'tilt', 'nod', 'open', 'gx', 'gy', 'squash'] as const) {const A = a[q] ?? (q === 'open' ? 0.86 : q === 'squash' ? 1 : 0); const B = b[q] ?? (q === 'open' ? 0.86 : q === 'squash' ? 1 : 0); o[q] = A + (B - A) * k;}
  for (const q of ['brow', 'ang'] as const) {const A = a[q] ?? [0, 0]; const B = b[q] ?? [0, 0]; o[q] = [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];}
  for (const [q, d] of [['hl', {x: -69, y: -140}], ['hr', {x: 69, y: -140}], ['fl', {x: -27, y: 0}], ['fr', {x: 27, y: 0}]] as const) {const A = a[q] ?? d; const B = b[q] ?? d; o[q] = {x: A.x + (B.x - A.x) * k, y: A.y + (B.y - A.y) * k, r: (('r' in A ? A.r : 0) ?? 0) * (1 - k) + (('r' in B ? B.r : 0) ?? 0) * k};}
  return o as Pose;
};
