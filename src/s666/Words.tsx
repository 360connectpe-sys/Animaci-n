import React from 'react';
import {HAND, P, SANS, SERIF, kf, lerp, sm} from './kit';
import {WORDS} from './data/timeline';
/** One phrase at a time: ivory sans with a single accent. Hand and serif are kept for the two thank-yous and the close. */
export const Words: React.FC<{t: number}> = ({t}) => <g>{WORDS.filter((w) => t >= w.at - 0.05 && t < w.to).map((w) => { const a = sm(t, w.at - 0.05, w.at + 0.12); const n = w.pre ? w.pre.split(' ').length : 0; const k = w.at + (n ? 0.1 + 0.09 * n : 0); const b = kf(t, [[k - 0.04, 0], [k + 0.16, 1]]); const out = 1 - sm(t, w.to - 0.14, w.to); const z = w.size ?? 104; const hand = w.font === 'hand'; const fam = hand ? HAND : w.font === 'serif' ? SERIF : SANS;
  return <g key={w.at} opacity={out} paintOrder="stroke" strokeLinejoin="round" style={{filter: 'drop-shadow(0 6px 0 rgba(3,9,18,.55))'}}>{w.pre && <text x={w.x} y={w.y - z * 0.9 + 12 * (1 - a)} opacity={a} fontFamily={SANS} fontWeight={700} fontSize={58} fill={P.ivory} stroke={P.ink} strokeWidth={13}>{w.pre}</text>}
    {b > 0 && <text x={w.x} y={w.y + 16 * (1 - b)} opacity={b} fontFamily={fam} fontWeight={hand ? 700 : 900} fontSize={z} fill={w.c ?? P.ivory} stroke={P.ink} strokeWidth={hand ? 14 : 17} transform={hand ? `rotate(-5 ${w.x} ${w.y})` : undefined} letterSpacing={w.font === 'serif' ? lerp(14, 1, b) : 0}>{w.key}</text>}</g>; })}</g>;
