import React from 'react';
import {INK, P, SANS, SERIF, kf, lerp, sm} from './kit';
import {WORDS} from './data/timeline';
/** Key words on the voice: sans to read, serif for the accent. A repetition leaves an ink print. */
export const Words: React.FC<{t: number}> = ({t}) => <g>{WORDS.filter((w) => t >= w.at - 0.06 && t < w.to).map((w) => { const z = w.size ?? 128; const n = w.pre ? w.pre.split(' ').length : 0; const kAt = w.at + (w.pre ? 0.12 + 0.12 * n : 0); const a = sm(t, w.at - 0.06, w.at + 0.12); const b = kf(t, [[kAt - 0.06, 0], [kAt + 0.12, 1.06], [kAt + 0.24, 1]]); const out = 1 - sm(t, w.to - 0.16, w.to); const dy = (w.move ?? 0) * sm(t, kAt, w.to);
  return <g key={w.at} opacity={out} transform={`translate(0 ${dy})`} paintOrder="stroke" strokeLinejoin="round">
    {w.pre && <text x={w.x} y={w.y - z * 0.86 + 14 * (1 - a)} opacity={a} fontFamily={SANS} fontWeight={700} fontSize={56} fill={P.ivory} stroke={INK} strokeWidth={13} style={{filter: 'drop-shadow(0 5px 0 rgba(0,0,0,.45))'}}>{w.pre}</text>}
    {w.trace && <text x={w.x + 26} y={w.y + 26} opacity={0.4 * Math.min(1, b)} fontFamily={SERIF} fontWeight={900} fontSize={z} fill="none" stroke={P.ivory} strokeWidth={3}>{w.key}</text>}
    {b > 0 && <text x={w.x} y={w.y} opacity={Math.min(1, b * 1.4)} transform={`translate(${w.x} ${w.y}) scale(${lerp(0.86, 1, b)}) translate(${-w.x} ${-w.y})`} fontFamily={SERIF} fontWeight={900} fontSize={z} fill={P.red} stroke={INK} strokeWidth={16} style={{filter: 'drop-shadow(0 7px 0 rgba(0,0,0,.5))'}}>{w.key}</text>}</g>; })}</g>;
