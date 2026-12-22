import React from 'react';
import {INK, clamp, pr, spr} from '../lib/m';
export const T: React.FC<{x: number; y: number; s: number; c?: string; f?: 'M' | 'A'; a?: 'middle' | 'start' | 'end'; k?: number; ink?: string; w?: number; r?: number; fit?: number; children: string}> = ({x, y, s, c = '#FFF8ED', f = 'M', a = 'middle', k = 1, ink = INK, w = 900, r = 0, fit, children}) => {
  if (k <= 0) return null;
  const est = children.length * s * (f === 'A' ? 0.47 : 0.69);
  const q = fit && est > fit ? fit / est : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${(0.6 + 0.4 * k) * q})`} opacity={clamp(k * 2.5)}>
      <text x={0} y={s * 0.05} fontSize={s} textAnchor={a} fontFamily={f === 'A' ? 'Anton' : 'Montserrat'} fontWeight={f === 'A' ? 400 : w} fill={ink} stroke={ink} strokeWidth={s * 0.17} strokeLinejoin="round" style={{fontVariantNumeric: 'tabular-nums'}}>{children}</text>
      <text x={0} y={0} fontSize={s} textAnchor={a} fontFamily={f === 'A' ? 'Anton' : 'Montserrat'} fontWeight={f === 'A' ? 400 : w} fill={c} style={{fontVariantNumeric: 'tabular-nums'}}>{children}</text>
    </g>
  );
};
/** Texto sobre placa: legible encima de cualquier decorado. */
export const Cap: React.FC<{t: number; at?: number; y?: number; x?: number; a: string; b?: string; s?: number}> = ({t, at = 0.2, y = 170, x = 960, a, b, s = 54}) => {
  const k = spr(t, at, 1.5, 8);
  const w = Math.max(a.length * s * 0.7, (b?.length ?? 0) * 19) + 90;
  return k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-w / 2} y={-s} width={w} height={b ? s * 1.5 + 56 : s * 1.55} rx={22} fill="#111A38" fillOpacity={0.93} stroke="#FFD34E" strokeWidth={5} /><text y={s * 0.12} textAnchor="middle" fontSize={s} fontWeight={900} fill="#FFF8ED">{a}</text>{b && <text y={s * 0.12 + 52} textAnchor="middle" fontSize={31} fontWeight={700} fill="#FFD34E">{b}</text>}</g>;
};
export const Big: React.FC<{t: number; at?: number; x?: number; y?: number; s?: number; c?: string; children: string; sub?: string; fit?: number}> = ({t, at = 0, x = 960, y = 200, s = 130, c = '#FFD34E', children, sub, fit = 1700}) => (
  <g><T x={x} y={y} s={s} c={c} f="A" k={spr(t, at, 1.7, 8)} fit={fit}>{children}</T>{sub && <T x={x} y={y + s * 0.52 + 14} s={s * 0.34} k={spr(t, at + 0.25, 1.7, 8)} fit={fit}>{sub}</T>}</g>
);
/** Location tag, lower-left safe area. */
export const Tag: React.FC<{t: number; at?: number; a: string; b: string; c?: string; y?: number}> = ({t, at = 0.3, a, b, c = '#6846E8', y = 900}) => {
  const k = pr(t, at, at + 0.55);
  const w = Math.max(a.length * 37, b.length * 20) + 80;
  return k <= 0 ? null : <g transform={`translate(${-900 + 990 * k} ${y})`}><rect x={8} y={10} width={w} height={126} rx={14} fill={INK} opacity={0.4} /><rect width={w} height={126} rx={14} fill={c} stroke={INK} strokeWidth={6} /><rect width={18} height={126} rx={8} fill="#FFD34E" stroke={INK} strokeWidth={5} /><text x={44} y={64} fontSize={52} fontWeight={900} fontFamily="Montserrat" fill="#FFF8ED">{a}</text><text x={46} y={104} fontSize={30} fontWeight={700} fontFamily="Montserrat" fill="#FFF8ED">{b}</text></g>;
};
export const Chip: React.FC<{x?: number; y?: number; children: string; c?: string; o?: number; s?: number}> = ({x = 1850, y = 62, children, c = '#111A38', o = 0.86, s = 24}) => {
  const w = children.length * s * 0.74 + 40;
  return <g opacity={o} transform={`translate(${x - w} ${y})`}><rect width={w} height={s * 1.9} rx={s * 0.95} fill={c} stroke="#FFF8ED" strokeWidth={3} /><text x={w / 2} y={s * 1.32} textAnchor="middle" fontSize={s} fontWeight={800} fontFamily="Montserrat" fill="#FFF8ED">{children}</text></g>;
};
/** Numeral de capítulo */
export const Num: React.FC<{t: number; n: string; c: string; sub: string; sub2?: string}> = ({t, n, c, sub, sub2}) => {
  const k = spr(t, 0.05, 1.5, 7);
  return <g><g transform={`translate(960 560) scale(${k}) rotate(${(1 - k) * 14})`}><circle r={290} cy={-70} fill={c} stroke={INK} strokeWidth={12} /><circle r={250} cy={-70} fill="none" stroke="#FFF8ED" strokeWidth={6} strokeDasharray="26 18" transform={`rotate(${t * 14} 0 -70)`} /><text y={110} fontSize={500} textAnchor="middle" fontFamily="Anton" fill="#FFF8ED" stroke={INK} strokeWidth={26} paintOrder="stroke" strokeLinejoin="round">{n}</text></g><T x={960} y={940} s={64} k={spr(t, 0.45, 1.6, 8)} fit={1700}>{sub}</T>{sub2 && <T x={960} y={1010} s={38} c="#FFD34E" k={spr(t, 0.7, 1.6, 8)}>{sub2}</T>}</g>;
};
