import React, {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import {make} from '../aquelnap/components/Cast';
import {FACE, FaceParams, faceAt} from '../colapso/components/ParamFace';
import {INK, Look, Pose, SKIN, SKIN_SHADE, StickProps} from '../colapso/components/Stickman';
import {bell, lerp, mixc, rnd, sm, smooth} from '../r444/components/flat';
import {DOTS, P, SRT_FILE} from './data/timeline';

export const SANS = "'MontLQF', sans-serif";
export const SERIF = "'BodoniLQF', serif";
if (typeof document !== 'undefined') [['MontLQF', 'Montserrat-latin.woff2', '100 900'], ['BodoniLQF', 'Bodoni.ttf', '900']].forEach(([n, f, wt]) => { const h = delayRender(n); new FontFace(n, `url(${staticFile(`ciento/fonts/${f}`)})`, {weight: wt}).load().then((x) => { document.fonts.add(x); continueRender(h); }).catch(() => continueRender(h)); });
export const N = (n: number) => Array.from({length: n}).map((_, i) => i);
export const Sc: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'hidden'}}>{children}</svg>;

/* ------------------------------------------------------------------ lyrics: read from the supplied SRT */
export type Cue = {a: number; z: number; lines: string[]};
const ts = (s: string) => { const [h, m, x] = s.trim().split(':'); return +h * 3600 + +m * 60 + parseFloat(x.replace(',', '.')); };
export const useCues = (): Cue[] => {
  const [c, setC] = useState<Cue[]>([]);
  const [h] = useState(() => delayRender('srt'));
  useEffect(() => { fetch(staticFile(SRT_FILE)).then((r) => r.text()).then((x) => { setC(x.replace(/^\uFEFF/, '').trim().split(/\r?\n\s*\r?\n/).map((b) => { const L = b.split(/\r?\n/); const [a, z] = L[1].split('-->'); return {a: ts(a), z: ts(z), lines: L.slice(2).map((l) => l.trim()).filter(Boolean)}; })); continueRender(h); }); }, [h]);
  return c;
};

/* ------------------------------------------------------------------ cast */
const base = {skin: SKIN, skinShade: SKIN_SHADE};
const HIM: Look = {...base, top: '#EDE6D6', topShade: '#C9C0AC', trim: '#B4AB97', hair: '#141722', messy: true, legs: '#2B3A55', shoes: '#FFFFFF'};
const HER: Look = {...base, top: '#5C86A8', topShade: '#44688A', trim: '#CFE3F2', hair: '#2A1B1E', long: true, starEar: '#FFF3DA', legs: '#2A2F45', shoes: '#F4E6C8'};
const JK = {him: {k: 1, color: '#0F6375', shade: '#0A4452', trim: '#7FD6E4'}, her: {k: 1, color: '#F4E6C8', shade: '#D3BE97', trim: '#FFFFFF', len: -46}};
const HimR = make(HIM, 'tee');
const HerR = make(HER, 'tee');
export type RP = {who: 'him' | 'her'; t: number; x: number; y: number; s?: number; face?: FaceParams; gaze?: {x: number; y: number}; turn?: number; pose?: Pose; back?: boolean; wind?: number; rim?: number; rimColor?: string; dir?: -1 | 1; o?: number; close?: number; shadow?: boolean; filter?: string};
export const Fig: React.FC<RP> = ({who, t, x, y, s = 1, face = FACE.neutral, gaze = {x: 0, y: 0}, turn = 0, pose = {}, back, wind = 0, rim = 0.75, rimColor = P.cyan, dir = 1, o = 1, close = 0, shadow, filter}) => {
  if (o <= 0.004) return null;
  const R = who === 'her' ? HerR : HimR;
  const p = {t, x: 0, y: 0, seed: who === 'him' ? 5 : 7, face, gaze, turn, pose, back, closeEyes: close, wind, rim, rimColor, lightSide: dir, shadow: false, eye: who === 'her' ? {iris: '#4A2A1C', iris2: '#C58C54', lashes: 1, lightX: dir} : {iris: '#12283F', iris2: '#4E93B8', lightX: dir}, jacket: who === 'her' && pose.seat ? {...JK.her, len: 0} : JK[who]} as unknown as StickProps;
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} filter={filter}>{shadow && <ellipse cx={46} cy={8} rx={150} ry={15} fill={P.ink} opacity={0.5} />}<R {...p} /></g>;
};
/** World point → hand coordinates of a figure at (x, y) with scale s. */
export const hb = (wx: number, wy: number, x: number, y: number, s: number) => ({x: (wx - x) / s, y: (wy - y) / s});
export const mixPt = (a: {x: number; y: number}, b: {x: number; y: number}, k: number) => ({x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k)});

/* ------------------------------------------------------------------ props */
export const starD = (r: number, q = 0.45) => N(10).map((i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5; const R = i % 2 ? r * q : r; return `${i ? 'L' : 'M'} ${(Math.cos(a) * R).toFixed(2)} ${(Math.sin(a) * R).toFixed(2)}`; }).join(' ') + ' Z';
export const heartD = (s: number) => `M 0 ${0.92 * s} C ${-0.5 * s} ${0.5 * s} ${-1.06 * s} ${0.1 * s} ${-1.02 * s} ${-0.42 * s} C ${-0.98 * s} ${-0.98 * s} ${-0.25 * s} ${-1.06 * s} 0 ${-0.48 * s} C ${0.25 * s} ${-1.06 * s} ${0.98 * s} ${-0.98 * s} ${1.02 * s} ${-0.42 * s} C ${1.06 * s} ${0.1 * s} ${0.5 * s} ${0.5 * s} 0 ${0.92 * s} Z`;
/** The typing dots. on[i] = 0..1. */
export const Dots: React.FC<{t: number; on: number[]; x?: number; y?: number; k?: number; c?: string; ph?: number}> = ({t, on, x = DOTS.x, y = DOTS.y, k = 1, c = P.cyan, ph = 0}) => <g>{on.map((o, i) => { const j = 0.5 + 0.5 * Math.sin(((t + ph) / 0.9375) * Math.PI * 2 - i * 0.9); const yy = y - 9 * k * j; return o > 0.01 && <g key={i} opacity={o}><circle cx={x + (i - 1) * DOTS.gap * k} cy={yy} r={DOTS.r * 3 * k} fill="url(#glowC)" opacity={0.55 + 0.3 * j} /><circle cx={x + (i - 1) * DOTS.gap * k} cy={yy} r={DOTS.r * k * (0.85 + 0.15 * o)} fill={c} /><circle cx={x + (i - 1) * DOTS.gap * k - 4 * k} cy={yy - 5 * k} r={4.4 * k} fill="#fff" opacity={0.9} /></g>; })}</g>;
export const Phone: React.FC<{x: number; y: number; r?: number; s?: number; lit?: number; children?: React.ReactNode}> = ({x, y, r = 0, s = 1, lit = 1, children}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><circle r={95} fill="url(#glowC)" opacity={0.6 * lit} /><rect x={-27} y={-50} width={54} height={100} rx={10} fill="#0A1626" stroke={INK} strokeWidth={6} /><rect x={-20} y={-42} width={40} height={84} rx={5} fill={mixc('#12304C', P.sky, lit)} />{children}</g>;
export const Cup: React.FC<{x: number; y: number; t: number; o?: number; steam?: number; c?: string; spoon?: number}> = ({x, y, t, o = 1, steam = 1, c = P.ivory, spoon}) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <ellipse cy={3} rx={50} ry={9} fill="#C8D9E6" stroke={INK} strokeWidth={5} />{spoon !== undefined && <path d={`M ${11 * Math.cos(spoon)} ${-40 + 4 * Math.sin(spoon)} L ${30 * Math.cos(spoon) - 14} ${-92}`} stroke={INK} strokeWidth={11} strokeLinecap="round" />}{spoon !== undefined && <path d={`M ${11 * Math.cos(spoon)} ${-40 + 4 * Math.sin(spoon)} L ${30 * Math.cos(spoon) - 14} ${-92}`} stroke="#DDE9F2" strokeWidth={5} strokeLinecap="round" />}
    <path d="M -31 -48 H 31 Q 31 -4 0 -2 Q -31 -4 -31 -48 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M 31 -38 Q 54 -38 48 -20 Q 42 -10 25 -15" fill="none" stroke={INK} strokeWidth={6} /><path d="M -30 -32 H 30" stroke={P.cyan} strokeWidth={6} /><ellipse cy={-48} rx={31} ry={6} fill="#4B2E22" stroke={INK} strokeWidth={4} />
    {steam > 0 && [-12, 10].map((q, i) => { const f = (t * 0.55 + i * 0.5) % 1; return <path key={q} d={`M ${q} ${-58 - 46 * f} q ${13 * Math.sin(t * 2 + i)} -18 4 -34 q ${-13 * Math.sin(t * 2 + i)} -18 ${10 + 14 * f} -34`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5 * steam * Math.sin(Math.PI * f)} />; })}
  </g>
);
/** Trainer in detail: sole on y = 0, toe to the right. */
export const Shoe: React.FC<{c: string; d: string; line: string; leg: string; star?: boolean}> = ({c, d, line, leg, star}) => (
  <g stroke={INK} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round">
    <path d="M -150 -236 L -140 -3600 L -30 -3600 L -8 -240 Z" fill={leg} /><path d="M -166 -262 Q -80 -232 6 -262 L 0 -200 Q -80 -178 -160 -200 Z" fill="#FFF6E2" />
    <path d="M -206 -48 Q -222 -170 -172 -214 Q -90 -186 4 -214 Q 40 -150 110 -124 Q 236 -104 288 -48 Z" fill={c} /><path d="M -206 -48 Q -214 -120 -196 -168 Q -140 -150 -116 -48 Z" fill={d} /><path d="M 168 -106 Q 246 -92 288 -48 L 150 -48 Q 138 -84 168 -106 Z" fill="#FFFFFF" />
    {star ? <g transform="translate(-24 -104) rotate(-10)"><path d={starD(48)} fill={P.cyan} strokeWidth={8} /></g> : <path d="M -96 -60 C -20 -60 40 -80 92 -122 C 60 -60 10 -52 -96 -52 Z" fill={line} strokeWidth={7} />}
    {N(4).map((i) => <path key={i} d={`M ${6 + i * 27} ${-190 + i * 21} L ${50 + i * 25} ${-206 + i * 22}`} stroke={star ? P.cyan : '#D5DEE6'} strokeWidth={13} />)}<path d="M 14 -204 q -46 -34 -58 4 q 20 22 58 -4 q 18 -46 48 -24 q 0 30 -48 24" fill="none" stroke={star ? P.cyan : '#D5DEE6'} strokeWidth={9} />
    <path d="M -216 -52 H 294 Q 306 -20 276 0 H -190 Q -224 -10 -216 -52 Z" fill="#FFFFFF" /><path d="M -210 -26 H 296" stroke={line} strokeWidth={9} />{N(9).map((i) => <path key={i} d={`M ${-170 + i * 50} -2 v -12`} strokeWidth={6} />)}
  </g>
);
/** City bus, side view, heading right. Origin at road level under its middle. */
export const Bus: React.FC<{x: number; y: number; s?: number; t: number; roll?: number; o?: number}> = ({x, y, s = 1, t, roll = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke={INK} strokeWidth={9} strokeLinejoin="round">
    <path d="M 640 -90 L 1500 -10 L 1500 90 L 640 -40 Z" fill={P.ivory} opacity={0.16} stroke="none" />
    <rect x={-650} y={-430} width={1300} height={380} rx={46} fill="#1579B8" /><rect x={-650} y={-190} width={1300} height={34} fill={P.ivory} strokeWidth={0} /><rect x={-650} y={-140} width={1300} height={14} fill={P.cyan} strokeWidth={0} />
    {N(7).map((i) => <g key={i}><rect x={-610 + i * 158} y={-390} width={136} height={172} rx={14} fill="#CDEFFF" strokeWidth={8} />{rnd(i + 3) > 0.35 && <path d={`M ${-576 + i * 158} -222 v -46 q 0 -26 18 -30 a 26 26 0 1 1 28 0 q 18 4 18 30 v 46 Z`} fill="#0D3F63" strokeWidth={0} opacity={0.85} />}<path d={`M ${-596 + i * 158} -240 l 60 -138`} stroke="#fff" strokeWidth={12} opacity={0.5} /></g>)}
    <path d="M 508 -390 H 620 Q 640 -390 640 -360 V -200 H 508 Z" fill="#E9F9FF" strokeWidth={8} /><rect x={612} y={-128} width={32} height={34} rx={8} fill={P.ivory} strokeWidth={6} /><rect x={-650} y={-128} width={20} height={40} fill="#FF5B5B" strokeWidth={5} />
    {[-400, 380].map((q) => <g key={q} transform={`translate(${q} -46) rotate(${roll + t * 0})`}><circle r={64} fill="#0A1220" /><circle r={32} fill="#8FB4CC" strokeWidth={7} />{N(5).map((i) => <circle key={i} cx={20 * Math.cos(i * 1.2566)} cy={20 * Math.sin(i * 1.2566)} r={4} fill={INK} strokeWidth={0} />)}</g>)}
  </g>
);
export const Defs: React.FC = () => <svg width={0} height={0} style={{position: 'absolute'}}><defs>
  {([['glowC', P.cyan], ['glowI', P.ivory], ['glowA', P.amber], ['glowK', '#000814']] as const).map(([id, c]) => <radialGradient key={id} id={id}><stop offset="0" stopColor={c} stopOpacity={0.9} /><stop offset="0.35" stopColor={c} stopOpacity={0.35} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient>)}
  <linearGradient id="skyN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#071B33" /><stop offset="0.6" stopColor="#0E4672" /><stop offset="1" stopColor="#1C80B8" /></linearGradient><linearGradient id="skyM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6E3B4E" /><stop offset="0.55" stopColor="#D77B4F" /><stop offset="1" stopColor="#FFC98A" /></linearGradient>
  <linearGradient id="seaN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A78AE" /><stop offset="1" stopColor="#08294A" /></linearGradient><linearGradient id="seaM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F0A266" /><stop offset="1" stopColor="#7A3F4A" /></linearGradient>
  <linearGradient id="floorN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#123A5C" /><stop offset="0.5" stopColor="#0A2440" /><stop offset="1" stopColor={P.deep} /></linearGradient><linearGradient id="floorM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9A5A44" /><stop offset="1" stopColor="#3A1F2C" /></linearGradient>
  <pattern id="ht" width={20} height={20} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={10} cy={10} r={4.2} fill={P.cyan} /></pattern>
  <filter id="edge" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="4" result="d" /><feComposite in="d" in2="SourceAlpha" operator="out" result="e" /><feFlood floodColor={P.cyan} /><feComposite in2="e" operator="in" /></filter>
</defs></svg>;
export {FACE, INK, bell, faceAt, lerp, mixc, rnd, sm, smooth};
export type {FaceParams, Pose};
