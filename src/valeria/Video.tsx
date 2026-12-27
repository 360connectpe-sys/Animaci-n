import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame} from 'remotion';
import {Cameo} from './Cameo';
import {CAMEO, COVER, FPS, SONG, WORDS} from './data/timeline';
import {Defs, SANS, V as P, kf, sm} from './kit';
import {Brass, Call, Curtain, Date_, House, Lift, Look, Sleeve, Stroll} from './scenes';
import {VDefs} from './set';
const Words: React.FC<{t: number}> = ({t}) => <g>{WORDS.filter((w) => t >= w.at - 0.05 && t < w.to).map((w) => { const a = sm(t, w.at - 0.05, w.at + 0.12); const n = w.pre ? w.pre.split(' ').length : 0; const k = w.at + (n ? 0.08 + 0.09 * n : 0); const b = kf(t, [[k - 0.04, 0], [k + 0.16, 1]]); const out = 1 - sm(t, w.to - 0.14, w.to); return <g key={w.at} opacity={out} paintOrder="stroke" strokeLinejoin="round" fontFamily={SANS} style={{filter: 'drop-shadow(0 6px 0 rgba(6,10,20,.55))'}}>{w.pre && <text x={w.x} y={w.y - 94 + 12 * (1 - a)} opacity={a} fontWeight={700} fontSize={58} fill={P.ivory} stroke={P.ink} strokeWidth={13}>{w.pre}</text>}{b > 0 && <text x={w.x} y={w.y + 16 * (1 - b)} opacity={b} fontWeight={900} fontSize={104} fill={w.c ?? P.ivory} stroke={P.ink} strokeWidth={17}>{w.key}</text>}</g>; })}</g>;
const LIST: [number, React.FC<{t: number}>][] = [[0, Sleeve], [7.2, Curtain], [9.75, Lift], [11.42, Call], [14.65, House], [17.62, Stroll], [20.85, Brass], [22.86, Date_], [25.2, Look], [27.35, Date_]];
export const ValeriaVideo: React.FC = () => { const f = useCurrentFrame(); const t = f / FPS; const S = [...LIST].reverse().find(([a]) => t >= a - 1e-4)![1]; const cam = t >= CAMEO[0] - 1e-4 && t < CAMEO[1] - 1e-4; const g = Math.floor(t * 12);
  return <AbsoluteFill style={{background: P.ink}}><Img src={staticFile(COVER)} style={{position: 'absolute', width: 1, height: 1, opacity: 0}} /><Defs /><VDefs /><svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'hidden'}}>{cam ? <Cameo u={t - CAMEO[0]} /> : <><S t={t} /><Words t={t} /></>}</svg>
    <Img src={staticFile('neo2/grain.png')} style={{position: 'absolute', left: -((g * 37) % 200), top: -((g * 53) % 200), width: 1280, height: 2120, opacity: 0.12, mixBlendMode: 'overlay'}} /><Audio src={staticFile(SONG)} /></AbsoluteFill>; };
