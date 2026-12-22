import React from 'react';
import {AbsoluteFill} from 'remotion';
import {INK} from '../../colapso/components/Stickman';
import {MONT} from '../../aquelnap/fonts';
import {At, Cam3, Geo, Light, V3, coc, floorDisc, mix, poly, proj, rnd, useStage} from '../components/space';

/* ================================================================== moods: sky + materials + shared light */
export type Mood = {
  sky: string[];
  fog: string;
  walls: string[];
  floor: [string, string];
  line: string;
  lit: string[];
  dark: string;
  litK: number; // share of lit windows
  wet: number;
  leaf: [string, string, string];
  light: Light;
};
export const NIGHT: Mood = {
  sky: ['#0A1030', '#1D2466', '#4A3AA0', '#C2569E'],
  fog: '#4B3E9E',
  walls: ['#22305F', '#2C2F70', '#1B4358', '#3A2F6E', '#26375F'],
  floor: ['#4A4694', '#141B3A'],
  line: '#6E6AC0',
  lit: ['#FFD18A', '#FFE7B8', '#53D9EA', '#FF9CCB'],
  dark: '#151B40',
  litK: 0.5,
  wet: 1,
  leaf: ['#1D5A66', '#2C7C80', '#48A79A'],
  light: {dir: 1, color: '#FF7AC0', k: 0.9, tint: [0.82, 0.84, 1.0], shadow: 0.42, slant: 0.35, depth: 0.2},
};
export const SUNSET: Mood = {
  sky: ['#6DB4E8', '#A9C6EE', '#F6B7BE', '#FFD79A'],
  fog: '#FFD3A6',
  walls: ['#E79E86', '#D98A92', '#F0C08E', '#C58BA6', '#E8B0A0'],
  floor: ['#F6CFA4', '#C98B78'],
  line: '#E8AE8E',
  lit: ['#FFF3D0', '#FFE0A0', '#BFE3F2', '#FFF3D0'],
  dark: '#A8748C',
  litK: 0.6,
  wet: 0,
  leaf: ['#4E9C7C', '#7BC6A4', '#BFE0A0'],
  light: {dir: -1, color: '#FFB45E', k: 1.35, tint: [1, 0.96, 0.92], shadow: 0.36, slant: 0.75, depth: -0.35},
};
export const DREAMY: Mood = {
  sky: ['#9EB8F5', '#C3B0F6', '#F6BBD5', '#FFE2B0'],
  fog: '#F3CFE6',
  walls: ['#CDB4F0', '#F0B8D2', '#B9C4F6', '#E6C0E8', '#F6CDBE'],
  floor: ['#F2D3E8', '#B79BD8'],
  line: '#D9B8E6',
  lit: ['#FFF6DE', '#FFE7B0', '#D8F0FF', '#FFF6DE'],
  dark: '#A48CCB',
  litK: 0.65,
  wet: 0,
  leaf: ['#8FA8E0', '#B7A3F5', '#F6BBD5'],
  light: {dir: -1, color: '#FFD99A', k: 1.4, tint: [1, 0.97, 1], shadow: 0.28, slant: 0.6, depth: -0.3},
};
export const LATE: Mood = {
  ...NIGHT,
  sky: ['#0B1234', '#232A72', '#5B4AA6', '#F0A878'],
  fog: '#5A4A9C',
  walls: ['#233463', '#2F3270', '#22405E', '#3C3470', '#2B3B66'],
  floor: ['#6A5AA6', '#161D3E'],
  litK: 0.34,
  wet: 0.6,
  light: {dir: -1, color: '#FFC27A', k: 0.7, tint: [0.84, 0.85, 1.0], shadow: 0.42, slant: 0.4, depth: 0.2},
};

/* ================================================================== sky */
const Cloud: React.FC<{x: number; y: number; s: number; c: string; c2: string; o?: number}> = ({x, y, s, c, c2, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M -190 30 Q -200 -20 -130 -24 Q -110 -80 -40 -66 Q 10 -112 70 -62 Q 140 -70 146 -14 Q 206 -8 190 30 Z" fill={c} />
    <path d="M -190 30 Q -150 4 -100 12 Q -40 -8 20 12 Q 90 -4 190 30 Z" fill={c2} opacity={0.6} />
  </g>
);
export const Sky: React.FC<{m: Mood; t: number; sun?: [number, number]; moon?: [number, number]; horizon?: number; birds?: boolean}> = ({m, t, sun, moon, horizon, birds}) => {
  const {cam} = useStage();
  const hy = horizon ?? proj(cam, 0, 0, 60000).y;
  const px = -cam.x * 0.045;
  const night = m.wet > 0;
  const id = `sky${m.sky[0].slice(1)}${m.sky[3].slice(1)}`;
  return (
    <Geo>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={0} x2={0} y1={hy - 1250} y2={hy + 30}>
          {m.sky.map((c, i) => <stop key={i} offset={[0, 0.42, 0.76, 1][i]} stopColor={c} />)}
        </linearGradient>
        <radialGradient id={`${id}m`}><stop offset="0.15" stopColor="#D6E0FF" stopOpacity={0.55} /><stop offset="1" stopColor="#BFD0FF" stopOpacity={0} /></radialGradient>
        <radialGradient id={`${id}g`}><stop offset="0" stopColor="#FFF4D8" stopOpacity={0.95} /><stop offset="0.25" stopColor={m.light.color} stopOpacity={0.5} /><stop offset="1" stopColor={m.light.color} stopOpacity={0} /></radialGradient>
      </defs>
      <rect x={-20} y={-20} width={1120} height={1960} fill={`url(#${id})`} />
      {night && Array.from({length: 70}).map((_, i) => <circle key={i} cx={(rnd(i) * 1300 + px * 0.5 + 2600) % 1300 - 100} cy={hy - 260 - rnd(i + 90) * 1000} r={1 + rnd(i + 40) * 1.8} fill="#fff" opacity={0.35 + 0.35 * Math.sin(t * (1 + rnd(i) * 2) + i)} />)}
      {sun && (<><circle cx={sun[0] + px} cy={hy - sun[1]} r={560} fill={`url(#${id}g)`} /><circle cx={sun[0] + px} cy={hy - sun[1]} r={82} fill="#FFF6DE" /></>)}
      {[0, 1, 2, 3, 4].map((i) => <Cloud key={i} x={((i * 330 + t * (5 + i * 1.4) + px * (1 + i * 0.3) + 3000) % 1700) - 300} y={hy - 420 - ((i * 211) % 620)} s={0.8 + ((i * 37) % 10) / 12} c={mix(m.sky[1], '#FFFFFF', night ? 0.12 : 0.7)} c2={mix(m.sky[2], m.sky[3], 0.3)} o={night ? 0.5 : 0.85} />)}
      {moon && (<><circle cx={moon[0] + px} cy={hy - moon[1]} r={300} fill={`url(#${id}m)`} /><circle cx={moon[0] + px} cy={hy - moon[1]} r={62} fill="#F4F1FF" /><circle cx={moon[0] + px - 18} cy={hy - moon[1] - 12} r={12} fill="#D6D2F0" /><circle cx={moon[0] + px + 20} cy={hy - moon[1] + 16} r={8} fill="#D6D2F0" /></>)}
      {birds && [0, 1, 2, 3].map((i) => {
        const w = Math.sin(t * 7 + i * 1.3) * 7;
        const bx = ((i * 60 + t * 46) % 1400) - 150;
        return <path key={i} d={`M ${bx - 16} ${hy - 610 + i * 24 - w} Q ${bx - 6} ${hy - 620 + i * 24} ${bx} ${hy - 606 + i * 24} Q ${bx + 6} ${hy - 620 + i * 24} ${bx + 16} ${hy - 610 + i * 24 - w}`} stroke="#6A4A6A" strokeWidth={3.5} fill="none" strokeLinecap="round" />;
      })}
    </Geo>
  );
};

/** Distant skyline: three rows of towers, each at its own depth. */
export const FarCity: React.FC<{m: Mood; t: number; zs?: number[]; k?: number}> = ({m, t, zs = [15000, 10500, 7600], k = 1}) => {
  const ctx = useStage();
  return (
    <>
      {zs.map((z, r) => {
        const base = mix(m.walls[r % m.walls.length], m.fog, 0.78 - r * 0.17);
        const w = z * 0.085;
        const els: React.ReactNode[] = [];
        for (let i = -11; i <= 11; i++) {
          const h = z * (0.12 + 0.2 * rnd(i * 3 + r * 17)) * k;
          const a = proj(ctx.cam, i * w * 1.02 + r * 300, -h, z);
          if (a.x > 1200 || a.x + w * a.s < -120) continue;
          const g = proj(ctx.cam, 0, 0, z).y;
          const W = w * a.s;
          els.push(<rect key={i} x={a.x} y={a.y} width={W} height={g - a.y + 4} fill={mix(base, m.sky[2], rnd(i + r) * 0.2)} />);
          if (rnd(i + 5 * r) > 0.6) els.push(<path key={`a${i}`} d={`M ${a.x + W / 2} ${a.y} L ${a.x + W / 2} ${a.y - 34}`} stroke={base} strokeWidth={4} />, <circle key={`l${i}`} cx={a.x + W / 2} cy={a.y - 36} r={4} fill="#FF6A7A" opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />);
          for (let c = 0; c < 4; c++) for (let q = 0; q < 14; q++) {
            const wy = a.y + 16 + q * 22;
            if (wy > g - 10) break;
            if (rnd(i * 91 + c * 7 + q * 13 + r) < m.litK * 0.8) els.push(<rect key={`w${i}-${c}-${q}`} x={a.x + W * (0.14 + c * 0.2)} y={wy} width={W * 0.1} height={9} fill={m.lit[(i + c + q + 40) % 2]} opacity={(0.3 + r * 0.15) * (rnd(i + c + q) > 0.93 ? 0.5 + 0.5 * Math.sin(t * 1.5 + q) : 1)} />);
          }
        }
        return <Geo key={z} blur={Math.min(8, coc(ctx, z) * 0.55)}>{els}</Geo>;
      })}
    </>
  );
};

/* ================================================================== street */
/** Floor in true perspective: gradient, slab joints, haze at the horizon. */
export const Floor: React.FC<{m: Mood; x0?: number; x1?: number; z0?: number; z1?: number; step?: number; children?: React.ReactNode}> = ({m, x0 = -5000, x1 = 5000, z0 = -4000, z1 = 16000, step = 260, children}) => {
  const {cam} = useStage();
  const hy = proj(cam, 0, 0, z1).y;
  const zs: number[] = [];
  const start = Math.max(z0, Math.floor((cam.z + 80) / step) * step);
  for (let z = start; z < cam.z + 9000 && z < z1; z += step * (z - cam.z > 4000 ? 2 : 1)) zs.push(z);
  const id = `fl${m.floor[0].slice(1)}${m.floor[1].slice(1)}`;
  return (
    <Geo>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={0} x2={0} y1={hy} y2={Math.max(1920, hy + 500)}>
          <stop offset="0" stopColor={m.fog} /><stop offset="0.16" stopColor={m.floor[0]} /><stop offset="1" stopColor={m.floor[1]} />
        </linearGradient>
      </defs>
      <path d={poly(cam, [[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]])} fill={`url(#${id})`} />
      {zs.map((z) => {
        const s = proj(cam, 0, 0, z).s;
        return <path key={z} d={poly(cam, [[x0, 0, z], [x1, 0, z], [x1, 0, z + 9], [x0, 0, z + 9]])} fill={m.line} opacity={Math.min(0.42, s * 0.7)} />;
      })}
      {Array.from({length: 41}).map((_, i) => {
        const x = (i - 20) * step;
        if (x < x0 || x > x1) return null;
        return <path key={i} d={poly(cam, [[x, 0, Math.max(z0, cam.z + 60)], [x + 7, 0, Math.max(z0, cam.z + 60)], [x + 7, 0, 7000], [x, 0, 7000]])} fill={m.line} opacity={0.3} />;
      })}
      {children}
    </Geo>
  );
};
export const Road: React.FC<{x0: number; x1: number; c: string; t?: number}> = ({x0, x1, c}) => {
  const {cam} = useStage();
  const n = cam.z + 60;
  const mid = (x0 + x1) / 2;
  return (
    <>
      <path d={poly(cam, [[x0, 0, n], [x1, 0, n], [x1, 0, 14000], [x0, 0, 14000]])} fill={c} opacity={0.82} />
      <path d={poly(cam, [[x0 - 34, 0, n], [x0, 0, n], [x0, 0, 14000], [x0 - 34, 0, 14000]])} fill="#fff" opacity={0.28} />
      {Array.from({length: 26}).map((_, i) => {
        const z = Math.floor(cam.z / 420) * 420 + i * 420;
        return <path key={i} d={poly(cam, [[mid - 9, 0, z], [mid + 9, 0, z], [mid + 9, 0, z + 200], [mid - 9, 0, z + 200]])} fill="#fff" opacity={0.5} />;
      })}
    </>
  );
};

type B = {z0: number; z1: number; h: number; side: -1 | 1; x: number; i: number};
const SIGNS = ['CAFÉ', 'LIBROS', 'MÚSICA', 'FLORES', '24 H', 'CINE', 'PAN', 'TÉ', 'ARTE', 'MODA'];
const SIGNC = ['#FF6FB5', '#53D9EA', '#FFD166', '#A58BFF', '#FF8A5A'];
/** One block of the street: side wall in perspective with windows, lit shopfront, awning and a blade sign. */
const Block: React.FC<{b: B; m: Mood; t: number; mirror?: boolean}> = ({b, m, t, mirror}) => {
  const {cam} = useStage();
  const d = (b.z0 + b.z1) / 2 - cam.z;
  if (b.z1 < cam.z + 80) return null;
  const haze = Math.min(0.72, Math.max(0, (d - 1200) / 9000));
  const wall = mix(m.walls[b.i % m.walls.length], m.fog, haze);
  const Y = mirror ? -1 : 1;
  const P = (z0: number, y0: number, z1: number, y1: number, dx = 0) => poly(cam, [[b.x + dx, Y * y0, z0], [b.x + dx, Y * y1, z0], [b.x + dx, Y * y1, z1], [b.x + dx, Y * y0, z1]]);
  const L = b.z1 - b.z0;
  const out = b.side * 900;
  const cols = Math.max(2, Math.round(L / 230));
  const rows = Math.min(9, Math.floor((b.h - 620) / 260));
  const lit = ['', ''];
  let dark = '';
  let frames = '';
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
    const z = b.z0 + (c + 0.24) * (L / cols);
    const w = (L / cols) * 0.52;
    const y = -700 - r * 260;
    const g = P(z, y, z + w, y - 160);
    if (rnd(b.i * 31 + c * 7 + r * 13) < m.litK) lit[(c + r + b.i) % 2] += g;
    else dark += g;
    frames += P(z - 8, y + 14, z + w + 8, y + 2);
  }
  const shop = m.lit[b.i % m.lit.length];
  const aw = SIGNC[(b.i * 3) % SIGNC.length];
  const zs0 = b.z0 + L * 0.1;
  const zs1 = b.z1 - L * 0.1;
  const sg = proj(cam, b.x - b.side * 100, -720 * Y, b.z0 + L * 0.28);
  const flick = b.i % 4 === 1 ? 0.8 + 0.2 * Math.sin(t * 9) * Math.sin(t * 2.3) : 1;
  return (
    <g>
      {/* face that looks at the lens */}
      <path d={poly(cam, [[b.x, 0, b.z0], [b.x, -b.h * Y, b.z0], [b.x + out, -b.h * Y, b.z0], [b.x + out, 0, b.z0]])} fill={mix(wall, INK, 0.22)} />
      <path d={P(b.z0, 0, b.z1, -b.h)} fill={wall} />
      <path d={P(b.z0, -b.h, b.z1, -b.h + 46)} fill={mix(wall, '#FFFFFF', 0.2)} />
      <path d={P(b.z0, -600, b.z1, -572)} fill={mix(wall, INK, 0.35)} />
      <path d={frames} fill={mix(wall, '#FFFFFF', 0.25)} />
      <path d={dark} fill={mix(m.dark, m.fog, haze)} />
      <path d={lit[0]} fill={mix(m.lit[0], m.fog, haze * 0.7)} />
      <path d={lit[1]} fill={mix(m.lit[b.i % 4 === 2 ? 2 : 1], m.fog, haze * 0.7)} opacity={flick} />
      {/* shopfront */}
      <path d={P(zs0, -40, zs1, -470)} fill={mix(shop, m.fog, haze * 0.5)} />
      <path d={P(zs0, -40, zs1, -210)} fill={mix(aw, INK, 0.25)} opacity={0.35} />
      {[0.33, 0.66].map((q) => <path key={q} d={P(zs0 + (zs1 - zs0) * q - 7, -40, zs0 + (zs1 - zs0) * q + 7, -470)} fill={mix(wall, INK, 0.4)} />)}
      {[0.16, 0.5, 0.82].map((q, i) => <path key={q} d={P(zs0 + (zs1 - zs0) * q - 30, -120, zs0 + (zs1 - zs0) * q + 30, -250 - 50 * (i % 2), b.side * 4)} fill={SIGNC[(b.i + i) % 5]} opacity={0.7} />)}
      <path d={poly(cam, [[b.x, -560 * Y, zs0 - 20], [b.x, -560 * Y, zs1 + 20], [b.x - b.side * 150, -450 * Y, zs1 + 20], [b.x - b.side * 150, -450 * Y, zs0 - 20]])} fill={mix(aw, m.fog, haze)} />
      <path d={poly(cam, [[b.x - b.side * 150, -450 * Y, zs0 - 20], [b.x - b.side * 150, -450 * Y, zs1 + 20], [b.x - b.side * 150, -418 * Y, zs1 + 20], [b.x - b.side * 150, -418 * Y, zs0 - 20]])} fill={mix(aw, '#FFFFFF', 0.45)} />
      {!mirror && sg.d > 300 && b.i % 2 === 0 && (
        <g transform={`translate(${sg.x} ${sg.y}) scale(${sg.s})`}>
          <rect x={-94} y={-46} width={188} height={92} rx={20} fill={INK} opacity={0.9} />
          <rect x={-86} y={-38} width={172} height={76} rx={14} fill="none" stroke={SIGNC[b.i % 5]} strokeWidth={6} opacity={flick} />
          <text x={0} y={17} textAnchor="middle" fontFamily={MONT} fontWeight={900} fontSize={42} textLength={138} lengthAdjust="spacingAndGlyphs" fill="#fff" opacity={flick}>{SIGNS[(b.i / 2) % SIGNS.length]}</text>
        </g>
      )}
    </g>
  );
};
const blocks = (side: -1 | 1, x: number, from: number, to: number, seed: number, hk: number): B[] => {
  const o: B[] = [];
  let z = from;
  let i = seed;
  while (z < to) {
    const L = 760 + Math.floor(rnd(i * 5) * 5) * 120;
    o.push({z0: z, z1: z + L - 40, h: (1500 + rnd(i * 9) * 1500) * hk, side, x: x + side * rnd(i) * 40, i});
    z += L;
    i++;
  }
  return o;
};
/** Both sides of an avenue running away from the lens, split in depth groups so far blocks defocus more. */
export const Blocks: React.FC<{m: Mood; t: number; xl?: number; xr?: number; from?: number; to?: number; hk?: number; mirror?: boolean; sides?: (-1 | 1)[]}> = ({m, t, xl = -900, xr = 1500, from = -5200, to = 7600, hk = 1, mirror, sides = [-1, 1]}) => {
  const ctx = useStage();
  const all = sides.flatMap((s) => blocks(s, s < 0 ? xl : xr, from, to, s < 0 ? 2 : 23, hk)).filter((b) => b.z1 > ctx.cam.z + 80).sort((a, b) => b.z0 - a.z0);
  const G: [number, number][] = [[4200, 1e6], [1800, 4200], [-1e6, 1800]];
  return (
    <>
      {G.map(([a, b], i) => {
        const g = all.filter((q) => { const d = q.z0 - ctx.cam.z; return d >= a && d < b; });
        if (!g.length) return null;
        const zc = g.reduce((q, w) => q + (Math.max(w.z0, ctx.cam.z + 300) + w.z1) / 2, 0) / g.length;
        return <Geo key={i} blur={mirror ? 7 : coc(ctx, zc) * 0.8} o={mirror ? 0.34 * m.wet : 1}>{g.map((q) => <Block key={`${q.side}${q.z0}`} b={q} m={m} t={t} mirror={mirror} />)}</Geo>;
      })}
    </>
  );
};

/* ================================================================== props (each stands at its own z) */
export const Tree: React.FC<{x: number; z: number; t: number; m: Mood; s?: number; wind?: number; lights?: boolean; i?: number}> = ({x, z, t, m, s = 1, wind = 1, lights, i = 0}) => {
  const {cam} = useStage();
  const d = m.light.dir;
  const w = (k: number) => Math.sin(t * 1.3 + i + k) * 9 * wind + Math.sin(t * 3.1 + k * 2) * 3 * wind;
  const B: [number, number, number][] = [[-150, -720, 150], [150, -740, 156], [0, -880, 180], [-90, -980, 130], [110, -990, 126], [0, -700, 150]];
  return (
    <>
      <Geo tight blur={8}><path d={floorDisc(cam, x + -d * m.light.slant * 560 * s, z - 120 * s, 330 * s, 130 * s)} fill="#1A1030" opacity={m.light.shadow * 0.8} /></Geo>
      <At x={x} z={z} pad={360 * s}>
        <g transform={`scale(${s})`}>
          <path d={`M -30 0 Q -16 -200 ${-24 + w(0) * 0.2} -620 L ${26 + w(0) * 0.2} -620 Q 20 -200 36 0 Z`} fill="#6A4636" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <path d={`M ${d * 14} -20 Q ${d * 6} -260 ${d * 12} -600`} stroke={m.light.color} strokeWidth={8} opacity={0.4} fill="none" />
          <g stroke={INK} strokeWidth={16}>{B.map(([bx, by, r], k) => <circle key={k} cx={bx + w(k)} cy={by} r={r} fill={m.leaf[0]} />)}</g>
          {B.map(([bx, by, r], k) => <circle key={k} cx={bx + w(k)} cy={by} r={r} fill={m.leaf[0]} />)}
          {B.map(([bx, by, r], k) => <circle key={`m${k}`} cx={bx + w(k) + d * r * 0.18} cy={by - r * 0.16} r={r * 0.76} fill={m.leaf[1]} />)}
          {B.map(([bx, by, r], k) => <circle key={`h${k}`} cx={bx + w(k) + d * r * 0.4} cy={by - r * 0.4} r={r * 0.36} fill={m.leaf[2]} opacity={0.85} />)}
          {Array.from({length: 16}).map((_, k) => { const a = k * 2.4; const r = 60 + ((k * 47) % 190); return <path key={`l${k}`} d={`M ${Math.cos(a) * r + w(k)} ${-850 + Math.sin(a) * r * 0.8} q 10 -14 24 -6 q -8 14 -24 6 Z`} fill={k % 2 ? m.leaf[2] : m.leaf[0]} opacity={0.8} />; })}
          {lights && Array.from({length: 14}).map((_, k) => <circle key={`x${k}`} cx={-230 + k * 35 + w(k)} cy={-740 - 90 * Math.sin(k * 0.9)} r={9} fill="#FFF0C0" opacity={0.7 + 0.3 * Math.sin(t * 3 + k)} />)}
        </g>
      </At>
    </>
  );
};
export const Lamp: React.FC<{x: number; z: number; m: Mood; on?: number; side?: 1 | -1; c?: string}> = ({x, z, m, on = 1, side = 1, c = '#FFD79A'}) => {
  const {cam} = useStage();
  const hx = x + side * 130;
  return (
    <>
      {on > 0 && <Geo tight blur={14} blend="screen" o={0.5 * on}><path d={floorDisc(cam, hx, z, 330, 260)} fill={c} opacity={0.5} /><path d={floorDisc(cam, hx, z, 180, 140)} fill={c} opacity={0.5} /></Geo>}
      <At x={x} z={z} pad={400}>
        <path d={`M 0 0 L 0 -930 Q 0 -1010 ${side * 70} -1010 L ${side * 130} -1010`} stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" />
        <path d={`M 0 0 L 0 -930 Q 0 -1010 ${side * 70} -1010 L ${side * 130} -1010`} stroke={mix(m.walls[0], '#8892B8', 0.4)} strokeWidth={13} fill="none" strokeLinecap="round" />
        <rect x={-22} y={-60} width={44} height={60} rx={8} fill={INK} />
        <path d={`M ${side * 130 - 48} -1004 L ${side * 130 + 48} -1004 L ${side * 130 + 32} -1036 L ${side * 130 - 32} -1036 Z`} fill={INK} />
        <ellipse cx={side * 130} cy={-996} rx={40} ry={16} fill={on > 0 ? '#FFF6DE' : '#8892B8'} />
      </At>
      {on > 0 && (
        <At x={x} z={z} tint={false} blend="screen" o={on} pad={460}>
          <defs><linearGradient id="lcone" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={c} stopOpacity={0.5} /><stop offset="1" stopColor={c} stopOpacity={0} /></linearGradient><radialGradient id="lhalo"><stop offset="0" stopColor={c} stopOpacity={0.9} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
          <path d={`M ${side * 130 - 36} -996 L ${side * 130 + 36} -996 L ${side * 130 + 300} -20 L ${side * 130 - 300} -20 Z`} fill="url(#lcone)" opacity={0.55} />
          <circle cx={side * 130} cy={-996} r={190} fill="url(#lhalo)" opacity={0.75} />
        </At>
      )}
    </>
  );
};
export const Bench: React.FC<{x: number; z: number; w?: number}> = ({x, z, w = 460}) => (
  <At x={x} z={z} pad={w}>
    <ellipse cx={0} cy={4} rx={w * 0.55} ry={20} fill="#120A22" opacity={0.35} />
    {[-1, 1].map((s) => <path key={s} d={`M ${s * w * 0.4} 0 L ${s * w * 0.4} -300`} stroke={INK} strokeWidth={18} strokeLinecap="round" />)}
    {[-296, -248, -200].map((y) => <rect key={y} x={-w / 2} y={y} width={w} height={32} rx={9} fill="#A8683E" stroke={INK} strokeWidth={6} />)}
    <rect x={-w / 2 - 6} y={-158} width={w + 12} height={34} rx={9} fill="#C5824E" stroke={INK} strokeWidth={7} />
  </At>
);
export const Planter: React.FC<{x: number; z: number; t: number; m: Mood; s?: number; flower?: string}> = ({x, z, t, m, s = 1, flower = '#FF9CB8'}) => (
  <At x={x} z={z} pad={200 * s}>
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={4} rx={130} ry={18} fill="#120A22" opacity={0.35} />
      {[-90, -54, -18, 18, 54, 90].map((bx, i) => {
        const w = Math.sin(t * 1.7 + i) * 9;
        return (
          <g key={i}>
            <path d={`M ${bx * 0.8} -90 Q ${bx} -150 ${bx + w} ${-190 - (i % 3) * 24}`} stroke={m.leaf[0]} strokeWidth={9} fill="none" strokeLinecap="round" />
            <path d={`M ${bx * 0.9} -120 q ${i % 2 ? 44 : -44} -20 ${i % 2 ? 50 : -50} -54 q ${i % 2 ? -44 : 44} 0 ${i % 2 ? -50 : 50} 54 Z`} fill={m.leaf[1]} stroke={INK} strokeWidth={4} />
            {[0, 1, 2, 3, 4].map((p) => <circle key={p} cx={bx + w + Math.cos(p * 1.257) * 15} cy={-196 - (i % 3) * 24 + Math.sin(p * 1.257) * 15} r={12} fill={i % 2 ? flower : '#FFF0D8'} />)}
            <circle cx={bx + w} cy={-196 - (i % 3) * 24} r={8} fill="#FFD166" />
          </g>
        );
      })}
      <path d="M -126 -110 L 126 -110 L 108 0 L -108 0 Z" fill="#C97B5E" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <rect x={-136} y={-128} width={272} height={30} rx={8} fill="#E09A78" stroke={INK} strokeWidth={7} />
    </g>
  </At>
);
/** Car driving along the road, seen from the front or the back. */
export const Car: React.FC<{x: number; z: number; c: string; front?: boolean; lights?: number}> = ({x, z, c, front = true, lights = 1}) => {
  const {cam} = useStage();
  return (
    <>
      <Geo tight blur={6}><path d={floorDisc(cam, x, z + 160, 250, 260)} fill="#0A0618" opacity={0.5} /></Geo>
      {lights > 0 && front && <Geo tight blur={18} blend="screen" o={0.55 * lights}><path d={poly(cam, [[x - 150, 0, z], [x + 150, 0, z], [x + 330, 0, z - 900], [x - 330, 0, z - 900]])} fill="#FFE9B8" opacity={0.6} /></Geo>}
      <At x={x} z={z} pad={300}>
        <path d="M -150 -170 Q -140 -330 -100 -340 L 100 -340 Q 140 -330 150 -170 Z" fill={mix(c, INK, 0.2)} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <path d="M -126 -182 Q -116 -308 -88 -314 L 88 -314 Q 116 -308 126 -182 Z" fill={front ? '#9FD0F0' : '#5A6A9A'} stroke={INK} strokeWidth={6} />
        <path d="M -40 -314 L -90 -182 L -50 -182 L 0 -314 Z" fill="#fff" opacity={0.3} />
        <rect x={-210} y={-190} width={420} height={140} rx={40} fill={c} stroke={INK} strokeWidth={9} />
        <rect x={-190} y={-180} width={380} height={26} rx={13} fill="#fff" opacity={0.22} />
        <rect x={-90} y={-112} width={180} height={34} rx={10} fill={INK} />
        {[-1, 1].map((s) => <g key={s}><rect x={s * 170 - 34} y={-66} width={68} height={66} rx={16} fill="#14121F" stroke={INK} strokeWidth={6} /><ellipse cx={s * 160} cy={-122} rx={32} ry={22} fill={front ? '#FFF6DE' : '#FF4A5A'} stroke={INK} strokeWidth={6} /></g>)}
      </At>
      {lights > 0 && <At x={x} z={z - 10} tint={false} blend="screen" o={lights} pad={500}>{[-1, 1].map((s) => <circle key={s} cx={s * 160} cy={-122} r={front ? 150 : 80} fill={front ? '#FFE9B8' : '#FF4A5A'} opacity={0.32} style={{filter: 'blur(26px)'}} />)}</At>}
    </>
  );
};
export const Fountain: React.FC<{x: number; z: number; t: number; m: Mood}> = ({x, z, t}) => (
  <At x={x} z={z} pad={500}>
    <ellipse cx={0} cy={-6} rx={430} ry={84} fill="#120A22" opacity={0.25} />
    <path d="M -400 -110 L 400 -110 L 380 0 Q 0 60 -380 0 Z" fill="#E8D8D0" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <ellipse cx={0} cy={-110} rx={400} ry={66} fill="#F6ECE4" stroke={INK} strokeWidth={9} />
    <ellipse cx={0} cy={-108} rx={360} ry={50} fill="#7CCBE8" />
    {[0, 1, 2].map((i) => { const k = (t * 0.5 + i / 3) % 1; return <ellipse key={i} cx={0} cy={-108} rx={70 + k * 280} ry={10 + k * 38} fill="none" stroke="#fff" strokeWidth={4} opacity={0.6 * (1 - k)} />; })}
    <path d="M -34 -110 L -22 -330 L 22 -330 L 34 -110 Z" fill="#F0E2D8" stroke={INK} strokeWidth={8} />
    <ellipse cx={0} cy={-334} rx={130} ry={30} fill="#F6ECE4" stroke={INK} strokeWidth={8} />
    {Array.from({length: 26}).map((_, i) => {
      const k = (t * 0.9 + i * 0.137) % 1;
      const s = i % 2 ? 1 : -1;
      const r = 60 + (i % 5) * 44;
      return <circle key={i} cx={s * k * r} cy={-370 - 170 * (4 * k * (1 - k)) + k * 250} r={7 - k * 2} fill="#E6F8FF" opacity={0.9} />;
    })}
    <path d={`M 0 -340 Q -6 -440 0 ${-520 + Math.sin(t * 9) * 8} Q 6 -440 0 -340`} stroke="#E6F8FF" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />
  </At>
);
/** Festoon bulbs crossing the street at depth z. */
export const Bulbs: React.FC<{z: number; x0: number; x1: number; y: number; t: number; c?: string}> = ({z, x0, x1, y, t, c = '#FFE2A0'}) => {
  const n = 13;
  const w = (x1 - x0) / 2;
  const sag = (k: number) => 130 * 4 * k * (1 - k) + Math.sin(t * 0.8 + z) * 8;
  return (
    <At x={(x0 + x1) / 2} y={y} z={z} tint={false} pad={w}>
      <path d={`M ${-w} 0 Q 0 ${260} ${w} 0`} stroke={INK} strokeWidth={5} fill="none" opacity={0.7} />
      {Array.from({length: n}).map((_, i) => { const k = (i + 0.5) / n; return <g key={i} transform={`translate(${-w + 2 * w * k} ${sag(k) + 12})`}><circle r={34} fill={c} opacity={0.2} /><circle r={13} fill="#FFF6DE" stroke={INK} strokeWidth={3} opacity={0.8 + 0.2 * Math.sin(t * 2.4 + i * 1.9)} /></g>; })}
    </At>
  );
};
/** Defocused lights right in front of the lens, plus dust floating at several depths. */
export const Motes: React.FC<{t: number; c: string[]; n?: number; z0?: number; z1?: number; o?: number; rise?: number; petals?: boolean}> = ({t, c, n = 26, z0 = -900, z1 = 1400, o = 0.7, rise = 26, petals}) => {
  const ctx = useStage();
  return (
    <Geo blend={petals ? undefined : 'screen'} o={o}>
      {Array.from({length: n}).map((_, i) => {
        const z = z0 + rnd(i * 3) * (z1 - z0);
        const wy = petals ? ((rnd(i * 7) * 1500 + t * (60 + rnd(i) * 50)) % 1500) - 1450 : -(((rnd(i * 7) * 1500 + t * rise * (0.5 + rnd(i))) % 1500) - 40);
        const p = proj(ctx.cam, ctx.cam.x + (rnd(i * 11) - 0.5) * 2200 * Math.max(0.5, (z - ctx.cam.z) / 1500) + Math.sin(t * 0.7 + i) * 60, wy, z);
        if (p.d < 90) return null;
        const b = coc(ctx, z);
        const r = (5 + 5 * rnd(i)) * p.s;
        if (petals) return <path key={i} d={`M 0 0 Q ${r * 2} ${-r * 2} ${r * 3.4} 0 Q ${r * 2} ${r * 1.4} 0 0 Z`} transform={`translate(${p.x} ${p.y}) rotate(${t * 70 * (rnd(i) - 0.3) + i * 50})`} fill={c[i % c.length]} opacity={0.9} style={{filter: b > 2 ? `blur(${b * 0.5}px)` : undefined}} />;
        return <circle key={i} cx={p.x} cy={p.y} r={r + b} fill={c[i % c.length]} opacity={(0.6 * r) / (r + b) * (0.7 + 0.3 * Math.sin(t * 2 + i))} />;
      })}
    </Geo>
  );
};
/** Haze sheet between depth groups. */
export const Haze: React.FC<{c: string; o: number; y?: number; h?: number}> = ({c, o, y, h = 700}) => {
  const {cam} = useStage();
  const hy = y ?? proj(cam, 0, 0, 9000).y;
  return <AbsoluteFill style={{background: `linear-gradient(180deg, ${c}00 ${hy - h}px, ${c} ${hy}px, ${c}00 ${hy + h * 0.45}px)`, opacity: o}} />;
};
export type {Cam3, V3};
