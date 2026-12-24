import React from 'react';
import {P, SUBS, WORDS} from './data/timeline';
import {SANS, SERIF, lerp, sm} from './kit';
let ctx: CanvasRenderingContext2D | null = null;
const wd = (s: string, f: string, wt: number, size: number) => { if (!ctx) ctx = document.createElement('canvas').getContext('2d'); if (!ctx) return s.length * size * 0.58; ctx.font = `${wt} ${size}px ${f}`; return ctx.measureText(s).width; };
type Wd = {s: string; a: number; z: number; hi: boolean; line: number; i: number};
type Card = {a: number; z: number; rows: Wd[][]; line: number};
const CARDS: Card[] = [];
SUBS.forEach((txt, line) => { let i = 0; let hi = false; txt.split('|').forEach((c) => { const rows = c.split('/').map((r) => r.trim().split(/\s+/).map((raw) => { if (raw.startsWith('*')) hi = true; const q = {s: raw.replace(/\*/g, ''), a: WORDS[line][i][0], z: WORDS[line][i][1], hi, line, i}; if (raw.endsWith('*')) hi = false; i++; return q; })); const f = rows.flat(); CARDS.push({a: f[0].a, z: f[f.length - 1].z, rows, line}); }); if (i !== WORDS[line].length) throw new Error(`subtitle ${line}: ${i} words, narration has ${WORDS[line].length}`); });
const CX = 500;
/** Ivory words arrive with the voice; one cyan word at most. Kept inside x 110–890, y < 1560. */
export const Subs: React.FC<{t: number}> = ({t}) => {
  let k = -1;
  CARDS.forEach((c, i) => { if (t >= c.a - 0.06) k = i; });
  if (k < 0) return null;
  const c = CARDS[k];
  const next = CARDS[k + 1]?.a ?? 97.6;
  const promise = c.line === 14;
  const last = k === CARDS.length - 1;
  const end = promise ? 87.6 : last ? 97.2 : Math.min(next - 0.06, c.z + 0.75);
  if (t >= end) return null;
  const out = sm(t, end - 0.14, end);
  const size = promise ? 92 : c.line === 0 ? 62 : 56;
  const font = promise ? SERIF : SANS;
  const wt = promise ? 900 : 700;
  const lh = promise ? 104 : c.line === 0 ? 76 : 68;
  const base = promise ? 1430 : 1524 - (c.rows.length === 1 ? 22 : 0);
  return <g opacity={1 - out} style={{filter: 'drop-shadow(0 4px 3px rgba(5,14,40,0.95)) drop-shadow(0 0 10px rgba(5,14,40,0.55))'}}>{c.rows.map((r, ri) => {
    const gap = size * 0.27;
    const ws = r.map((q) => wd(q.s, font, wt, size));
    const tot = ws.reduce((a, b) => a + b, 0) + gap * (r.length - 1);
    const f = Math.min(1, 780 / tot);
    const y = base - (c.rows.length - 1 - ri) * lh;
    let x = -tot / 2;
    return <g key={ri} transform={`translate(${CX} ${y}) scale(${f})`}>{r.map((q, i) => { const x0 = x; x += ws[i] + gap; const o = sm(t, q.a - 0.07, q.a + 0.09); if (o <= 0) return null; // «te amo» loses its ink once read
      const ink = q.line === 6 && (q.i === 5 || q.i === 6) ? lerp(1, 0.16, sm(t, 41.95, 42.95)) : 1; return <text key={i} x={x0} y={8 * (1 - o)} fontFamily={font} fontWeight={wt} fontSize={size} fill={q.hi ? P.cyan : P.ivory} opacity={o * ink}>{q.s}</text>; })}</g>;
  })}</g>;
};
