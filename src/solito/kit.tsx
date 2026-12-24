import React from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import {make, walkPose} from '../aquelnap/components/Cast';
import {FACE, FaceParams, faceAt} from '../colapso/components/ParamFace';
import {INK, Look, Pose, SKIN, SKIN_SHADE, StickProps} from '../colapso/components/Stickman';
import {bell, lerp, mixc, rnd, sm, smooth} from '../r444/components/flat';
import {P} from './data/timeline';
export const SANS = "'MontLQF', sans-serif";
export const SERIF = "'BodoniLQF', serif";
if (typeof document !== 'undefined') [['MontLQF', 'Montserrat-latin.woff2', '100 900'], ['BodoniLQF', 'Bodoni.ttf', '900']].forEach(([n, f, wt]) => { const h = delayRender(n); new FontFace(n, `url(${staticFile(`solito/fonts/${f}`)})`, {weight: wt}).load().then((x) => { document.fonts.add(x); continueRender(h); }).catch(() => continueRender(h)); });
export const N = (n: number) => Array.from({length: n}).map((_, i) => i);
/** present → memory */
export const pm = (a: string, b: string, m: number) => mixc(a, b, m);

/* ---------------------------------------------------------------- cast */
const base = {skin: SKIN, skinShade: SKIN_SHADE};
const HIM: Look = {...base, top: '#EDE6D2', topShade: '#C8BFA6', trim: '#B4AB97', hair: '#171A2B', messy: true, tuftBack: true, legs: '#39435F', shoes: '#FFFFFF'};
const HER: Look = {...base, top: '#B3ADE0', topShade: '#8B84C2', trim: '#E9E6FF', hair: '#3A2320', long: true, clip: P.ivory, legs: '#33405E', shoes: '#F4EBDD'};
const HER2: Look = {...HER, top: '#F2936F', topShade: '#CC6E50', trim: '#FFE1CC'};
const OTHER: Look = {...base, top: '#F1EADB', topShade: '#CDC2AC', trim: '#B8AD96', hair: '#4A2C1C', hairStyle: 'curly', legs: '#2C3347', shoes: '#D9DEE6'};
const PAL: Look = {...base, top: '#E0B45A', topShade: '#B98B36', trim: '#FFF0CC', hair: '#20202C', hairStyle: 'fade', legs: '#36405A', shoes: '#F4F6FA'};
const X = (top: string, sh: string, hair: string, o: Partial<Look> = {}): Look => ({...base, top, topShade: sh, trim: '#DCE6EA', hair, legs: '#2B3850', shoes: '#C9D3DA', ...o});
const REG = {
  him: make(HIM, 'tee'), her: make(HER, 'sweater'), her2: make(HER2, 'sweater'), other: make(OTHER, 'tee'), pal: make(PAL, 'hoodie'),
  a: make(X('#3E7F86', '#2A5E66', '#2A2024', {hairStyle: 'pony'}), 'sweater'), b: make(X('#5A6AA6', '#414E80', '#3B2A20'), 'hoodie'), c: make(X('#C98A6C', '#A06850', '#1E1A24', {hairStyle: 'bob'}), 'tee'), d: make(X('#4D8F78', '#356A58', '#15151E', {hairStyle: 'fade'}), 'tee'), e: make(X('#8A7AB8', '#685A94', '#5A3A28', {hairStyle: 'bun'}), 'sweater'),
};
const EYE = {him: ['#14283A', '#4E93B8'], her: ['#4A2A1C', '#C58C54'], her2: ['#4A2A1C', '#C58C54'], other: ['#22301E', '#7FA05C'], pal: ['#2A1E18', '#8A6A4A']} as Record<string, string[]>;
/** His jacket changes from night to night; the face never does. */
export const JACKETS = [{color: '#3F4893', shade: '#2B3170', trim: '#98A5EA'}, {color: '#2F6B62', shade: '#1F4C46', trim: '#8FD3C6'}, {color: '#7A4A5C', shade: '#573242', trim: '#DDA9BB'}];
export type RP = {who: keyof typeof REG; t: number; x: number; y: number; s?: number; face?: FaceParams; gaze?: {x: number; y: number}; turn?: number; pose?: Pose; back?: boolean; wind?: number; rim?: number; rimColor?: string; dir?: -1 | 1; o?: number; close?: number; shadow?: boolean; filter?: string; jk?: number; pack?: boolean; seed?: number; talk?: number};
export const Fig: React.FC<RP> = ({who, t, x, y, s = 1, face = FACE.neutral, gaze = {x: 0, y: 0}, turn = 0, pose = {}, back, wind = 0.25, rim = 0.8, rimColor = P.cyan, dir = 1, o = 1, close = 0, shadow, filter, jk = 0, pack, seed, talk = 0}) => {
  if (o <= 0.004) return null;
  const R = REG[who];
  const e = EYE[who];
  const jacket = who === 'him' && jk >= 0 ? {k: 1, ...JACKETS[jk]} : who === 'other' ? {k: 1, color: '#86405F', shade: '#612B44', trim: '#E9B7C9'} : undefined;
  const sd = seed ?? ({him: 5, her: 7, her2: 7, other: 11, pal: 3} as Record<string, number>)[who] ?? 9;
  const p = {t, x: 0, y: 0, seed: sd, face, gaze, turn, pose, back, talk, closeEyes: close, wind, rim, rimColor, lightSide: dir, shadow: false, eye: e ? {iris: e[0], iris2: e[1], lashes: who === 'her' || who === 'her2' ? 1 : 0, lightX: dir} : undefined, jacket} as unknown as StickProps;
  const hip = lerp(230, pose.seatH ?? 230, pose.seat ?? 0) - (pose.bob ?? 0) * 0;
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} filter={filter} stroke="none">{shadow && <ellipse cx={-dir * 30} cy={5} rx={128} ry={15} fill="#03141B" opacity={0.45} />}
    {pack && !back && <Pack x={-(turn < 0 ? -1 : 1) * (46 + 34 * Math.abs(turn))} y={-hip - 26} s={1.06} worn />}<R {...p} />
    {pack && !back && <g fill="none" strokeLinecap="round">{[-1, 1].map((q) => <g key={q}><path d={`M ${q * 56 + turn * 12} ${-hip - 212} Q ${q * 66 + turn * 12} ${-hip - 130} ${q * 78} ${-hip - 62}`} stroke={INK} strokeWidth={24} /><path d={`M ${q * 56 + turn * 12} ${-hip - 212} Q ${q * 66 + turn * 12} ${-hip - 130} ${q * 78} ${-hip - 62}`} stroke="#6FA4E6" strokeWidth={12} /></g>)}</g>}
    {pack && back && <Pack x={turn * 10} y={-hip - 6} s={1.02} worn />}</g>;
};
export const hb = (wx: number, wy: number, x: number, y: number, s: number) => ({x: (wx - x) / s, y: (wy - y) / s});
export const mixPt = (a: {x: number; y: number}, b: {x: number; y: number}, k: number) => ({x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k)});
/** Planted walk; `d` = distance walked in rig units. */
export const stride = (d: number, f = 1, amp = 1): Pose => { const p = (d / 176) * Math.PI; return {footL: {x: 50 * amp * Math.sin(p) * f, y: -28 * amp * Math.max(0, Math.cos(p))}, footR: {x: -50 * amp * Math.sin(p) * f, y: -28 * amp * Math.max(0, -Math.cos(p))}, bob: 6 * amp * Math.abs(Math.cos(p)), lean: 2.5 * f * amp, handL: {x: -86 + 24 * amp * Math.sin(p), y: -262}, handR: {x: 86 - 24 * amp * Math.sin(p), y: -262}}; };

/* ---------------------------------------------------------------- objects */
/** His blue backpack with the mustard zip. Origin: middle of its base. sq = squash on landing, taut = strap tension. */
export const Pack: React.FC<{x: number; y: number; s?: number; r?: number; sq?: number; taut?: number; worn?: boolean; o?: number}> = ({x, y, s = 1, r = 0, sq = 0, taut = 0, worn, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><g transform={`translate(0 -176) rotate(${r}) translate(0 176) scale(${1 + sq * 0.1} ${1 - sq * 0.13})`} stroke={INK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
    {!worn && <path d={`M -44 -128 Q ${-92 - 8 * sq} -80 -62 -14`} fill="none" stroke={INK} strokeWidth={19} />}{!worn && <path d={`M -44 -128 Q ${-92 - 8 * sq} -80 -62 -14`} fill="none" stroke={P.packD} strokeWidth={8} />}
    <path d={`M -20 -156 Q ${-19 + 6 * taut} ${-178 - 18 * taut} 0 ${-178 - 18 * taut} Q ${19 - 6 * taut} ${-178 - 18 * taut} 20 -156`} fill="none" strokeWidth={17} /><path d={`M -20 -156 Q ${-19 + 6 * taut} ${-178 - 18 * taut} 0 ${-178 - 18 * taut} Q ${19 - 6 * taut} ${-178 - 18 * taut} 20 -156`} fill="none" stroke={P.packD} strokeWidth={7} />
    <path d="M -70 -20 Q -76 -160 0 -162 Q 76 -160 70 -20 Q 68 2 46 2 H -46 Q -68 2 -70 -20 Z" fill={P.pack} /><path d="M -66 -20 Q -72 -152 -14 -157 Q -48 -130 -46 -4 Q -64 -4 -66 -20 Z" fill={P.packD} stroke="none" /><path d="M 44 -132 Q 60 -110 60 -60" stroke="#8DB8EE" strokeWidth={6} fill="none" opacity={0.75} />
    <path d="M -52 -102 Q 0 -128 52 -102" stroke={INK} strokeWidth={13} fill="none" /><path d="M -52 -102 Q 0 -128 52 -102" stroke={P.mustard} strokeWidth={6} fill="none" strokeDasharray="5 5" /><path d="M 48 -103 l 7 21" stroke={INK} strokeWidth={11} /><path d="M 48 -103 l 7 21" stroke={P.mustard} strokeWidth={6} />
    <path d="M -46 -66 H 46 Q 52 -66 51 -56 L 48 -16 Q 47 -8 38 -8 H -38 Q -47 -8 -48 -16 L -51 -56 Q -52 -66 -46 -66 Z" fill="#3B78CB" /><path d="M -40 -54 H 40" stroke={P.mustard} strokeWidth={6} />
  </g></g>
);
const feather = (len: number, wd: number) => `M 0 0 C ${len * 0.3} ${-wd} ${len * 0.8} ${-wd * 1.05} ${len} ${-wd * 0.12} C ${len * 0.82} ${wd * 0.62} ${len * 0.3} ${wd * 0.62} 0 0`;
/** One ink wing (side −1 left, +1 right), root at the origin. k = drawn amount. */
export const Wing: React.FC<{side: -1 | 1; k?: number; c?: string; w?: number; fill?: string}> = ({side, k = 1, c = '#1B2A4C', w = 6, fill = 'none'}) => (
  <g transform={`scale(${side} 1)`} fill={fill} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
    {N(12).map((i) => { const row = i < 7 ? 0 : 1; const j = row ? i - 7 : i; const a = row ? -50 + j * 21 : -66 + j * 17; const len = row ? 128 - j * 9 : 262 - Math.abs(j - 1.6) * 24 - j * 9; const q = Math.min(1, Math.max(0, k * 12.6 - i)); return q > 0 && <g key={i} transform={`translate(${row ? 14 + j * 3 : 20 + j * 4} ${row ? -8 + j * 7 : -20 + j * 13}) rotate(${a})`}><path d={feather(len, row ? 21 : 27)} pathLength={1} strokeDasharray={`${q} 1.2`} /><path d={`M ${len * 0.16} -2 L ${len * 0.72} -5`} strokeWidth={w * 0.55} opacity={0.6 * q} /></g>; })}
  </g>
);
export const Phone: React.FC<{x: number; y: number; r?: number; s?: number; lit?: number; warm?: number}> = ({x, y, r = 0, s = 1, lit = 1, warm = 0}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke="none"><circle r={120} fill={warm > 0.5 ? 'url(#gA)' : 'url(#gC)'} opacity={0.55 * lit} /><rect x={-30} y={-54} width={60} height={108} rx={11} fill="#0A1626" stroke={INK} strokeWidth={7} /><rect x={-22} y={-45} width={44} height={90} rx={6} fill={mixc('#10303A', mixc('#CFFBF7', '#FFE7C4', warm), lit)} /></g>;
/** Back of a hand-held phone: what the other person sees. */
export const PhoneBack: React.FC<{x: number; y: number; r?: number; s?: number; lit?: number}> = ({x, y, r = 0, s = 1, lit = 1}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><ellipse cy={-60} rx={120} ry={90} fill="url(#gC)" opacity={0.6 * lit} /><rect x={-32} y={-56} width={64} height={112} rx={12} fill="#2A3A55" stroke={INK} strokeWidth={7} /><circle cx={-14} cy={-38} r={7} fill="#0A1626" stroke="#6F87A8" strokeWidth={3} /></g>;
/** Open notebook, last page. Children are drawn on the page, centred. */
export const Notebook: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; children?: React.ReactNode}> = ({x, y, s = 1, r = 0, o = 1, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><path d="M -396 -290 H 404 V 306 H -388 Z" fill="#03141B" opacity={0.35} /><rect x={-392} y={-300} width={784} height={592} rx={18} fill="#1D6A73" stroke={INK} strokeWidth={9} /><rect x={-374} y={-286} width={748} height={564} rx={8} fill="#F7F1DE" stroke={INK} strokeWidth={6} />{N(11).map((i) => <path key={i} d={`M -360 ${-226 + i * 46} H 360`} stroke="#8FB9C4" strokeWidth={3} opacity={0.55} />)}<path d="M -300 -284 V 276" stroke="#E08C78" strokeWidth={3} opacity={0.6} />{N(13).map((i) => <g key={i}><circle cx={-346} cy={-256 + i * 42} r={8} fill="#1D6A73" stroke={INK} strokeWidth={4} /><path d={`M -346 ${-256 + i * 42} q -44 -22 -48 4 q 6 18 40 6`} stroke={INK} strokeWidth={9} fill="none" /><path d={`M -346 ${-256 + i * 42} q -44 -22 -48 4 q 6 18 40 6`} stroke="#C7D6DB" strokeWidth={4} fill="none" /></g>)}{children}</g>
);
export const NoteShut: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-78} y={-54} width={156} height={108} rx={9} fill="#1D6A73" stroke={INK} strokeWidth={7} /><rect x={-40} y={-26} width={86} height={30} rx={5} fill={P.ivory} stroke={INK} strokeWidth={4} /><path d="M -60 -50 V 50" stroke="#0F4149" strokeWidth={9} /></g>;
export const Drop: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M 0 -26 Q 17 -2 13 6 A 13.5 13.5 0 0 1 -13 6 Q -17 -2 0 -26 Z" fill="#CFFBF7" stroke={INK} strokeWidth={4} /><circle cx={-5} cy={-1} r={4} fill="#fff" /></g>;
/** Three small lights: typing, rain, floor. */
export const Three: React.FC<{t: number; x: number; y: number; gap: number; r: number; o?: number; flat?: number; sy?: number}> = ({t, x, y, gap, r, o = 1, flat = 0, sy = 0}) => <g opacity={o} stroke="none">{N(3).map((i) => { const j = (0.5 + 0.5 * Math.sin(t * 6.2 - i * 0.9)) * (1 - flat); return <g key={i} transform={`translate(${x + (i - 1) * gap} ${y + (i - 1) * sy - 10 * j})`}><ellipse rx={r * 3.4} ry={r * 3.4 * (1 - 0.55 * flat)} fill="url(#gC)" opacity={0.7} /><ellipse rx={r * (1 + 1.2 * flat)} ry={r * (1 - 0.62 * flat)} fill={P.cyan} /><ellipse cx={-r * 0.3} cy={-r * 0.3} rx={r * 0.3} ry={r * 0.25 * (1 - 0.5 * flat)} fill="#fff" opacity={0.9} /></g>; })}</g>;
export const Defs: React.FC = () => <svg width={0} height={0} style={{position: 'absolute'}}><defs>
  {([['gC', P.cyan], ['gI', P.ivory], ['gA', P.amber], ['gP', P.peach], ['gK', '#02090D']] as const).map(([id, c]) => <radialGradient key={id} id={id}><stop offset="0" stopColor={c} stopOpacity={0.9} /><stop offset="0.35" stopColor={c} stopOpacity={0.35} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient>)}
  <linearGradient id="shaft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.55} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></linearGradient>
  <linearGradient id="bot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={P.deep} stopOpacity={0} /><stop offset="0.4" stopColor={P.deep} stopOpacity={0.45} /><stop offset="1" stopColor={P.deep} stopOpacity={0.72} /></linearGradient>
  <radialGradient id="vig" cx="0.5" cy="0.44" r="0.78"><stop offset="0.55" stopColor={P.deep} stopOpacity={0} /><stop offset="1" stopColor={P.deep} stopOpacity={0.62} /></radialGradient>
  <filter id="b6" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={6} /></filter><filter id="b14" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={14} /></filter>
  <filter id="shade" x="-20%" y="-10%" width="140%" height="120%"><feColorMatrix values="0 0 0 0 0.09  0 0 0 0 0.12  0 0 0 0 0.28  0 0 0 0.62 0" /><feGaussianBlur stdDeviation={3} /></filter>
</defs></svg>;
export {FACE, INK, bell, faceAt, lerp, mixc, rnd, sm, smooth, walkPose};
export type {FaceParams, Pose};
