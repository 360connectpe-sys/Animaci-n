import React from 'react';
import {Bus, INK, N, SANS, bell, heartD, lerp, mixc, rnd, sm, starD} from './kit';
import {DURATION, OPEN, OPEN_D, P, WIN} from './data/timeline';
import {FRAMES, Z, seaY, HX, HY} from './scenes/Cafe';

const X0 = 160;
const X1 = 920;
const BY = 1130;
export const px = (t: number) => X0 + ((X1 - X0) * t) / DURATION;
/** Blue ink, cyan light and the halftone of the sleeve. */
export const Backdrop: React.FC<{t: number}> = ({t}) => <g>
  <defs><radialGradient id="bgA" cx="0.08" cy="0.05" r="0.95"><stop offset="0" stopColor="#0A95F0" stopOpacity={0.85} /><stop offset="0.5" stopColor="#0A6BB4" stopOpacity={0.35} /><stop offset="1" stopColor="#0A6BB4" stopOpacity={0} /></radialGradient><radialGradient id="bgB" cx="1" cy="0.62" r="0.7"><stop offset="0" stopColor={P.cyan} stopOpacity={0.5} /><stop offset="1" stopColor={P.cyan} stopOpacity={0} /></radialGradient><linearGradient id="htm" x1="1" y1="0" x2="0" y2="0.8"><stop offset="0" stopColor="#fff" stopOpacity={0.5} /><stop offset="0.5" stopColor="#fff" stopOpacity={0} /></linearGradient><mask id="htmm"><rect width={1080} height={1920} fill="url(#htm)" /></mask></defs>
  <rect width={1080} height={1920} fill={P.deep} /><rect width={1080} height={1920} fill="url(#bgA)" opacity={0.92 + 0.08 * Math.sin(t * 0.7)} /><rect width={1080} height={1920} fill="url(#bgB)" opacity={0.8 + 0.2 * Math.sin(t)} /><rect width={1080} height={1920} fill="url(#ht)" mask="url(#htmm)" opacity={0.42} />
  <path d={starD(16, 0.28)} transform="translate(86 1000)" fill={P.cyan} opacity={0.35} /><path d={starD(22, 0.28)} transform="translate(1000 1690)" fill={P.cyan} opacity={0.3} />
</g>;
export const winRect = (t: number) => { const k = sm(t, OPEN, OPEN + OPEN_D); return {x: lerp(WIN.x, 0, k), y: lerp(WIN.y, 0, k), w: lerp(WIN.s, 1080, k), h: lerp(WIN.s, 1920, k), r: lerp(WIN.r, 0, k), k}; };
const busX = (t: number) => lerp(-900, 2050, Math.min(1, Math.max(0, (t - 6.24) / 0.92)));

/** Title, heart, times, icons. Whatever the bus reflection has already crossed is gone. */
export const Controls: React.FC<{t: number}> = ({t}) => {
  const bx = busX(t);
  const sec = Math.floor(t);
  const ic = {stroke: '#F4FBFF', strokeWidth: 7, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <g>
      <clipPath id="uic"><rect x={bx} y={900} width={2400} height={500} /></clipPath>
      <g clipPath="url(#uic)">
        <text x={X0} y={1014} fontFamily={SANS} fontWeight={900} fontSize={64} fill="#fff">111</text><text x={X0} y={1067} fontFamily={SANS} fontWeight={600} fontSize={36} fill={P.sky}>Yan Block</text>
        <path d={heartD(24)} transform="translate(894 1010)" fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round" />
        <text x={X0} y={1186} fontFamily={SANS} fontWeight={600} fontSize={28} fill={P.sky}>{`0:${String(sec).padStart(2, '0')}`}</text><text x={X1} y={1186} textAnchor="end" fontFamily={SANS} fontWeight={600} fontSize={28} fill={P.sky}>0:38</text>
        <g transform="translate(192 1290)" {...ic}><path d="M -26 -16 H -14 Q -4 -16 2 -6 L 6 0 Q 12 14 24 14 H 28 M -26 14 H -14 Q -6 14 0 6 M 8 -8 Q 14 -16 24 -16 H 28" /><path d="M 20 -25 L 30 -16 L 20 -7 M 20 5 L 30 14 L 20 23" /></g>
        <g transform="translate(362 1290)"><path d="M 24 -26 V 26 L -14 0 Z" fill="#F4FBFF" stroke="#F4FBFF" strokeWidth={6} strokeLinejoin="round" /><path d="M -24 -26 V 26" {...ic} strokeWidth={9} /></g><g transform="translate(718 1290) scale(-1 1)"><path d="M 24 -26 V 26 L -14 0 Z" fill="#F4FBFF" stroke="#F4FBFF" strokeWidth={6} strokeLinejoin="round" /><path d="M -24 -26 V 26" {...ic} strokeWidth={9} /></g>
        <g transform="translate(888 1290)" {...ic}><path d="M -26 4 V -4 Q -26 -16 -14 -16 H 24 M 26 -4 V 4 Q 26 16 14 16 H -24" /><path d="M 15 -26 L 25 -16 L 15 -6 M -15 26 L -25 16 L -15 6" /></g>
        <circle cx={540} cy={1290} r={66} fill="#F4FBFF" />
      </g>
      <PauseBars t={t} />
    </g>
  );
};
/** Pause icon → upright frames of the big window. */
const PauseBars: React.FC<{t: number}> = ({t}) => {
  const k = sm(t, OPEN, OPEN + 0.42); // first apart, low under the artwork…
  const kh = sm(t, OPEN + 0.26, OPEN + 0.76); // …then up, clear of his face
  const o = 1 - sm(t, OPEN + 0.72, OPEN + 0.95);
  const z = Z(t);
  return o <= 0 ? null : <g opacity={o}>{[-1, 1].map((q, i) => { const x = lerp(540 + q * 13, HX + (FRAMES[i] - HX) * z, k); const top = lerp(1266, HY + (-300 - HY) * z, kh); const bot = lerp(1314, HY + (1190 - HY) * z, kh); const wd = lerp(13, 26 * z, kh); return <rect key={q} x={x - wd / 2} y={top} width={wd} height={bot - top} rx={lerp(5, 0, k)} fill={mixc(P.deep, '#0A2238', k)} stroke={k > 0.02 ? P.cyan : 'none'} strokeWidth={5 * bell(k, 0.01, 1, 0.3)} />; })}</g>;
};
/** Progress bar: at the first question the knob sends a wave through it and it settles as the seafront. */
export const Bar: React.FC<{t: number}> = ({t}) => {
  const u = t - OPEN;
  const k = sm(t, OPEN + 0.05, OPEN + OPEN_D);
  const o = 1 - sm(t, OPEN + 0.9, OPEN + 1.2);
  if (o <= 0) return null;
  const z = Z(t);
  const p = px(t);
  const L = lerp(X0, -40, k);
  const R = lerp(X1, 1120, k);
  const y = (x: number) => { const wx = HX + (x - HX) / z; const base = lerp(BY, HY + (seaY(wx) - HY) * z, k); if (u <= 0) return base; const d = Math.abs(x - p); const front = u * 1500; const a = d < front ? 54 * Math.exp(-3.6 * u) * Math.exp(-d / 620) * Math.min(1, (front - d) / 120) : 0; return base - a * Math.sin((front - d) / 62); };
  const path = (a: number, b: number) => `M ${N(70).map((i) => { const x = lerp(a, b, i / 69); return `${x.toFixed(1)} ${y(x).toFixed(1)}`; }).join(' L ')}`;
  const drip = t - 6.08;
  return <g opacity={o}><path d={path(L, R)} stroke={mixc('#5C8DB4', '#BDF0FF', k)} strokeWidth={lerp(9, 10, k)} strokeLinecap="round" fill="none" opacity={lerp(0.55, 1, k)} />{k > 0 && <path d={path(L, R)} stroke={P.cyan} strokeWidth={34} fill="none" opacity={0.25 * k} />}<path d={path(L, p)} stroke={P.cyan} strokeWidth={10} strokeLinecap="round" fill="none" opacity={1 - k * 0.6} /><circle cx={p} cy={y(p)} r={15 * (1 - k) + 5 * bell(drip, 0, 0.3, 0.08)} fill="#fff" />
    {u > 0 && u < 0.9 && [0, 0.14].map((d) => u > d && <circle key={d} cx={p} cy={BY} r={620 * (u - d)} fill="none" stroke={d ? P.sky : P.cyan} strokeWidth={13 * (1 - (u - d) / 0.9)} opacity={0.7 * (1 - (u - d) / 0.9)} />)}
    {drip > 0 && drip < 0.4 && N(6).map((i) => { const a = -Math.PI * (0.12 + i * 0.152); return <circle key={i} cx={p + Math.cos(a) * 190 * drip} cy={BY + Math.sin(a) * 260 * drip + 700 * drip * drip} r={6 * (1 - drip / 0.4)} fill="#CFF1FF" />; })}</g>;
};
/** The drop: crawls on the glass, crosses the edge of the artwork, lands on the knob. */
export const Drop: React.FC<{t: number}> = ({t}) => {
  if (t < 4.35 || t > 6.08) return null;
  const crawl = [[4.35, 640], [4.8, 694], [5.0, 700], [5.35, 812], [5.5, 820], [5.76, 928]];
  let y = 928;
  for (let i = 1; i < crawl.length; i++) if (t <= crawl[i][0]) { y = lerp(crawl[i - 1][1], crawl[i][1], sm(t, crawl[i - 1][0], crawl[i][0])); break; }
  const f = Math.max(0, t - 5.76) / 0.32;
  if (f > 0) y = 928 + (BY - 14 - 928) * f * f;
  const x = lerp(272 + 7 * Math.sin(y / 34), px(6.08), sm(y, 700, 928));
  return <g><path d={`M ${x} ${y - 14} L ${x + 3 * Math.sin(y / 30)} ${Math.max(640, y - lerp(70, 26, Math.min(1, f)))}`} stroke="#DDF6FF" strokeWidth={6} strokeLinecap="round" opacity={0.4} /><path transform={`translate(${x} ${y}) scale(${1.15 * sm(t, 4.35, 4.6)} ${(1.15 + 0.4 * Math.min(1, f)) * sm(t, 4.35, 4.6)})`} d="M 0 -26 Q 17 -2 13 6 A 13.5 13.5 0 0 1 -13 6 Q -17 -2 0 -26 Z" fill="#BDEBFF" stroke={INK} strokeWidth={4} /><circle cx={x - 5} cy={y - 1} r={4} fill="#fff" /></g>;
};
/** Reflection of the bus: covers title and controls while they leave. */
export const BusPass: React.FC<{t: number}> = ({t}) => { const x = busX(t); return x <= -880 || x > 2000 ? null : <g opacity={0.96}>{N(9).map((i) => <path key={i} d={`M ${x - 760 - 60 * rnd(i)} ${960 + i * 44} h ${-260 - 300 * rnd(i + 2)}`} stroke={i % 2 ? P.cyan : '#fff'} strokeWidth={8} strokeLinecap="round" opacity={0.4} />)}<Bus x={x} y={1400} s={1.13} t={t} roll={t * 900} /></g>; };
