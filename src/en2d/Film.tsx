import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FPS, SHOTS} from './data/timeline';
import {Frame} from './Frame';
import {INK, out, pr} from './lib/m';
const TR = {corte: 0, iris: 0.55, empuje: 0.4, fundido: 0.8};
export const Shot: React.FC<{i: number; f: number}> = ({i, f}) => {
  const s = SHOTS[i];
  return <s.C t={(f - s.start) / FPS} d={(s.end - s.start) / FPS} g={f / FPS} />;
};
/** Imagen solamente. La narración maestra se monta una vez con FFmpeg para evitar deriva. */
export const Film: React.FC = () => {
  const f = useCurrentFrame();
  let i = SHOTS.length - 1;
  while (i > 0 && SHOTS[i].start > f) i--;
  const s = SHOTS[i];
  const t = (f - s.start) / FPS;
  const D = TR[s.tr];
  const k = D && i > 0 && t < D ? pr(t, 0, D, s.tr === 'fundido' ? (x) => x : out) : 1;
  return (
    <Frame>
      {k < 1 && <g transform={s.tr === 'empuje' ? `translate(${-1920 * k} 0)` : undefined}><Shot i={i - 1} f={f} /></g>}
      {k < 1 && s.tr === 'iris' && <defs><clipPath id="iris"><circle cx={960} cy={540} r={1120 * k} /></clipPath></defs>}
      <g clipPath={k < 1 && s.tr === 'iris' ? 'url(#iris)' : undefined} transform={k < 1 && s.tr === 'empuje' ? `translate(${1920 * (1 - k)} 0)` : undefined} opacity={s.tr === 'fundido' ? k : 1}><Shot key={s.id} i={i} f={f} /></g>
      {k < 1 && s.tr === 'iris' && <circle cx={960} cy={540} r={1120 * k} fill="none" stroke="#FFD34E" strokeWidth={26} />}
      {k < 1 && s.tr === 'empuje' && <rect x={1920 * (1 - k) - 8} width={12} height={1080} fill={INK} />}
      <rect width={1920} height={1080} fill="url(#dark)" opacity={0.3} />
    </Frame>
  );
};
/** Frame i = shot i at a fraction of its length; used for contact sheets. */
export const Contact: React.FC<{at: number}> = ({at}) => {
  const i = useCurrentFrame();
  const s = SHOTS[i];
  return <Frame><Shot i={i} f={s.start + (s.end - s.start) * at} /><rect width={1920} height={1080} fill="url(#dark)" opacity={0.3} /><rect width={190} height={86} fill={INK} /><text x={95} y={62} fontSize={56} fontWeight={900} textAnchor="middle" fill="#FFD34E">{s.id}</text></Frame>;
};
