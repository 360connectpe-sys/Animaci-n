import React, {useId} from 'react';
import {bell, lerp, mixc, rnd, sm, smooth} from '../r444/components/flat';
export {bell, lerp, mixc, rnd, sm, smooth};
export const FPS = 60;
export const W = 1080;
export const H = 1920;
export const DURATION_FRAMES = 2151;
export const SONG = 'burrito/audio/burrito.wav';
/** Measured on the WAV: 105 bpm, first beat at 0.26 s. */
export const BEAT = 60 / 105;
export const bt = (t: number) => (t - 0.26) / BEAT;
export const B = (n: number) => 0.26 + n * BEAT;
export const INK = '#1A1430';
export const C = {night: '#152A78', cobalt: '#2448B8', sky2: '#4B62D6', pine: '#1F6B4A', pineL: '#37935F', red: '#E0304A', redD: '#A91E3B', honey: '#FFC96B', gold: '#F5B93A', ivory: '#FFF6E0', snow: '#EAF1FF', turq: '#2EC4C6', turqD: '#17898F', cream: '#FFE3B0', creamD: '#EDBB7C', grey: '#A3ABBF', greyD: '#737C98', wood: '#A5653F', woodD: '#74412C'};
export const N = (n: number) => Array.from({length: Math.max(0, n)}).map((_, i) => i);
export const useUid = () => useId().replace(/[^a-zA-Z0-9]/g, '');
/** Keyframes with a smooth ease between them; `back` adds an overshoot on arrival. */
export const kf = (t: number, k: [number, number][], back = 0) => { if (t <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (t <= k[i][0]) { const u = (t - k[i - 1][0]) / (k[i][0] - k[i - 1][0]); const q = back ? 1 + (back + 1) * Math.pow(u - 1, 3) + back * Math.pow(u - 1, 2) : smooth(u); return lerp(k[i - 1][1], k[i][1], q); } return k[k.length - 1][1]; };
export type Pt = {x: number; y: number};
export const mix = (a: Pt, b: Pt, k: number): Pt => ({x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k)});
/** Damped wobble after a hit at t0. */
export const wob = (t: number, t0: number, f = 5, d = 4) => (t < t0 ? 0 : Math.sin((t - t0) * f * Math.PI * 2) * Math.exp(-(t - t0) * d));
/** World camera. */
export const View: React.FC<{x: number; y: number; z?: number; r?: number; children: React.ReactNode}> = ({x, y, z = 1, r = 0, children}) => <g transform={`translate(540 960) rotate(${r}) scale(${z}) translate(${-x} ${-y})`}>{children}</g>;
