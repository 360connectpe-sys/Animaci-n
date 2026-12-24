import React, {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import {make} from '../aquelnap/components/Cast';
import {FACE, FaceParams, faceAt} from '../colapso/components/ParamFace';
import {INK, Look, Pose, SKIN, SKIN_SHADE, StickProps} from '../colapso/components/Stickman';
import {bell, lerp, mixc, rnd, sm, smooth} from '../r444/components/flat';
import {LETRA, P, beat, pulse} from './data/timeline';
export const SANS = "'MontLQF', sans-serif";
export const SERIF = "'BodoniLQF', serif";
if (typeof document !== 'undefined') [['MontLQF', 'Montserrat-latin.woff2', '100 900'], ['BodoniLQF', 'Bodoni.ttf', '900']].forEach(([n, f, wt]) => { const h = delayRender(n); new FontFace(n, `url(${staticFile(`ciento/fonts/${f}`)})`, {weight: wt}).load().then((x) => { document.fonts.add(x); continueRender(h); }).catch(() => continueRender(h)); });
export const N = (n: number) => Array.from({length: n}).map((_, i) => i);
/** Lyric lines, read from the supplied text at render time. "/" separates the halves of a line. */
export const useLetra = (): string[][][] => {
  const [c, setC] = useState<string[][][]>([]);
  const [h] = useState(() => delayRender('letra'));
  useEffect(() => { fetch(staticFile(LETRA)).then((r) => r.text()).then((x) => { setC(x.trim().split('\n').map((l) => l.split('/').map((q) => q.trim().split(/\s+/)))); continueRender(h); }); }, [h]);
  return c;
};
/* ---------------------------------------------------------------- cast */
const base = {skin: SKIN, skinShade: SKIN_SHADE};
const HER: Look = {...base, top: '#2B4C8C', topShade: '#1D3566', trim: '#50D4EE', hair: '#A85F2C', hairStyle: 'afro', legs: '#24365F', shoes: '#FFF3DE', hoop: '#E9B45C', stitch: '#F4D9A8'};
const HER0: Look = {...HER, hoop: undefined};
const HIM: Look = {...base, top: '#E02642', topShade: '#A6182F', trim: '#FFC2C8', hair: '#15172A', messy: true, tuftBack: true, legs: '#2C3B66', shoes: '#F4F7FB', stitch: '#FFC9B8'};
const X = (top: string, sh: string, hair: string, o: Partial<Look> = {}): Look => ({...base, top, topShade: sh, trim: '#DCE6EA', hair, legs: '#1F2B4C', shoes: '#C9D3E2', ...o});
const REG = {
  her: make(HER, 'tee'), her0: make(HER0, 'tee'), him: make(HIM, 'tee'),
  ami: make(X('#50B7C9', '#2F8496', '#1B1420', {hairStyle: 'pony', hoop: '#FFF3DE', legs: '#3A2A5C'}), 'sweater'), ami2: make(X('#8A5BD0', '#6540A0', '#3A1E22', {hairStyle: 'bob', legs: '#26304F'}), 'tee'),
  a: make(X('#2F7FA8', '#1F5D80', '#20182A', {hairStyle: 'fade'}), 'tee'), b: make(X('#D98A3E', '#A9642A', '#3A2418', {hairStyle: 'cap', accent: '#2B4C8C'}), 'hoodie'), c: make(X('#3E9C84', '#2A705E', '#1A141E', {hairStyle: 'bun'}), 'sweater'), d: make(X('#C5568F', '#94396A', '#4A2C1C', {hairStyle: 'curly'}), 'tee'), e: make(X('#5D6CC2', '#434F98', '#15151E'), 'hoodie'),
};
export type Who = keyof typeof REG;
const EYE: Record<string, string[]> = {her: ['#3E2414', '#C58C54'], her0: ['#3E2414', '#C58C54'], him: ['#14233A', '#4E93B8'], ami: ['#1E2A22', '#6FA07C']};
const SEED: Record<string, number> = {her: 7, her0: 7, him: 5, ami: 3, ami2: 12, a: 21, b: 24, c: 26, d: 29, e: 33};
export type RP = {who: Who; t: number; x: number; y: number; s?: number; face?: FaceParams; gaze?: {x: number; y: number}; turn?: number; pose?: Pose; back?: boolean; wind?: number; rim?: number; rimColor?: string; dir?: -1 | 1; o?: number; close?: number; shadow?: boolean; filter?: string; shades?: number; red?: number; talk?: number; r?: number; bow?: number; sx?: number};
/** `red` 0–1: red lining of her jacket. `shades` 1 on the eyes … 0 on the hair, undefined = put away. */
export const Fig: React.FC<RP> = ({who, t, x, y, s = 1, face = FACE.neutral, gaze = {x: 0, y: 0}, turn = 0, pose = {}, back, wind = 0.2, rim = 0.85, rimColor = P.cyan, dir = 1, o = 1, close = 0, shadow, filter, shades, red = 0, talk = 0, r = 0, sx = 1}) => {
  if (o <= 0.004) return null;
  const R = REG[who];
  const e = EYE[who];
  const jacket = who === 'her' || who === 'her0' ? {k: 1, color: '#FF823E', shade: mixc('#CF5D22', P.red, red), trim: mixc('#FFE3BE', P.red, red), len: pose.seat ? 0 : -14} : undefined;
  const p = {t, x: 0, y: 0, seed: SEED[who], face, gaze, turn, pose, back, talk, closeEyes: close, wind, rim, rimColor, lightSide: dir, shadow: false, shades: shades === undefined ? undefined : {k: shades, lens: '#2F8BE8'}, eye: e ? {iris: e[0], iris2: e[1], lashes: who === 'him' ? 0 : 1, lightX: dir} : undefined, jacket} as unknown as StickProps;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * sx} ${s})`} opacity={o} filter={filter} stroke="none">{shadow && <ellipse cx={-dir * 38} cy={6} rx={128} ry={15} fill="#050914" opacity={0.5} />}<R {...p} /></g>;
};
export const hb = (wx: number, wy: number, x: number, y: number, s: number) => ({x: (wx - x) / s, y: (wy - y) / s});
export const mixPt = (a: {x: number; y: number}, b: {x: number; y: number}, k: number) => ({x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k)});
export const stride = (d: number, f = 1, amp = 1): Pose => { const p = (d / 176) * Math.PI; return {footL: {x: 50 * amp * Math.sin(p) * f, y: -28 * amp * Math.max(0, Math.cos(p))}, footR: {x: -50 * amp * Math.sin(p) * f, y: -28 * amp * Math.max(0, -Math.cos(p))}, bob: 6 * amp * Math.abs(Math.cos(p)), lean: 2.5 * f * amp, handL: {x: -86 + 24 * amp * Math.sin(p), y: -262}, handR: {x: 86 - 24 * amp * Math.sin(p), y: -262}}; };
/** Side step on the beat: right out, left closes, left out, right closes. Feet stay where they land; the weight follows. */
export const groove = (t: number, amp = 1, ph = 0, arms = 1): {dx: number; pose: Pose; turn: number} => {
  const n = beat(t) + ph;
  const c = ((n % 4) + 4) % 4;
  const st = (a: number) => sm(c, a, a + 0.55);
  const R0 = 46 + 76 * amp * (st(0) - st(3));
  const L0 = -46 + 76 * amp * (st(1) - st(2));
  const lift = (a: number) => (c > a && c < a + 0.55 ? 24 * amp * Math.sin((Math.PI * (c - a)) / 0.55) : 0);
  const dx = 76 * amp * (0.5 * sm(c, 0.05, 0.8) + 0.5 * sm(c, 0.9, 1.6) - 0.5 * sm(c, 2.05, 2.8) - 0.5 * sm(c, 2.9, 3.6));
  const f = n - Math.floor(n);
  const dip = Math.exp(-f * 4) * amp;
  const sw = Math.sin((n * Math.PI) / 2);
  const up = 0.5 + 0.5 * Math.sin((n * Math.PI) / 2 + 0.8);
  return {dx, turn: 0.42 * sw * amp, pose: {footL: {x: L0 - dx, y: -lift(1) - lift(2)}, footR: {x: R0 - dx, y: -lift(0) - lift(3)}, bob: -13 * dip, lean: 4.5 * sw * amp, tilt: -5 * sw * amp, headX: 5 * sw * amp, handL: {x: -112 - 12 * sw, y: lerp(-300, -470, up * arms) + 10 * dip}, handR: {x: 112 - 12 * sw, y: lerp(-300, -470, (1 - up) * arms) + 10 * dip}}};
};
/* ---------------------------------------------------------------- objects */
/** Twisted red thread along any path. */
export const Thread: React.FC<{d: string; w?: number; o?: number; draw?: number; t?: number; glow?: boolean}> = ({d, w = 8, o = 1, draw = 1, glow}) => { if (o <= 0 || draw <= 0) return null; const da = draw < 1 ? {pathLength: 1, strokeDasharray: `${draw} 1.5`} : {}; return <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>{glow && <path d={d} stroke={P.red} strokeWidth={w * 3.6} opacity={0.22} {...da} />}<path d={d} stroke={INK} strokeWidth={w + 6} {...da} /><path d={d} stroke={P.red} strokeWidth={w} {...da} />{draw >= 1 && <path d={d} stroke="#FF9AA6" strokeWidth={w * 0.34} strokeDasharray={`${w * 1.1} ${w * 1.5}`} />}</g>; };
/** Sewn button; `knob` turns it into a brass door knob. */
export const Button: React.FC<{x: number; y: number; r: number; rot?: number; knob?: number; o?: number; loose?: number}> = ({x, y, r, rot = 0, knob = 0, o = 1, loose = 0}) => { const c = mixc(P.red, P.brass, knob); const d = mixc('#A6182F', '#A9722C', knob); return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${r / 50})`} opacity={o} stroke={INK} strokeLinejoin="round"><circle r={50} fill={c} strokeWidth={8} /><circle r={36} fill={d} strokeWidth={4} opacity={0.9} /><circle r={32} fill={c} stroke="none" /><path d="M -34 -20 A 40 40 0 0 1 4 -40" stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
  <g opacity={1 - knob}>{[[-11, -11], [11, -11], [-11, 11], [11, 11]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r={6.5} fill={INK} stroke="none" />)}<g stroke={P.ivory} strokeWidth={5.5} strokeLinecap="round" opacity={1 - loose}><path d="M -11 -11 L 11 11 M 11 -11 L -11 11" /></g></g>
  {knob > 0 && <g opacity={knob}><path d="M -7 -6 a 8 8 0 1 1 14 0 l 5 20 h -24 Z" fill={INK} stroke="none" /></g>}</g>; };
export const Ticket: React.FC<{x: number; y: number; r?: number; s?: number; c?: string; o?: number}> = ({x, y, r = 0, s = 1, c = P.orange, o = 1}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o} stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M -56 -28 H 56 V -10 A 10 10 0 0 0 56 10 V 28 H -56 V 10 A 10 10 0 0 0 -56 -10 Z" fill={c} /><path d="M 24 -24 V 24" strokeWidth={4} strokeDasharray="6 6" /><path d="M -16 -15 l 4.5 10 11 1 -8 7 2.5 11 -10 -6 -10 6 2.5 -11 -8 -7 11 -1 Z" fill={P.ivory} strokeWidth={4} /></g>;
export const Phone: React.FC<{x: number; y: number; r?: number; s?: number; lit?: number}> = ({x, y, r = 0, s = 1, lit = 1}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke="none"><circle r={130} fill="url(#gC)" opacity={0.5 * lit} /><rect x={-30} y={-54} width={60} height={108} rx={11} fill="#0A1226" stroke={INK} strokeWidth={7} /><rect x={-22} y={-45} width={44} height={90} rx={6} fill={mixc('#1B2A4C', '#CFF6FF', lit)} /></g>;
export const Candle: React.FC<{x: number; y: number; r: number; c: string; t: number; i: number}> = ({x, y, r, c, t, i}) => { const f = 0.85 + 0.15 * Math.sin(t * 7 + i * 2) + 0.05 * Math.sin(t * 17 + i); return <g transform={`translate(${x} ${y})`}><circle r={r * 2.7 * f} fill="url(#gA)" opacity={0.65} stroke="none" /><path d={`M ${-r * 1.15} ${r * 0.3} Q ${-r * 1.3} ${-r} 0 ${-r * 1.1} Q ${r * 1.4} ${-r} ${r * 1.1} ${r * 0.2} Q ${r} ${r * 1.2} 0 ${r * 1.12} Q ${-r} ${r * 1.2} ${-r * 1.15} ${r * 0.3} Z`} fill={c} stroke={INK} strokeWidth={5} /><circle r={r * 0.62} fill="#FFE9B8" opacity={0.75} /><path d={`M 0 ${r * 0.45} C ${-r * 0.75} ${r * 0.4} ${-r * 0.5} ${-r * 0.35} ${3 * Math.sin(t * 9 + i)} ${-r * 1.25 * f} C ${r * 0.5} ${-r * 0.35} ${r * 0.75} ${r * 0.4} 0 ${r * 0.45} Z`} fill="#FFF1B8" stroke="#FF8A2A" strokeWidth={6} /></g>; };
/** Smoke made of flat puffs. k 0 → 1: rolls in, covers everything at .5, rolls out. */
export const Smoke: React.FC<{k: number; x: number; y: number; w: number; h: number; t: number}> = ({k, x, y, w, h, t}) => { if (k <= 0 || k >= 1) return null; const nx = 6; const ny = Math.max(6, Math.round((6 * h) / w)); const cell = w / (nx - 1); return <g>{[0, 1, 2].map((l) => <g key={l} fill={['#6F839B', '#A7B6C6', '#D9E3EC'][l]}>{N(nx * ny).map((i) => { const a = i % nx; const b = Math.floor(i / nx); const d = 0.22 * (a / (nx - 1)) + 0.08 * rnd(i * 3 + l); const q = Math.min(1, Math.max(0, (k - d) / 0.7)); const g = Math.sin(Math.PI * q); const rr = cell * [1.35, 1.0, 0.5][l] * (0.8 + 0.4 * rnd(i + l * 9)) * Math.min(1, g * 1.45); return g > 0 && <circle key={i} cx={x + a * cell + (rnd(i + l) - 0.5) * cell * 0.7 + 90 * (q - 0.5) + 8 * Math.sin(t * 3 + i)} cy={y + (b * h) / (ny - 1) + (rnd(i * 7 + l) - 0.5) * cell * 0.7 - 70 * (q - 0.5)} r={rr} opacity={l === 2 ? 0.55 : 1} />; })}</g>)}</g>; };
export const Defs: React.FC = () => <svg width={0} height={0} style={{position: 'absolute'}}><defs>
  {([['gC', P.cyan], ['gI', P.ivory], ['gA', '#FFB860'], ['gM', P.mag], ['gR', P.red], ['gB', P.blue], ['gK', '#04070F'], ['gO', P.orange]] as const).map(([id, c]) => <radialGradient key={id} id={id}><stop offset="0" stopColor={c} stopOpacity={0.9} /><stop offset="0.35" stopColor={c} stopOpacity={0.35} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient>)}
  {([['bC', P.cyan], ['bM', P.mag], ['bB', '#5E8BFF'], ['bO', P.orange]] as const).map(([id, c]) => <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} stopOpacity={0.75} /><stop offset="0.7" stopColor={c} stopOpacity={0.2} /><stop offset="1" stopColor={c} stopOpacity={0.04} /></linearGradient>)}
  <linearGradient id="club" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141C48" /><stop offset="0.55" stopColor="#3A2470" /><stop offset="1" stopColor="#5A2A78" /></linearGradient><linearGradient id="clubF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3B2A78" /><stop offset="1" stopColor="#10183A" /></linearGradient>
  <linearGradient id="bot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={P.deep} stopOpacity={0} /><stop offset="0.5" stopColor={P.deep} stopOpacity={0.42} /><stop offset="1" stopColor={P.deep} stopOpacity={0.75} /></linearGradient>
  <radialGradient id="vig" cx="0.5" cy="0.45" r="0.8"><stop offset="0.55" stopColor={P.deep} stopOpacity={0} /><stop offset="1" stopColor={P.deep} stopOpacity={0.6} /></radialGradient>
  <filter id="b8" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={8} /></filter><filter id="b3" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={3} /></filter>
  <filter id="ink" x="-10%" y="-10%" width="120%" height="120%"><feColorMatrix values="0 0 0 0 0.07  0 0 0 0 0.09  0 0 0 0 0.2  0 0 0 1 0" /></filter><filter id="night" colorInterpolationFilters="sRGB" x="-10%" y="-10%" width="120%" height="120%"><feColorMatrix values="0 0 0 0 0.08  0 0 0 0 0.1  0 0 0 0 0.26  0 0 0 0.85 0" /></filter>
</defs></svg>;
export {FACE, INK, beat, bell, faceAt, lerp, mixc, pulse, rnd, sm, smooth};
export type {FaceParams, Pose};
