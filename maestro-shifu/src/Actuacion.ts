import {clamp, kf, lerp, out, pr} from './m';
import {P, Pose} from './Shifu';
import {GOLPES, METALES} from './textos';
import type {Cam} from './Fondo';
export const golpe = (t: number, L: number[], k = 9) => L.reduce((a, g) => (t >= g ? Math.max(a, Math.exp(-(t - g) * k)) : a), 0);
export const FASE = (t: number) => (t < 3.25 ? 1 : t < 6.6 ? 2 : t < 8.9 ? 3 : t < 16.55 ? 4 : t < 22.95 ? 5 : 6);
export const luzCel = (t: number) => (t < 3.25 ? 0 : t < 8.9 ? pr(t, 3.26, 3.4) * (0.9 + 0.06 * Math.sin(t * 7)) : t < 9.25 ? 1 - pr(t, 8.95, 9.25) : t < 23.15 ? 0 : pr(t, 23.2, 23.32));
export const enMano = (t: number) => t > 4.08 && t < 9.3;
const M = (a: P, b: P, k: number, arco = 0): P => ({x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k) - Math.sin(Math.PI * k) * arco});
const RD: P = {x: -212, y: -122}, RI: P = {x: 212, y: -122};
export const camara = (t: number): Cam => {
  const f = FASE(t);
  if (f === 1) return {x: 14, y: -372, z: kf(t, [[0, 1.24], [3.25, 1.42]], (k) => k)};
  if (f === 2) return {x: 46, y: -430, z: kf(t, [[3.25, 1.56], [4.6, 1.62], [6.6, 1.86]])};
  if (f === 3) return {x: kf(t, [[6.6, 12], [8.9, 0]]), y: kf(t, [[6.6, -520], [6.97, -530], [8.9, -536]]), z: kf(t, [[6.6, 3.1], [6.97, 3.7], [8.9, 4.25]])};
  if (f === 4) {const e = golpe(t, METALES, 14); return {x: Math.sin(t * 70) * 5 * e, y: kf(t, [[8.9, -412], [11.72, -418], [11.95, -478], [15.5, -500], [16.5, -512]]), z: kf(t, [[8.9, 1.52], [11.72, 1.6], [11.95, 2.02], [13.8, 2.1], [15.5, 2.42], [15.85, 2.42], [16.5, 2.58]]) + e * 0.05, r: e * Math.sin(t * 55) * 0.9};}
  if (f === 5) {const e = golpe(t, GOLPES, 10), an = t > 19.05 && t < 20.54; return an ? {x: 128, y: -626, z: 1.0 + 0.03 * (t - 19.05), r: -1} : {x: Math.sin(t * 64) * 7 * e, y: -712 + Math.cos(t * 58) * 6 * e, z: 1.5 + e * 0.05 + (t > 20.5 ? 0.12 : 0) + 0.02 * (t - 16.55), r: -2.5 + Math.sin(t * 50) * 0.7 * e};}
  return {x: 14, y: -372, z: kf(t, [[22.95, 1.36], [25, 1.5]], (k) => k)};
};
export const pose = (t0: number): Pose => {
  const f = FASE(t0), t = t0;
  const zen = 0.5 - 0.5 * Math.cos((t * Math.PI * 2) / 2.9);
  if (f === 1) {
    const mira = pr(t, 1.86, 2.0, out) * 1, vuelve = pr(t, 2.72, 2.8) - pr(t, 2.98, 3.06);
    return {resp: zen, hd: {x: RD.x, y: RD.y - zen * 3}, hi: {x: RI.x, y: RI.y - zen * 3}, md: 'mudra', mi: 'mudra', ad: -152, ai: -28, ojoD: 0, ojoI: mira * (1 - vuelve) * 0.85, gx: 1, gy: 0.75, cejaI: mira * 0.8 * (1 - vuelve), cejaD: -0.1, boca: t > 1.9 ? 'media' : 'calma', tilt: mira * 2, hy: -zen * 3};
  }
  const luz = luzCel(t);
  if (f === 2) {
    const s = pr(t, 3.28, 3.42, out), va = pr(t, 3.62, 4.05), sube = pr(t, 4.1, 4.6), cam = pr(t, 4.55, 4.75), otra = pr(t, 5.98, 6.12);
    const hi = t < 4.08 ? M(RI, {x: 338, y: -176}, va, 34) : M({x: 338, y: -176}, {x: 226, y: -330}, sube, 10);
    const hab = cam > 0.5 && t < 5.95 ? 0.35 + 0.65 * Math.abs(Math.sin((t - 4.6) * 11)) : 0.1;
    return {resp: 0.3 + s * 0.4, lean: va * 5 - sube * 4, hd: RD, hi, md: 'mudra', mi: t < 4.08 ? (va > 0.2 ? 'abierta' : 'mudra') : 'celular', ad: -152, ai: t < 4.08 ? (va > 0.2 ? 70 : -28) : lerp(24, -10, sube), ojoD: s * 1.0 + 0.12 * (1 - sube), ojoI: 1.05 - cam * 0.1, gx: cam > 0 ? lerp(1, 0, cam) + otra : 1, gy: cam > 0 ? lerp(0.75, 0, cam) + otra * 0.75 : 0.75, cejaD: cam * 0.8 - otra * 0.3 + s * 0.3, cejaI: s * 0.8 + cam * 0.5 - otra * 0.3, ang: cam * 0.45, boca: cam > 0.5 && t < 6.05 ? 'excusa' : t < 4 ? 'media' : 'calma', abre: hab, luz, tilt: cam * -5 + otra * 4, yaw: 0.4 * (1 - cam) + otra * 0.4, hombros: cam * 0.7 * (1 - otra)};
  }
  if (f === 3) {
    const v = pr(t, 6.97, 7.11, out), par = t > 6.72 && t < 6.8 ? 0.1 : 1, baja = pr(t, 8.62, 8.8);
    return {resp: 0.6, hd: RD, hi: {x: 158, y: -386}, md: 'mudra', mi: 'celular', ai: -8, ojoD: (0.9 + v * 0.42) * par, ojoI: (0.9 + v * 0.42) * par, gx: 0.5 + Math.sin(t * 60) * 0.03 * v, gy: 0.55, pup: v > 0 ? lerp(1.15, 0.5, v) + pr(t, 7.53, 8.2) * 1.05 : 1.15, cejaD: v * 1.1, cejaI: v * 1.3, ang: v * 0.55, boca: 'tiembla', luz, sudor: pr(t, 7.5, 8.8, (k) => k), reflejo: v, yaw: 0.22, tilt: 1 + baja * 2, rojo: v * 0.25};
  }
  if (f === 4) {
    const guarda = pr(t, 8.92, 9.3), vuelve = pr(t, 9.35, 9.7), cad = pr(t, 9.7, 9.96) - pr(t, 10.62, 10.9), bar = pr(t, 10.5, 10.78) - pr(t, 11.45, 11.75);
    const tic = t > 11.72 && t < 12.7 ? Math.max(0, Math.sin((t - 11.72) * 34)) : 0, met = golpe(t, METALES, 8), roto = pr(t, 12.77, 13.0), cae = pr(t, 13.9, 15.48, (k) => k), aire = pr(t, 15.86, 16.45), quieto = t > 15.5 && t < 15.86;
    const tt = quieto ? 15.5 : t;
    const hi = guarda < 1 ? M({x: 226, y: -330}, {x: 190, y: -96}, guarda, -20) : M(M({x: 190, y: -96}, RI, vuelve), {x: 92, y: -448 + Math.sin((t - 10.8) * 9) * 13}, Math.max(0, bar), 0);
    const hd = M(RD, {x: -62 + Math.sin(t * 22) * 5 * (cad > 0.9 ? 1 : 0), y: -338 + Math.cos(t * 22) * 4}, Math.max(0, cad));
    const garb = clamp(cad + bar);
    return {resp: 0.3 + garb * 0.4 + aire * 0.8, hombros: aire * 1.1 + met * 0.5 * roto, hd: {x: hd.x + met * 6, y: hd.y - met * 22 * roto}, hi: {x: hi.x - met * 6, y: hi.y - met * 22 * roto}, md: cad > 0.35 ? 'pinza' : roto > 0 ? 'puno' : 'mudra', mi: t < 9.3 ? 'celular' : bar > 0.35 ? 'barba' : roto > 0 ? 'puno' : 'mudra', ad: cad > 0.35 ? -22 : -152, ai: t < 9.3 ? lerp(-10, 50, guarda) : bar > 0.35 ? -158 : -28,
      cadena: cad, ojoD: t < 9.3 ? 0.9 : lerp(lerp(0.62, 1.05, roto), 1.2, cae) + met * 0.2 * roto, ojoI: t < 9.3 ? 0.9 : lerp(lerp(0.62, 1.05, roto), 1.2, cae) + met * 0.2 * roto, gx: t < 9.2 ? -0.7 : roto > 0 ? Math.sin(tt * 9) * 0.35 * (1 - cae) : 0, gy: cae * -0.15, pup: 1 - roto * 0.3 + cae * 0.75, cejaD: garb * 0.2 + roto * 0.6 + cae * 0.6, cejaI: garb * 1.0 + tic * 1.0 + roto * 0.6 + cae * 0.6, ang: garb * -0.35 * (1 - roto) + roto * 0.5 + cae * 0.6, boca: t < 9.4 ? 'calma' : t < 11.72 ? 'sonrisa' : t < 12.77 ? 'media' : aire > 0.08 ? 'aire' : 'tiembla', abre: aire, agua: cae * 0.75 + aire * 0.35, luz, tilt: cad * -4 + bar * 5 + met * Math.sin(t * 40) * 2 * roto, yaw: (cad - bar) * 0.25, atras: garb * 0.12 + aire * 0.3, rojo: cae * 0.4 + aire * 0.3, hy: aire * -8, lean: cad * -2 + bar * 2};
  }
  if (f === 5) {
    const e = golpe(t, GOLPES, 7), en = pr(t, 16.55, 16.74, out);
    const y = lerp(-400, -452, en) - e * 6;
    return {resp: 0.9, hombros: 0.6 + e * 0.5, hd: {x: -134 - e * 8, y}, hi: {x: 134 + e * 8, y}, md: 'megafono', mi: 'megafono', ad: -74, ai: -106, ojoD: 0, ojoI: 0, apretados: true, cejaD: 0.2, cejaI: 0.2, ang: 0.95, boca: 'grito', abre: clamp(en * 0.7 + e * 0.4 + 0.1 * Math.sin(t * 30)), mandibula: en * 0.7 + e * 0.3, atras: en, lagrimas: pr(t, 16.7, 17.3), rojo: 0.8, tilt: Math.sin(t * 9) * 2.5, hy: -14 - e * 7, cadena: 0.5 + e, lean: Math.sin(t * 4.5) * 1.2};
  }
  const w = pr(t, 23.45, 23.85), fr = Math.sin((t - 22.95) * 26) * 16 * (1 - w), dig = pr(t, 23.75, 24.0, out), g = pr(t, 23.98, 24.12), quie = pr(t, 24.45, 24.6);
  return {resp: 0.4 + 0.5 * dig, hombros: dig * 0.3, hd: M({x: -66 + fr, y: -528 + fr * 0.3}, RD, w, -10), hi: M({x: 66 + fr, y: -528 - fr * 0.3}, RI, w, -10), md: w > 0.5 ? 'mudra' : 'puno', mi: w > 0.5 ? 'mudra' : 'puno', ad: w > 0.5 ? -152 : -40, ai: w > 0.5 ? -28 : -140, ojoD: g > 0 ? 0.68 : w > 0.6 ? 0.85 : 0, ojoI: g > 0 ? 0.68 : w > 0.6 ? 0.85 : 0, gx: lerp(1, 0, g), gy: lerp(0.7, 0, g), cejaD: dig * 0.15 + quie * 0.2, cejaI: dig * 1.05, ang: 0.3 - dig * 0.35 + quie * 0.3, boca: t < 23.8 ? 'tiembla' : t > 24.55 ? 'tiembla' : 'calma', agua: 0.45, luz: luz * 0.75, rojo: 0.45, tilt: dig * -3, atras: dig * 0.14, hy: -dig * 7, sudor: 0, lagrimas: 0};
};
