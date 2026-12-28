import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame} from 'remotion';
import {Defs} from '../s666/kit';
import {COVER, CUT, FPS, SONG, WORDS} from './data/timeline';
import {INK, P, SANS, VDefs, kf, sm} from './kit';
import {DeskS, Flowers, Opening} from './scenes/A';
import {Dance, Face, Glass, His, Letters, Pair, Pen, Photo, Shadows} from './scenes/B';
const Words: React.FC<{t: number}> = ({t}) => <g>{WORDS.filter((w) => t >= w.at - 0.05 && t < w.to).map((w) => { const b = kf(t, [[w.at - 0.05, 0], [w.at + 0.15, 1]]); return <text key={w.at} x={w.x} y={w.y + 16 * (1 - b)} opacity={b * (1 - sm(t, w.to - 0.14, w.to))} fontFamily={SANS} fontWeight={900} fontSize={104} fill={w.c ?? P.ivory} stroke={INK} strokeWidth={17} paintOrder="stroke" strokeLinejoin="round" style={{filter: 'drop-shadow(0 6px 0 rgba(20,60,170,.75))'}}>{w.key}</text>; })}</g>;
const LIST: [number, React.FC<{t: number}>][] = [[0, Opening], [CUT.desk, DeskS], [CUT.give, Flowers], [CUT.dance, Dance], [CUT.pair, Pair], [CUT.shadow, Shadows], [CUT.glass, Glass], [CUT.drawer, Letters], [CUT.pen, Pen], [CUT.photo, Photo], [CUT.his, His], [CUT.face, Face]];
export const VuelveVideo: React.FC = () => { const f = useCurrentFrame(); const t = f / FPS; const S = [...LIST].reverse().find(([a]) => t >= a - 1e-4)![1]; const g = Math.floor(t * 12);
  return <AbsoluteFill style={{background: P.night}}><Img src={staticFile(COVER)} style={{position: 'absolute', width: 1, height: 1, opacity: 0}} /><Defs /><VDefs /><svg width={0} height={0} style={{position: 'absolute'}}><defs><filter id="vsil" x="-10%" y="-10%" width="120%" height="120%"><feColorMatrix values="0 0 0 0 0.13  0 0 0 0 0.08  0 0 0 0 0.25  0 0 0 1 0" /><feGaussianBlur stdDeviation="5" /></filter></defs></svg>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'hidden'}}><S t={t} /><Words t={t} /><text x={100} y={t < 4.8 ? 1500 : 1560} fontFamily={SANS} fontWeight={700} fontSize={26} fill={P.ivory} opacity={0.45}>@terecordehoy</text></svg>
    <Img src={staticFile('neo2/grain.png')} style={{position: 'absolute', left: -((g * 37) % 200), top: -((g * 53) % 200), width: 1280, height: 2120, opacity: 0.12, mixBlendMode: 'overlay'}} /><Audio src={staticFile(SONG)} /></AbsoluteFill>; };
