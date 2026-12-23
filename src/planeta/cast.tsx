import React from 'react';
import {make} from '../aquelnap/components/Cast';
import {FACE, FaceParams, faceAt} from '../colapso/components/ParamFace';
import {EyeDetail, INK, Look, Pose, SKIN, SKIN_SHADE, StickProps} from '../colapso/components/Stickman';
import {lerp, rnd, sm, smooth, bell, mixc} from '../r444/components/flat';
import GL from '../baile/data/glyphs.json';
import EXTRA from './data/glyphs.json';
import {P, b, cnt} from './data/timeline';

/** Letters the previous film never needed (D, X…), added in memory only. */
Object.assign((GL as unknown as Record<string, {g: object}>).B.g, EXTRA.B);
Object.assign((GL as unknown as Record<string, {g: object}>).A.g, EXTRA.A);

const base = {skin: SKIN, skinShade: SKIN_SHADE};
/** She: short coral jacket, dark trousers, gold hoops, coral trainers. He: electric-blue overshirt on an ivory tee. */
const HER: Look = {...base, top: '#DAFA58', topShade: '#AFCB38', trim: P.gold, hair: '#1B1222', long: true, legs: '#2B2742', shoes: P.coral, hoop: P.gold, bracelet: P.gold};
const HIM: Look = {...base, top: '#FFF6E2', topShade: '#DCCDB0', trim: '#C9B68F', hair: '#17121C', messy: true, legs: '#4A4660', shoes: '#FFFFFF'};
export const JK = {her: {k: 1, color: P.coral, shade: '#C4233F', trim: '#FFD3DA', len: 74}, him: {k: 1, color: P.blue, shade: '#1F38C4', trim: '#C9D3FF'}};
const HerR = make(HER, 'tee');
const HimR = make(HIM, 'tee');
const F = {color: '', silK: 'silK', silC: 'silC', silB: 'silB', silP: 'silP', silL: 'silL', sticker: 'sticker', pencil: 'pencil'};
export type Style = keyof typeof F;
/** Extra ink finishes for this piece (the shared ones come from the previous project's kit). */
export const Inks: React.FC = () => <svg width={0} height={0} style={{position: 'absolute'}}><defs>{([['silC', P.coral], ['silB', P.blue], ['silP', P.paper], ['silL', P.lime]] as const).map(([id, c]) => <filter key={id} id={`p${id}`} x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB"><feFlood floodColor={c} /><feComposite in2="SourceAlpha" operator="in" /></filter>)}<pattern id="dots" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx={9} cy={9} r={4} fill={P.ink} /></pattern></defs></svg>;
export type RP = {t: number; x: number; y: number; s?: number; sx?: number; st?: Style; face?: FaceParams; gaze?: {x: number; y: number}; turn?: number; pose?: Pose; back?: boolean; close?: number; wind?: number; reflect?: EyeDetail['reflect']; dilate?: number; rim?: number; rimColor?: string; dir?: -1 | 1; o?: number; seed?: number; shadow?: number; r?: number; over?: React.ReactNode};
const Rig: React.FC<RP & {who: 'her' | 'him'}> = ({who, t, x, y, s = 1, sx = 1, st = 'color', face = FACE.neutral, gaze = {x: 0, y: 0}, turn = 0, pose = {}, back, close = 0, wind = 0, reflect, dilate, rim = 0.9, rimColor = P.gold, dir = 1, o = 1, seed, shadow = 0, r = 0, over}) => {
  if (o <= 0.005) return null;
  const R = who === 'her' ? HerR : HimR;
  const eye = {...(who === 'her' ? {iris: '#5A2F18', iris2: '#D59A4A', lashes: 1} : {iris: '#1E2A4A', iris2: '#5B78C9'}), lightX: dir, reflect, dilate};
  const p = {t, x: 0, y: 0, seed: seed ?? (who === 'him' ? 5 : 7), face, gaze, turn, pose, back, closeEyes: close, wind, rim: rim * 0.62, rimColor, lightSide: dir, shadow: false, eye, jacket: JK[who]} as unknown as StickProps;
  const id = F[st];
  const fl = !id ? undefined : id === 'sticker' || id === 'pencil' || id === 'silK' ? `url(#${id})` : `url(#p${id})`;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * sx} ${s})`} opacity={o}>{shadow > 0 && <ellipse cy={5} rx={104} ry={14} fill={P.ink} opacity={shadow} />}<g filter={fl}><R {...p} /></g>{over}</g>;
};
export const Her: React.FC<RP> = (p) => <Rig who="her" {...p} />;
export const Him: React.FC<RP> = (p) => <Rig who="him" {...p} />;

/* ------------------------------------------------------------------ THE STEP
   Four counts, always the same, so the audience can recognise it: slide · orbit · cross · point up.
   Her left foot is the planted one: it never moves in the world. */
type K = {dx: number; R: [number, number]; L: [number, number]; hl: [number, number]; hr: [number, number]; lean: number; tilt: number; bob: number; turn: number};
const STEP: K[] = [
  {dx: 34, L: [-36, 0], R: [146, 0], hl: [-164, -330], hr: [168, -470], lean: 8, tilt: 6, bob: -22, turn: 0.45},
  {dx: -26, L: [-36, 0], R: [30, -128], hl: [-112, -588], hr: [104, -594], lean: -4, tilt: -6, bob: 12, turn: -0.15},
  {dx: -30, L: [-36, 0], R: [-112, 0], hl: [-172, -400], hr: [40, -318], lean: -8, tilt: -8, bob: -16, turn: -0.5},
  {dx: 0, L: [-36, 0], R: [44, 0], hl: [-104, -268], hr: [124, -596], lean: 4, tilt: 9, bob: 4, turn: 0.2},
];
/** Snap into the pose with a little anticipation and overshoot, then breathe on it. */
const snap = (f: number) => { if (f < 0.12) return -0.07 * Math.sin((f / 0.12) * Math.PI); const k = Math.min(1, (f - 0.12) / 0.42); return k >= 1 ? 1 : 1 + 2.1 * (k - 1) ** 3 + 1.1 * (k - 1) ** 2; };
/** c = count (float). clumsy 0..1 adds his wobble. Returns pose and body travel so the planted foot stays put. */
export const paso = (c: number, clumsy = 0, t = 0): {dx: number; pose: Pose; turn: number} => {
  const i = ((Math.floor(c) % 4) + 4) % 4;
  const f = c - Math.floor(c);
  const A = STEP[(i + 3) % 4];
  const Z = STEP[i];
  const k = snap(f);
  const m = (a: number, z: number) => lerp(a, z, k);
  const wob = clumsy * Math.sin(t * 13) * 7;
  const dx = m(A.dx, Z.dx) + clumsy * 12 * Math.sin(t * 5);
  const hop = Math.sin(Math.min(1, Math.max(0, (f - 0.1) / 0.45)) * Math.PI);
  const pt = (a: [number, number], z: [number, number], lift: number) => ({x: m(a[0], z[0]) - dx, y: Math.min(0, m(a[1], z[1]) - (a[0] !== z[0] ? lift * hop : 0))});
  const arm = (a: [number, number], z: [number, number], sg: number) => ({x: m(a[0], z[0]) * (1 - 0.25 * clumsy) + clumsy * sg * 26 * Math.sin(t * 9 + sg), y: m(a[1], z[1]) * (1 - 0.1 * clumsy) + clumsy * 24 * Math.cos(t * 8)});
  return {dx, turn: m(A.turn, Z.turn), pose: {footL: pt(A.L, Z.L, 0), footR: pt(A.R, Z.R, 26), handL: arm(A.hl, Z.hl, -1), handR: arm(A.hr, Z.hr, 1), lean: m(A.lean, Z.lean) + wob, tilt: m(A.tilt, Z.tilt) - wob * 0.7, bob: m(A.bob, Z.bob) + 5 * Math.sin(f * Math.PI * 2)}};
};
export const DanceHer: React.FC<Omit<RP, 'pose' | 'turn'> & {c?: number; still?: number}> = ({c, t, x, s = 1, wind = 0, still = 0, ...p}) => { const d = paso(c ?? cnt(t)); const f = (((c ?? cnt(t)) % 1) + 1) % 1; return <Her {...p} t={t} s={s} x={x + d.dx * s * (1 - still)} pose={d.pose} turn={d.turn} wind={wind + 1.5 * Math.sin(Math.min(1, f * 1.5) * Math.PI) * (Math.floor(c ?? cnt(t)) % 2 ? 1 : -1)} />; };
export const DanceHim: React.FC<Omit<RP, 'pose' | 'turn'> & {c?: number; clumsy?: number}> = ({c, t, x, s = 1, clumsy = 0, ...p}) => { const d = paso(c ?? cnt(t), clumsy, t); return <Him {...p} t={t} s={s} x={x + d.dx * s} pose={d.pose} turn={d.turn} />; };

/** Coral trainer in detail, sole on y = 0, toe to the right; 520 units long. */
export const Shoe: React.FC<{squash?: number}> = ({squash = 0}) => (
  <g transform={`scale(${1 + 0.05 * squash} ${1 - 0.1 * squash})`} stroke={P.ink} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round">
    <path d="M -150 -236 L -140 -3600 L -30 -3600 L -8 -240 Z" fill="#2B2742" /><path d="M -166 -262 Q -80 -232 6 -262 L 0 -200 Q -80 -178 -160 -200 Z" fill="#FFF6E2" /><path d="M -158 -232 Q -80 -206 2 -232" stroke={P.coral} strokeWidth={9} fill="none" />
    <path d="M -206 -48 Q -222 -170 -172 -214 Q -90 -186 4 -214 Q 40 -150 110 -124 Q 236 -104 288 -48 Z" fill={P.coral} />
    <path d="M -206 -48 Q -214 -120 -196 -168 Q -140 -150 -116 -48 Z" fill="#C4233F" /><path d="M 168 -106 Q 246 -92 288 -48 L 150 -48 Q 138 -84 168 -106 Z" fill="#FFF6E2" /><circle cx={206} cy={-72} r={5} fill={P.ink} stroke="none" /><circle cx={230} cy={-64} r={5} fill={P.ink} stroke="none" />
    <path d="M -96 -60 C -20 -60 40 -80 92 -122 C 60 -60 10 -52 -96 -52 Z" fill={P.lime} strokeWidth={7} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${6 + i * 27} ${-190 + i * 21} L ${50 + i * 25} ${-206 + i * 22}`} stroke="#FFF6E2" strokeWidth={13} />)}<path d="M 14 -204 q -46 -34 -58 4 q 20 22 58 -4 q 18 -46 48 -24 q 0 30 -48 24" fill="none" stroke="#FFF6E2" strokeWidth={9} />
    <path d="M -216 -52 H 294 Q 306 -20 276 0 H -190 Q -224 -10 -216 -52 Z" fill="#FFF6E2" /><path d="M -210 -26 H 296" stroke={P.coral} strokeWidth={9} /><path d="M -170 -2 v -12 M -120 -2 v -12 M -70 -2 v -12 M -20 -2 v -12 M 30 -2 v -12 M 80 -2 v -12 M 130 -2 v -12 M 180 -2 v -12 M 230 -2 v -12" strokeWidth={6} /><path d="M -188 -196 Q -196 -130 -188 -70" stroke="#FFB3BE" strokeWidth={9} fill="none" />
  </g>
);
/** Tiny printed walker for the crowd: 0/1 = the two steps. */
export const Mini: React.FC<{step: number; c: string; arm?: number}> = ({step, c, arm = 0}) => <g stroke={c} fill={c} strokeLinecap="round"><circle cy={-33} r={7.4} stroke="none" /><rect x={-5.5} y={-25} width={11} height={15} rx={5} stroke="none" /><path d={step ? 'M -2 -11 L -7 0 M 2 -11 L 8 -1' : 'M -1 -11 L -1 0 M 1 -11 L 2 0'} strokeWidth={3.2} fill="none" /><path d={arm ? 'M -4 -22 L -10 -34 M 4 -22 L 10 -34' : step ? 'M -4 -22 L -9 -14 M 4 -22 L 9 -16' : 'M -4 -22 L -5 -12 M 4 -22 L 5 -12'} strokeWidth={2.8} fill="none" /></g>;
export {FACE, faceAt, INK, b, bell, lerp, mixc, rnd, sm, smooth};
