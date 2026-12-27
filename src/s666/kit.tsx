import React from 'react';
import {FACE, FaceParams, faceAt} from '../colapso/components/ParamFace';
import {INK, Look, Pose, SKIN, SKIN_SHADE, Stickman} from '../colapso/components/Stickman';
import {Hand, N, Pt, bell, hb, kf, lerp, mix, mixc, rnd, sm, smooth, useUid, wob} from '../yogurcito/kit';
import {HAND} from '../baile/components/kit';
import {SANS, SERIF} from '../voodoo/kit';
import {P, bt, pulse} from './data/timeline';
export {FACE, HAND, Hand, INK, N, P, SANS, SERIF, bell, bt, faceAt, hb, kf, lerp, mix, mixc, pulse, rnd, sm, smooth, useUid, wob};
export type {FaceParams, Pose, Pt};
export type SP = {t: number};
/* ---------------------------------------------------------------- cast */
const base = {skin: SKIN, skinShade: SKIN_SHADE};
const HIM: Look = {...base, top: '#F7F3EA', topShade: '#CFCBC6', trim: '#FFFFFF', hair: '#15131C', hairStyle: 'fade', legs: '#262B3C', shoes: '#FFF6E6'};
const BLUE: Look = {...base, top: '#F2E7D2', topShade: '#CDBFA6', trim: '#FFFFFF', hair: '#2B1A22', hairStyle: 'braid', hoop: P.gold, legs: '#1E2452', shoes: '#FFF6E6'};
const CORAL: Look = {...base, top: P.coral, topShade: '#CF5644', trim: '#FFD9CC', hair: '#5A2A1E', hairStyle: 'bob', legs: '#3B3F63', shoes: P.coral};
const JK = {he: {k: 1, color: '#1B1D29', shade: '#0F1018', trim: P.ivory, len: -10}, blue: {k: 1, color: '#2747E0', shade: '#1A2E9C', trim: '#9DB2FF', len: 20}};
export type FP = {who: 'he' | 'blue' | 'coral'; t: number; x: number; y: number; s?: number; face?: FaceParams; gaze?: Pt; turn?: number; pose?: Pose; back?: boolean; wind?: number; rim?: number; rimColor?: string; dir?: -1 | 1; o?: number; close?: number; r?: number; sx?: number; filter?: string; still?: boolean; seams?: [number, number]};
export const Fig: React.FC<FP> = ({who, t, x, y, s = 1, face = FACE.neutral, gaze = {x: 0, y: 0}, turn = 0, pose = {}, back, wind = 0.15, rim = 0.9, rimColor = P.turq, dir = 1, o = 1, close = 0, r = 0, sx = 1, filter, still, seams = [1, 1]}) => {
  if (o <= 0.004) return null;
  const look = who === 'he' ? {...HIM, seams: {c: P.gold, l: seams[0], r: seams[1]}} : who === 'blue' ? BLUE : CORAL;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * sx} ${s})`} opacity={o} filter={filter}><Stickman look={look} outfit={who === 'coral' ? 'sweater' : 'tee'} seed={who === 'he' ? 5 : who === 'blue' ? 7 : 12} t={still ? 1.1 : t} x={0} y={0} face={face} gaze={gaze} turn={turn} pose={pose} back={back} closeEyes={close} wind={wind} rim={rim} rimColor={rimColor} lightSide={dir} shadow={false} jacket={who === 'he' ? JK.he : who === 'blue' ? JK.blue : undefined} eye={who === 'he' ? {iris: '#2A1D1A', iris2: '#8A5A3C', lightX: dir} : who === 'blue' ? {iris: '#2B1A14', iris2: '#B0703E', lashes: 1, lightX: dir} : {iris: '#1E2E22', iris2: '#6C9A6C', lashes: 1, lightX: dir}} /></g>;
};
export const walk = (d: number, f = 1): Pose => { const p = (d / 170) * Math.PI; return {footL: {x: 46 * Math.sin(p) * f, y: -28 * Math.max(0, Math.cos(p))}, footR: {x: -46 * Math.sin(p) * f, y: -28 * Math.max(0, -Math.cos(p))}, bob: 6 * Math.abs(Math.cos(p)), handL: {x: -92 - 28 * Math.sin(p) * f, y: -290}, handR: {x: 92 + 28 * Math.sin(p) * f, y: -290}}; };
/* ---------------------------------------------------------------- light */
export const Defs: React.FC = () => <svg width={0} height={0} style={{position: 'absolute'}}><defs>
  {([['gR', P.red], ['gI', P.ivory], ['gT', P.turq], ['gG', P.gold], ['gM', P.mand], ['gF', P.fuch], ['gB', P.blue], ['gC', P.coral], ['gV', P.viol], ['gK', '#030912']] as const).map(([id, c]) => <radialGradient key={id} id={id}><stop offset="0" stopColor={c} stopOpacity={0.9} /><stop offset="0.35" stopColor={c} stopOpacity={0.34} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient>)}
  <linearGradient id="lac" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#B01238" /><stop offset="0.5" stopColor={P.red} /><stop offset="1" stopColor="#8A0F30" /></linearGradient>
  <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.3} /><stop offset="0.4" stopColor="#fff" stopOpacity={0.03} /><stop offset="1" stopColor="#fff" stopOpacity={0.14} /></linearGradient>
  <linearGradient id="low" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#030912" stopOpacity={0} /><stop offset="1" stopColor="#030912" stopOpacity={0.7} /></linearGradient>
  <linearGradient id="cur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C9FBF4" /><stop offset="0.6" stopColor="#5FD6D8" /><stop offset="1" stopColor="#2B9AA8" /></linearGradient>
  <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2E1A66" /><stop offset="0.55" stopColor="#8A2F92" /><stop offset="1" stopColor="#F0705A" /></linearGradient>
  <radialGradient id="vig" cx="0.5" cy="0.45" r="0.82"><stop offset="0.55" stopColor="#030912" stopOpacity={0} /><stop offset="1" stopColor="#030912" stopOpacity={0.6} /></radialGradient>
  {[4, 9, 16].map((v) => <filter key={v} id={`b${v}`} x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation={v} /></filter>)}
  <filter id="shade" colorInterpolationFilters="sRGB" x="-10%" y="-10%" width="120%" height="120%"><feColorMatrix values="0 0 0 0 0.02  0 0 0 0 0.09  0 0 0 0 0.14  0 0 0 0.86 0" /><feGaussianBlur stdDeviation={3} /></filter>
  <filter id="drain" colorInterpolationFilters="sRGB"><feColorMatrix type="saturate" values="0.25" /></filter>
</defs></svg>;
/** Smoke and curtains share this air. */
export const air = (t: number, i = 0) => Math.sin(t * 1.1 + i * 0.55) + 0.4 * Math.sin(t * 2.3 + i);
export const Smoke: React.FC<{t: number; o?: number; y?: number; c?: string}> = ({t, o = 0.5, y = 900, c = '#9FE6E4'}) => <g filter="url(#b16)" opacity={o}>{N(6).map((i) => <ellipse key={i} cx={((i * 260 - t * (24 + 6 * (i % 3)) + 3000) % 1500) - 200} cy={y + 26 * air(t, i * 3) + (i % 3) * 120} rx={230} ry={44 + 12 * (i % 3)} fill={c} opacity={0.17} />)}</g>;
export const Grade: React.FC<{t: number; low?: number; smoke?: number; c?: string}> = ({t, low = 0.7, smoke = 0.5, c}) => <g>{smoke > 0 && <Smoke t={t} o={smoke} c={c} />}<rect width={1080} height={1920} fill="url(#vig)" /><rect y={1180} width={1080} height={740} fill="url(#low)" opacity={low} /></g>;
/* ---------------------------------------------------------------- paper */
/** A paper feather lying along +y (quill at 0,0, tip at 0,-L), with his handwriting on it. */
export const Feather: React.FC<{L?: number; w?: number; c?: string; lines?: number; tip?: string; bend?: number; seed?: number; edge?: string}> = ({L = 260, w = 64, c = P.ivory, lines = 5, tip, bend = 0, seed = 1, edge = INK}) => { const id = useUid(); const b = bend * L * 0.3; const d = `M 0 0 C ${-w * 0.9} ${-L * 0.18} ${-w * 0.9 + b * 0.4} ${-L * 0.7} ${b} ${-L} C ${w * 0.75 + b * 0.6} ${-L * 0.74} ${w * 0.85} ${-L * 0.22} 0 0 Z`;
  return <g><clipPath id={id}><path d={d} /></clipPath><path d={d} fill={c} stroke={edge} strokeWidth={6} strokeLinejoin="round" /><g clipPath={`url(#${id})`}><path d={`M 0 0 Q ${b * 0.2} ${-L * 0.5} ${b} ${-L} L ${w * 1.4} ${-L} L ${w * 1.4} 0 Z`} fill="#C99B6A" opacity={0.28} />{N(lines).map((i) => { const y = -L * (0.2 + (0.62 * i) / lines); return <path key={i} d={`M ${-w * 0.62} ${y} ${N(5).map((q) => `q ${w * 0.06} ${-9 - 7 * rnd(seed * 9 + i * 5 + q)} ${w * 0.12} 0 t ${w * 0.13} ${3 - 6 * rnd(seed + q)}`).join(' ')}`} stroke="#27407A" strokeWidth={3.4} fill="none" opacity={0.75} strokeLinecap="round" />; })}{tip && <path d={`M ${-w} ${-L * 0.8} H ${w * 2} V ${-L * 1.1} H ${-w} Z`} fill={tip} />}</g><path d={`M 0 26 Q ${b * 0.1} ${-L * 0.5} ${b * 0.9} ${-L * 0.93}`} stroke={edge} strokeWidth={5} fill="none" strokeLinecap="round" /></g>; };
/** Wing of written paper. k 0 folded → 1 open, from the base to the tips. gold: his two stitches on the base. */
export const Wing: React.FC<{k?: number; side?: 1 | -1; s?: number; t?: number; gold?: boolean; loose?: number}> = ({k = 1, side = 1, s = 1, t = 0, gold, loose = 0}) => <g transform={`scale(${side * s} ${s})`}>{N(7).map((j) => { const i = 6 - j; const q = smooth(Math.min(1, Math.max(0, k * 1.9 - i * 0.15))); const a = lerp(168, 24 + i * 19, q) + 2.2 * air(t, i) * q; const L = [430, 455, 440, 400, 345, 280, 210][i]; const l = loose * (0.4 + rnd(i + 2)); return <g key={i} transform={`translate(${l * (120 + 60 * i)} ${-l * (260 - 90 * i)}) rotate(${a + l * 40}) scale(${lerp(0.35, 1, q)})`}><Feather L={L} w={72} bend={0.18} seed={i + 1} lines={7} c={i % 2 ? '#FFF7E4' : '#F7E4BF'} /></g>; })}
  <g opacity={1 - loose}><path d="M -14 26 Q -26 -30 16 -64 Q 78 -62 92 -10 Q 66 48 -14 26 Z" fill="#FFF7E4" stroke={INK} strokeWidth={6} strokeLinejoin="round" />{gold && [20, 50].map((x) => <path key={x} d={`M ${x} -34 l 10 34`} stroke={P.gold} strokeWidth={9} strokeDasharray="11 7" strokeLinecap="round" />)}</g></g>;
