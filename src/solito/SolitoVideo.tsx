import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {HAND} from '../baile/components/kit';
import {Defs, Pack, bell, sm} from './kit';
import {Subs} from './Subs';
import {MIX, P, T, VOICE} from './data/timeline';
import {Close, Hers, His, Hook, Memory, Page, Shadows, Walk, YardFar} from './scenes/A';
import {Advice, Classroom, End, Eyes, FarBench, HallScene, Library, Nights, Paper, Split, Tuck} from './scenes/B';
const LIST: [number, React.FC<{t: number}>][] = [[0, Hook], [T.close, Close], [T.memory, Memory], [T.draw, Page], [T.laugh, Memory], [T.walk, Walk], [T.shadows, Shadows], [T.his, His], [T.hers, Hers], [T.yard, YardFar], [T.split, Split], [T.phone, Nights], [T.tuck, Tuck], [T.room, Classroom], [T.advice, Advice], [T.eyes, Eyes], [T.hall, HallScene], [T.far, FarBench], [T.library, Library], [T.paper, Paper], [T.end, End]];
/** Short dissolves where two shots share a shape; every other change is a cut. */
const SOFT: Record<number, number> = {[T.draw]: 0.16, [T.laugh]: 0.16, [T.walk]: 0.2, [T.shadows]: 0.35, [T.his]: 0.3, [T.split]: 0.25, [T.phone]: 0.3, [T.tuck]: 0.25, [T.room]: 0.25, [T.advice]: 0.25, [T.library]: 0.3, [T.paper]: 0.35, [T.end]: 0.35};
export const World: React.FC<{t: number}> = ({t}) => { let i = 0; LIST.forEach(([a], k) => { if (t >= a) i = k; }); const A = LIST[i][1]; const soft = SOFT[LIST[i][0]] ?? 0; const k = soft ? sm(t, LIST[i][0], LIST[i][0] + soft) : 1; const B = i > 0 ? LIST[i - 1][1] : null; return <>{k < 1 && B && <g><B t={t} /></g>}<g opacity={k}><A t={t} /></g></>; };
export const SolitoVideo: React.FC<{audio?: 'mix' | 'voice' | 'none'}> = ({audio = 'mix'}) => {
  const {fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const f = Math.floor(t * 12);
  const wipe = (t - 12.2) / 0.72;
  return <AbsoluteFill style={{background: P.deep}}><Defs /><svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'hidden'}}>
    <World t={t} />
    {/* another student's bag crosses the lens and opens the memory */}
    {wipe > 0 && wipe < 1 && <g filter="url(#b14)"><Pack x={-1500 + 4080 * wipe} y={2320} s={16} r={3} /></g>}
    <rect width={1080} height={1920} fill="url(#vig)" /><rect y={1220} width={1080} height={700} fill="url(#bot)" />
    <Subs t={t} />
    <text x={540} y={150} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={40} fill={P.ivory} opacity={0.85 * sm(t, 95.7, 96.3)}>@terecordehoy</text>
    <rect width={1080} height={1920} fill={P.deep} opacity={0 * bell(t, 0, 1)} />
  </svg><Img src={staticFile('neo2/grain.png')} style={{position: 'absolute', left: -((f * 37) % 200), top: -((f * 53) % 200), width: 1280, height: 2120, opacity: 0.09, mixBlendMode: 'overlay'}} />
    {audio !== 'none' && <Audio src={staticFile(audio === 'mix' ? MIX : VOICE)} />}</AbsoluteFill>;
};
