import React from 'react';
import {INK, SANS, SERIF, lerp, mixc, sm} from './kit';
import {LINE, P, WORDS, w} from './data/timeline';
/** Placement per entry. big = words in the serif; skip = words the scene itself draws (SOLO, JANGUEAR); y = last baseline. */
type L = {y: number; size: number; big?: Record<number, number>; skip?: number[]; end: number; c?: string; cx?: number; br?: number[]; pop?: boolean};
const LAY: L[] = [
  {y: 1482, size: 58, big: {2: 82}, end: 3.2, c: P.cyan}, {y: 1524, size: 54, big: {3: 62, 8: 78}, end: 6.72, c: P.red},
  {y: 1514, size: 56, big: {3: 78, 8: 84}, skip: [6], end: 10.76, c: P.cyan}, {y: 1500, size: 60, big: {2: 88, 5: 88}, end: 14.42, c: P.orange},
  {y: 1500, size: 58, big: {1: 88, 5: 88}, br: [3], end: 18.36, c: P.cyan}, {y: 1514, size: 66, big: {5: 112}, skip: [11], end: 22.34, c: P.red, pop: true},
  {y: 1522, size: 60, big: {5: 100, 11: 100}, end: 26.36, c: P.cyan}, {y: 1522, size: 64, big: {5: 112, 11: 92}, end: 30.36, c: P.red, pop: true},
  {y: 1514, size: 58, big: {5: 88, 11: 88}, end: 34.34, c: P.smoke}, {y: 1524, size: 54, big: {5: 66, 11: 70}, end: 38.12, c: P.red},
];
let ctx: CanvasRenderingContext2D | null = null;
const wd = (s: string, f: string, wt: number, size: number) => { if (!ctx) ctx = document.createElement('canvas').getContext('2d'); if (!ctx) return s.length * size * 0.6; ctx.font = `${wt} ${size}px ${f}`; return ctx.measureText(s).width; };
export const Lyrics: React.FC<{t: number; letra: string[][][]}> = ({t, letra}) => {
  if (!letra.length) return null;
  let ci = -1;
  WORDS.forEach((q, i) => { if (t >= q[0] - 0.1) ci = i; });
  if (ci < 0) return null;
  const l = LAY[ci];
  if (t >= l.end) return null;
  let rows = letra[LINE[ci]];
  if (l.br && rows.length === 1) rows = [rows[0].slice(0, l.br[0]), rows[0].slice(l.br[0])];
  // on the big chorus the halves replace each other; elsewhere they stack
  let n = 0;
  const R = rows.map((r) => r.map((s) => ({s, i: n++})));
  const two = R.length > 1 && l.pop ? (t >= w(ci, R[1][0].i) - 0.12 ? 1 : 0) : -1;
  const show = two >= 0 ? [R[two]] : R;
  const out = 1 - sm(t, l.end - 0.12, l.end);
  return <g opacity={out} style={{filter: 'drop-shadow(0 5px 3px rgba(6,10,26,0.9)) drop-shadow(0 0 9px rgba(6,10,26,0.5))'}}>{show.map((r, ri) => {
    const it = r.filter((q) => !l.skip?.includes(q.i)).map((q) => { const big = !!l.big?.[q.i]; const size = l.big?.[q.i] ?? l.size; const s = q.s.replace('…', ''); return {...q, s, big, size, w: wd(s, big ? SERIF : SANS, big ? 900 : 800, size) * (big ? 1.13 : 1)}; });
    const gap = l.size * 0.27;
    const tot = it.reduce((a, q) => a + q.w, 0) + gap * (it.length - 1);
    const f = Math.min(1, 790 / tot);
    const y = l.y - (show.length - 1 - ri) * (l.y < 1523 || ci === 1 || ci === 9 ? (ci === 1 || ci === 9 ? 68 : 86) : 90);
    let x = -tot / 2;
    return <g key={ri} transform={`translate(${l.cx ?? 496} ${y}) scale(${f})`}>{it.map((q) => { const x0 = x; x += q.w + gap; const a = w(ci, q.i); const o = sm(t, a - 0.08, a + 0.05); if (o <= 0) return null; const lit = o * (1 - sm(t, a + 0.3, a + 0.6)); const sc = 1 + (q.big ? 0.13 : 0.05) * lit; return <g key={q.i} transform={`translate(${x0 + q.w / 2} ${lerp(14, 0, o)}) scale(${sc})`}><text textAnchor="middle" fontFamily={q.big ? SERIF : SANS} fontWeight={q.big ? 900 : 800} fontSize={q.size} fill={q.big ? mixc(P.ivory, l.c ?? P.cyan, l.c === P.red ? 0 : 0.85) : P.ivory} stroke={q.big && l.c === P.red ? P.red : INK} strokeWidth={q.big ? 9 : 7} paintOrder="stroke" strokeLinejoin="round" opacity={o}>{q.s}</text></g>; })}</g>;
  })}</g>;
};
