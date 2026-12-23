import React from 'react';
import {Cue, SANS, SERIF, lerp, mixc, rnd, sm} from './kit';
import {P, WORDS, w} from './data/timeline';

/** cue → words set large in the serif of the previous film. Everything else stays in the thick sans. */
const BIG: Record<number, {i: number[]; size: number}> = {0: {i: [5], size: 88}, 4: {i: [4], size: 96}, 9: {i: [7, 8], size: 108}, 10: {i: [6], size: 98}, 11: {i: [5], size: 98}};
let ctx: CanvasRenderingContext2D | null = null;
const wd = (s: string, font: string, wt: number, size: number) => { if (!ctx) ctx = document.createElement('canvas').getContext('2d'); if (!ctx) return s.length * size * 0.6; ctx.font = `${wt} ${size}px ${font}`; return ctx.measureText(s).width; };
const MAX = 770;
const CX = 510;
type WT = {s: string; i: number; big: boolean; size: number; w: number; x: number};
const layout = (cue: Cue, ci: number) => {
  let n = 0;
  let L = cue.lines.map((l) => l.split(/\s+/).map((s) => ({s, i: n++})));
  if (L.length === 1 && wd(cue.lines[0], SANS, 800, 54) > MAX) { const all = L[0]; let best = 1; let bd = 1e9; for (let k = 1; k < all.length; k++) { const a = wd(all.slice(0, k).map((q) => q.s).join(' '), SANS, 800, 54); const z = wd(all.slice(k).map((q) => q.s).join(' '), SANS, 800, 54); if (Math.abs(a - z) < bd) { bd = Math.abs(a - z); best = k; } } L = [all.slice(0, best), all.slice(best)]; }
  return L.map((l) => {
    const mk = (k: number): WT[] => l.map((q) => { const big = !!BIG[ci]?.i.includes(q.i); const size = (big ? BIG[ci].size : 54) * k; return {...q, big, size, w: wd(q.s, big ? SERIF : SANS, big ? 900 : 800, size), x: 0}; });
    let it = mk(1);
    const gap = 16;
    const tot = (a: WT[]) => a.reduce((p, q) => p + q.w, 0) + gap * (a.length - 1);
    if (tot(it) > MAX) it = mk(Math.max(0.86, MAX / tot(it)));
    let x = CX - tot(it) / 2;
    it.forEach((q) => { q.x = x; x += q.w + gap; });
    return it;
  });
};
export const Lyrics: React.FC<{t: number; cues: Cue[]}> = ({t, cues}) => {
  const st = cues.map((c, i) => Math.min(c.a, WORDS[i][0]) - 0.05);
  let ci = -1;
  st.forEach((a, i) => { if (t >= a) ci = i; });
  if (ci < 0) return null;
  const c = cues[ci];
  const next = st[ci + 1] ?? 99;
  const end = next - c.z < 0.7 ? next : c.z + 0.25;
  if (t >= end) return null;
  const L = layout(c, ci);
  const inn = sm(t, st[ci] - 0.02, st[ci] + 0.14);
  const out = next - c.z < 0.7 ? 0 : sm(t, end - 0.2, end);
  const bot = L.length > 1 ? 1536 : 1506;
  return (
    <g opacity={inn * (1 - out)} transform={`translate(0 ${12 * (1 - inn)})`} style={{filter: 'drop-shadow(0 5px 3px rgba(2,10,22,0.75))'}}>
      {L.map((l, r) => {
        const y = bot - (L.length - 1 - r) * (l.concat(L[L.length - 1]).some((q) => q.big) ? 82 : 66);
        // text / face to face: the written half sits crooked until the window divider is gone
        const crook = ci === 4 && r === 0 ? 1 - sm(t, 8.8, 9.3) : 0;
        return <g key={r} transform={`translate(${CX} ${y}) rotate(${-4.5 * crook}) skewX(${-14 * crook}) translate(${-CX} ${-y})`}>{l.map((q) => {
          const a = w(ci, q.i);
          const b = q.i + 1 < WORDS[ci].length ? w(ci, q.i + 1) : Math.max(c.z, a + 0.4);
          const lit = sm(t, a - 0.05, a + 0.05) * (1 - sm(t, b - 0.02, b + 0.16));
          const col = mixc('#E9F2F8', P.cyan, lit);
          const o = lerp(0.72, 1, sm(t, a - 0.08, a + 0.05));
          const common = {fontFamily: q.big ? SERIF : SANS, fontWeight: q.big ? 900 : 800, fontSize: q.size};
          if (!q.big) return <text key={q.i} x={q.x} y={y} {...common} fill={col} opacity={o}>{q.s}</text>;
          let x = q.x;
          return <g key={q.i}>{q.s.split('').map((ch, k) => {
            const x0 = x;
            const cw = wd(q.s.slice(0, k + 1), SERIF, 900, q.size) - wd(q.s.slice(0, k), SERIF, 900, q.size);
            x += cw;
            let dy = 0; let dx = 0; let rot = 0; let op = o; let fill = col; let stroke: string | undefined; let sc = 1 + 0.1 * lit;
            if (ci === 0) { const v = sm(t, 2.42 + k * 0.07, 2.72 + k * 0.07); dy = -34 * v; op = o * (1 - v); rot = 16 * v * (rnd(k) - 0.5); }
            if (ci === 4) sc = 1 + 0.12 * lit;
            if (ci === 9) { const ink = sm(t, w(9, 8) + 0.02 + k * 0.02, w(9, 8) + 0.3 + k * 0.02); if (q.i === 8) { fill = mixc(col, '#02070F', ink); stroke = ink > 0.02 ? P.cyan : undefined; } }
            if ((ci === 10 || ci === 11) && k === 4) { const off = ci === 10 ? sm(t, w(10, 6) + 0.12, w(10, 6) + 0.45) : 1 - sm(t, w(11, 5) + 0.06, w(11, 5) + 0.5); dy = 34 * off; rot = 17 * off; dx = 5 * off; fill = mixc(col, P.amber, off); }
            return <text key={k} transform={`translate(${x0 + cw / 2 + dx} ${y + dy}) rotate(${rot}) scale(${sc})`} textAnchor="middle" {...common} fill={fill} opacity={op} stroke={stroke} strokeWidth={stroke ? 5 : 0} paintOrder="stroke">{ch}</text>;
          })}</g>;
        })}</g>;
      })}
    </g>
  );
};
