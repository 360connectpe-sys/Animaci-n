import React, {useId} from 'react';
import {FACE, FaceParams, faceAt} from '../colapso/components/ParamFace';
import {INK, Look, Pose, SKIN, SKIN_SHADE, Stickman} from '../colapso/components/Stickman';
import {bell, lerp, mixc, rnd, sm, smooth} from '../r444/components/flat';
import {SANS, SERIF} from '../voodoo/kit';
import {kf, mix, wob} from '../burrito/base';
import {P} from './data/timeline';
export {FACE, INK, SANS, SERIF, bell, faceAt, kf, lerp, mix, mixc, rnd, sm, smooth, wob, P};
export type {FaceParams, Pose};
export const N = (n: number) => Array.from({length: Math.max(0, n)}).map((_, i) => i);
export const useUid = () => useId().replace(/[^a-zA-Z0-9]/g, '');
export type Pt = {x: number; y: number};
export type Cam = {x: number; y: number; z: number};
export const View: React.FC<{c: Cam; r?: number; children: React.ReactNode}> = ({c, r = 0, children}) => <g transform={`translate(540 960) rotate(${r}) scale(${c.z}) translate(${-c.x} ${-c.y})`}>{children}</g>;
/** Colour arrives only when they finally sit together. */
export const colour = (T: number) => sm(T, 32.8, 33.3);
/* ---------------------------------------------------------------- cast */
const base = {skin: SKIN, skinShade: SKIN_SHADE};
const HIM: Look = {...base, top: '#F6ECDB', topShade: '#C9BFB2', trim: '#FFF4E4', hair: '#1B1A20', messy: true, tuftBack: true, chain: '#D5DEEC', legs: '#4A4D59', shoes: '#F4F1EC'};
const HER: Look = {...base, top: '#E4E1E6', topShade: '#B1AEB8', trim: '#FFFFFF', hair: '#2C262D', hairStyle: 'half', hoop: '#DCE4F1', nails: P.red, legs: '#3A3B46', shoes: '#FFF8EE'};
const G = (top: string, sh: string, hair: string, o: Partial<Look> = {}): Look => ({...base, skin: '#EFEBE6', skinShade: '#CFCBC8', top, topShade: sh, trim: '#E8E8EE', hair, legs: '#2E3039', shoes: '#C6C8D0', ...o});
const REG: Record<string, {look: Look; fit: 'tee' | 'hoodie' | 'sweater'; seed: number}> = {
  he: {look: HIM, fit: 'tee', seed: 5}, she: {look: HER, fit: 'tee', seed: 7},
  ami: {look: G('#8C93A4', '#69707F', '#1B1A20', {hairStyle: 'bob'}), fit: 'sweater', seed: 12},
  a: {look: G('#5B606E', '#444955', '#24222A', {hairStyle: 'fade'}), fit: 'tee', seed: 21}, b: {look: G('#B9BECA', '#8E94A3', '#3A363E', {hairStyle: 'cap', accent: '#4B505E'}), fit: 'hoodie', seed: 24},
  c: {look: G('#747A8A', '#575C6A', '#8E8A90', {hairStyle: 'bun'}), fit: 'sweater', seed: 26}, d: {look: G('#3D414D', '#2B2E38', '#55505A', {hairStyle: 'curly'}), fit: 'tee', seed: 29}, e: {look: G('#D6D8DF', '#A6A9B5', '#16151A', {hairStyle: 'pony'}), fit: 'sweater', seed: 33},
};
export type Who = 'he' | 'she' | 'ami' | 'a' | 'b' | 'c' | 'd' | 'e';
export type FP = {who: Who; t: number; x: number; y: number; s?: number; face?: FaceParams; gaze?: Pt; turn?: number; pose?: Pose; back?: boolean; wind?: number; rim?: number; rimColor?: string; dir?: -1 | 1; o?: number; close?: number; shadow?: boolean; c?: number; r?: number; sx?: number; filter?: string; still?: boolean};
export const Fig: React.FC<FP> = ({who, t, x, y, s = 1, face = FACE.neutral, gaze = {x: 0, y: 0}, turn = 0, pose = {}, back, wind = 0.15, rim = 0.9, rimColor = '#DDE6F5', dir = -1, o = 1, close = 0, shadow, c = 0, r = 0, sx = 1, filter, still}) => {
  if (o <= 0.004) return null;
  const q = REG[who];
  const jacket = who === 'he' ? {k: 1, color: '#2A2B34', shade: '#17181E', trim: '#6F7789', len: -16} : who === 'she' ? {k: 1, color: mixc('#6B2A3D', '#D02A50', 0.25 + 0.75 * c), shade: mixc('#451A28', '#8E1735', 0.25 + 0.75 * c), trim: mixc('#B07A88', '#FFB3BF', c), len: 26} : undefined;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * sx} ${s})`} opacity={o} filter={filter}>{shadow && <ellipse cx={-dir * 34} cy={6} rx={120} ry={14} fill="#000" opacity={0.45} />}
    <Stickman look={q.look} outfit={q.fit} seed={q.seed} t={still ? 1.1 : t} x={0} y={0} face={{...face, blush: face.blush * (0.12 + 0.88 * c)}} gaze={gaze} turn={turn} pose={pose} back={back} closeEyes={close} wind={wind} rim={rim} rimColor={c > 0 ? mixc(rimColor, P.amber, c) : rimColor} lightSide={dir} shadow={false} jacket={jacket} eye={who === 'he' ? {iris: '#26262C', iris2: '#8E8A92', lightX: dir} : who === 'she' ? {iris: '#2B2930', iris2: '#A8A2AA', lashes: 1, lightX: dir} : undefined} /></g>;
};
/** Body point of a world/screen point, for hands. */
export const hb = (wx: number, wy: number, x: number, y: number, s: number) => ({x: (wx - x) / s, y: (wy - y) / s});
/** The two tells: he straightens his shirt collar, she turns the hoop between two fingers. k 0→1. */
export const collar = (k: number, t: number): Pose => ({handR: mix({x: 96, y: -274}, {x: 52 + 5 * Math.sin(t * 9) * k, y: -432}, k)});
export const hoop = (k: number, t: number, dx = 0): Pose => ({handL: mix({x: -96, y: -274}, {x: -112 + dx, y: -474 + 5 * Math.sin(t * 10) * k}, k)});
export const stride = (d: number): Pose => { const p = (d / 170) * Math.PI; return {footL: {x: 44 * Math.sin(p), y: -26 * Math.max(0, Math.cos(p))}, footR: {x: -44 * Math.sin(p), y: -26 * Math.max(0, -Math.cos(p))}, bob: 5 * Math.abs(Math.cos(p)), handL: {x: -92 - 26 * Math.sin(p), y: -290}, handR: {x: 92 + 26 * Math.sin(p), y: -290}}; };
/** Loose dancing for the guests, each with a phase. 92 bpm-ish measured pulse (0.42 s). */
export const party = (t: number, i: number): {pose: Pose; turn: number} => { const n = (t / 0.84) * Math.PI * 2 + i * 1.7; return {turn: 0.3 * Math.sin(n / 2), pose: {bob: -7 * Math.abs(Math.sin(n / 2)), lean: 3 * Math.sin(n / 2), tilt: 4 * Math.sin(n / 2 + 0.6), handL: {x: -112, y: -330 - 60 * Math.sin(n / 2 + i)}, handR: {x: 112, y: -330 + 60 * Math.sin(n / 2 + i)}}}; };
/* ---------------------------------------------------------------- hands in close-up */
/** Stick arm with a simple hand; a thin silver edge keeps it readable on dark. kind: point | hold | pinch */
export const Hand: React.FC<{x: number; y: number; from: Pt; r?: number; s?: number; nails?: boolean; kind?: 'point' | 'hold' | 'pinch'; flip?: boolean; open?: number}> = ({x, y, from, r = 0, s = 1, nails, kind = 'point', flip, open = 0}) => {
  const nail = nails ? P.red : '#5B6070';
  const F: [number, number, number][] = kind === 'point' ? [[0, -104, 0], [26, -34, 1], [44, -20, 1]] : kind === 'hold' ? [[6, -78, 0]] : [[-15 - 34 * open, -86, 0], [17 + 34 * open, -84, 0]];
  const body = (c: string, w: number) => <g stroke={c} fill={c} strokeLinecap="round" strokeLinejoin="round"><circle cx={8} cy={8} r={34 + w / 2} stroke="none" />{F.map(([a, b], i) => <path key={i} d={`M ${a * 0.35} -4 L ${a} ${b}`} strokeWidth={26 + w} fill="none" />)}</g>;
  const wx = x + 8 * s; const wy = y + 14 * s;
  const mx = (from.x + wx) / 2 + (wy - from.y) * 0.08; const my = (from.y + wy) / 2;
  return <g><path d={`M ${from.x} ${from.y} Q ${mx} ${my} ${wx} ${wy}`} stroke="#7F8AA0" strokeWidth={36 * s} fill="none" strokeLinecap="round" /><g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>{body('#7F8AA0', 7)}</g>
    <path d={`M ${from.x} ${from.y} Q ${mx} ${my} ${wx} ${wy}`} stroke={INK} strokeWidth={29 * s} fill="none" strokeLinecap="round" /><g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>{body(INK, 0)}{F.map(([a, b, small], i) => <ellipse key={i} cx={a} cy={b - 1} rx={small ? 7 : 8.5} ry={small ? 9 : 13} fill={nail} transform={`rotate(${a * 0.4} ${a} ${b})`} />)}</g></g>;
};
/* ---------------------------------------------------------------- light */
export const Defs: React.FC = () => <svg width={0} height={0} style={{position: 'absolute'}}><defs>
  {([['gR', P.red], ['gI', P.ivory], ['gS', '#C9D4E8'], ['gA', P.amber], ['gK', '#050609']] as const).map(([id, c]) => <radialGradient key={id} id={id}><stop offset="0" stopColor={c} stopOpacity={0.9} /><stop offset="0.35" stopColor={c} stopOpacity={0.34} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient>)}
  <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8EEFA" stopOpacity={0.42} /><stop offset="0.6" stopColor="#C9D4E8" stopOpacity={0.12} /><stop offset="1" stopColor="#C9D4E8" stopOpacity={0} /></linearGradient>
  <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.34} /><stop offset="0.4" stopColor="#fff" stopOpacity={0.04} /><stop offset="1" stopColor="#fff" stopOpacity={0.16} /></linearGradient>
  <linearGradient id="low" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#08090C" stopOpacity={0} /><stop offset="1" stopColor="#08090C" stopOpacity={0.72} /></linearGradient>
  <radialGradient id="vig" cx="0.5" cy="0.45" r="0.82"><stop offset="0.55" stopColor="#050609" stopOpacity={0} /><stop offset="1" stopColor="#050609" stopOpacity={0.55} /></radialGradient>
  {[4, 9, 16].map((v) => <filter key={v} id={`b${v}`} x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation={v} /></filter>)}
</defs></svg>;
export const Rec: React.FC<{x: number; y: number; r?: number; k?: number}> = ({x, y, r = 26, k = 1}) => <g><circle cx={x} cy={y} r={r * 4.4} fill="url(#gR)" opacity={0.75 * k} /><circle cx={x} cy={y} r={r * 1.35} fill="#23242C" stroke={INK} strokeWidth={r * 0.22} /><circle cx={x} cy={y} r={r} fill={mixc('#5A1428', P.red, k)} /><ellipse cx={x - r * 0.3} cy={y - r * 0.38} rx={r * 0.32} ry={r * 0.2} fill="#fff" opacity={0.75} /></g>;
/** Soft smoke crossed by the light. */
export const Smoke: React.FC<{t: number; o?: number; y?: number}> = ({t, o = 0.5, y = 900}) => <g filter="url(#b16)" opacity={o}>{N(6).map((i) => <ellipse key={i} cx={((i * 260 + t * (22 + 7 * (i % 3))) % 1500) - 200} cy={y + 60 * Math.sin(i * 2 + t * 0.4) + (i % 3) * 120} rx={230} ry={46 + 12 * (i % 3)} fill="#AEB8CB" opacity={0.2} />)}</g>;
/** The red corner of the print: it closes one scene and opens the next. L = 2950 covers the picture. */
export const Corner: React.FC<{x: number; y: number; L: number; r?: number}> = ({x, y, L, r = 0}) => <g transform={`rotate(${r} ${x} ${y})`}><path d={`M ${x} ${y} H ${x - L} L ${x} ${y + L} Z`} fill={P.red} /><path d={`M ${x - L} ${y} L ${x} ${y + L}`} stroke={P.ivory} strokeWidth={Math.min(26, L * 0.05)} opacity={0.9} /></g>;
