import React, {createContext, useContext} from 'react';
import {AbsoluteFill} from 'remotion';
import {lerp} from '../../por-esos-ojos/core/anim';

/**
 * 2.5D space. World units = rig units, floor at y = 0 (up is negative), z grows away from the lens.
 * Every object lives at its own (x, y, z) and is projected through one virtual pinhole camera, so
 * parallax, scale, occlusion, floor perspective, reflections and shadows all come from the same maths.
 */
export type Cam3 = {x: number; y: number; z: number; f: number; roll?: number; px?: number};
export type V3 = [number, number, number];
export type Light = {
  dir: -1 | 1; // side the key light comes from
  color: string;
  k: number; // rim strength 0..2
  tint: V3; // ambient multiplier on characters and props
  shadow: number; // cast shadow opacity
  slant: number; // shadow length (units of floor per unit of height)
  depth?: number; // shadow direction in z (+ = away from the lens)
  lamps?: {x: number; z: number; r: number; color: string; k: number}[]; // local lights
};
export type Ctx = {cam: Cam3; focus: number; ap: number; light: Light};
export const StageCtx = createContext<Ctx>({cam: {x: 0, y: -500, z: -1500, f: 1500}, focus: 0, ap: 0, light: {dir: 1, color: '#fff', k: 0, tint: [1, 1, 1], shadow: 0.3, slant: 0.4}});
export const useStage = () => useContext(StageCtx);

export const NEAR = 60;
export const proj = (c: Cam3, x: number, y: number, z: number) => {
  const d = z - c.z;
  const s = c.f / Math.max(1, d);
  return {x: 540 + (c.px ?? 0) + (x - c.x) * s, y: 960 + (y - c.y) * s, s, d};
};
/** Circle of confusion in px for something at depth z. */
export const coc = (ctx: Ctx, z: number) => {
  const d = Math.max(1, z - ctx.cam.z);
  const fd = Math.max(1, ctx.focus - ctx.cam.z);
  return Math.min(26, ctx.ap * Math.abs(1 - fd / d) * Math.max(1, ctx.cam.f / fd));
};

export const mixCam = (a: Cam3, b: Cam3, k: number): Cam3 => ({x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), z: lerp(a.z, b.z, k), f: lerp(a.f, b.f, k), roll: lerp(a.roll ?? 0, b.roll ?? 0, k), px: lerp(a.px ?? 0, b.px ?? 0, k)});
/** Limited orbit: the lens slides sideways and re-aims, so whatever stands at `z` stays centred while depth turns around it. */
export const orbit = (c: Cam3, dx: number, z = 0): Cam3 => ({...c, x: c.x + dx, px: (c.px ?? 0) + (dx * c.f) / (z - c.z)});
/** Quintic ease: no visible start or stop. */
export const smooth = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * x * (x * (6 * x - 15) + 10));
export const sm = (t: number, a: number, b: number) => smooth((t - a) / (b - a));
export const camPath = (t: number, keys: [number, Cam3][]): Cam3 => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) return mixCam(keys[i - 1][1], keys[i][1], smooth((t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])));
  return keys[keys.length - 1][1];
};
/** Tiny organic hand-held drift. */
export const handheld = (c: Cam3, t: number, k = 1): Cam3 => ({...c, x: c.x + k * (4 * Math.sin(t * 0.9) + 2 * Math.sin(t * 2.1 + 1)), y: c.y + k * (3 * Math.sin(t * 0.7 + 2) + 1.6 * Math.sin(t * 1.9))});

const TINT_IDS = new Map<string, string>();
const tintId = (v: V3) => {
  const key = v.map((n) => n.toFixed(2)).join('-').replace(/\./g, '_');
  if (!TINT_IDS.has(key)) TINT_IDS.set(key, `tint-${key}`);
  return TINT_IDS.get(key) as string;
};

export const Stage: React.FC<{cam: Cam3; focus?: number; ap?: number; light: Light; bg?: string; children: React.ReactNode}> = ({cam, focus = 0, ap = 9, light, bg, children}) => (
  <StageCtx.Provider value={{cam, focus, ap, light}}>
    <AbsoluteFill style={{background: bg, overflow: 'hidden', transform: cam.roll ? `rotate(${cam.roll}deg) scale(1.04)` : undefined}}>
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <defs>
          <filter id={tintId(light.tint)} colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%">
            <feColorMatrix values={`${light.tint[0]} 0 0 0 0  0 ${light.tint[1]} 0 0 0  0 0 ${light.tint[2]} 0 0  0 0 0 1 0`} />
          </filter>
          <filter id="blur24" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={24} /></filter>
        </defs>
      </svg>
      {children}
    </AbsoluteFill>
  </StageCtx.Provider>
);

/** A drawing standing at (x, y, z). Scaled, placed and defocused by the camera. */
export const At: React.FC<{x: number; y?: number; z: number; tint?: boolean; o?: number; sharp?: boolean; pad?: number; extra?: number; blend?: 'screen' | 'multiply'; children: React.ReactNode}> = ({x, y = 0, z, tint = true, o = 1, sharp, pad = 420, extra = 0, blend, children}) => {
  const ctx = useStage();
  const p = proj(ctx.cam, x, y, z);
  if (p.d < NEAR || o <= 0.01) return null;
  if (p.x + pad * p.s < -40 || p.x - pad * p.s > 1120) return null;
  const b = (sharp ? 0 : coc(ctx, z)) + extra;
  const fade = Math.min(1, (p.d - NEAR) / (sharp ? 20 : 120));
  const f = [tint ? `url(#${tintId(ctx.light.tint)})` : '', b > 0.9 ? `blur(${b.toFixed(1)}px)` : ''].filter(Boolean).join(' ');
  return (
    <svg width={2} height={2} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: f || undefined, opacity: o * fade, mixBlendMode: blend}}>
      <g transform={`translate(${p.x} ${p.y}) scale(${p.s})`}>{children}</g>
    </svg>
  );
};

/** Full-screen SVG for projected geometry (floors, walls). */
/** `tight`: the element is only as big as its drawing, so blurring a small shadow does not cost a full-screen pass. */
export const Geo: React.FC<{blur?: number; o?: number; blend?: 'screen' | 'multiply'; tight?: boolean; children: React.ReactNode}> = ({blur = 0, o = 1, blend, tight, children}) => (
  <svg width={tight ? 2 : 1080} height={tight ? 2 : 1920} style={{position: 'absolute', left: 0, top: 0, overflow: tight ? 'visible' : 'hidden', filter: blur > 0.4 ? `blur(${blur.toFixed(1)}px)` : undefined, opacity: o, mixBlendMode: blend}}>
    {children}
  </svg>
);

/** Project a 3D polygon to an SVG path, clipped against the near plane. */
export const poly = (c: Cam3, pts: V3[]): string => {
  const nz = c.z + NEAR;
  const out: V3[] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    if (a[2] >= nz) out.push(a);
    if (a[2] >= nz !== b[2] >= nz) {
      const k = (nz - a[2]) / (b[2] - a[2]);
      out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, nz]);
    }
  }
  if (out.length < 3) return '';
  return 'M' + out.map((v) => { const p = proj(c, v[0], v[1], v[2]); return `${p.x.toFixed(1)} ${p.y.toFixed(1)}`; }).join('L') + 'Z';
};
/** A pool of light (or a shadow) lying on the floor. */
export const floorDisc = (c: Cam3, x: number, z: number, rx: number, rz: number, n = 20) => poly(c, Array.from({length: n}).map((_, i) => [x + Math.cos((i / n) * 6.2832) * rx, 0, z + Math.sin((i / n) * 6.2832) * rz] as V3));

export const hex = (h: string): V3 => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
export const mix = (a: string, b: string, k: number) => {
  const A = hex(a);
  const B = hex(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join('');
};
export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
