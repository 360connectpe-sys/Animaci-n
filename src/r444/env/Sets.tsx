import React from 'react';
import {AbsoluteFill} from 'remotion';
import {INK} from '../../colapso/components/Stickman';
import {MONT} from '../../aquelnap/fonts';
import {PAL, audio} from '../data/timeline';
import {Layer, mixc, rnd, useFlat} from '../components/flat';

const N = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
/* ================================================================== sky and skyline (painted, no perspective) */
export const NightSky: React.FC<{t: number; c?: string[]; moon?: [number, number]}> = ({t, c = ['#070A1C', '#1C1748', '#5B1F5E', '#C22F56'], moon = [260, -1080]}) => {
  const id = `ns${c.join('').replace(/#/g, '')}`;
  return (
    <Layer p={0.04}>
      <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1">{c.map((q, i) => <stop key={i} offset={[0, 0.45, 0.76, 1][i]} stopColor={q} />)}</linearGradient><radialGradient id="mn"><stop offset="0.2" stopColor="#FFE9DC" stopOpacity={0.55} /><stop offset="1" stopColor="#FFE9DC" stopOpacity={0} /></radialGradient></defs>
      <rect x={-1600} y={-1900} width={3200} height={1900} fill={`url(#${id})`} /><rect x={-1600} y={-2} width={3200} height={1400} fill={c[3]} />
      {Array.from({length: 60}).map((_, i) => <circle key={i} cx={-900 + rnd(i) * 1800} cy={-1750 + rnd(i + 70) * 1050} r={1.4 + rnd(i + 30) * 2.4} fill="#fff" opacity={0.3 + 0.4 * Math.abs(Math.sin(t * (0.5 + rnd(i)) + i))} />)}
      <circle cx={moon[0]} cy={moon[1]} r={250} fill="url(#mn)" /><circle cx={moon[0]} cy={moon[1]} r={66} fill="#FFF3E8" /><circle cx={moon[0] - 20} cy={moon[1] - 14} r={13} fill="#E6CFC6" /><circle cx={moon[0] + 22} cy={moon[1] + 18} r={9} fill="#E6CFC6" />
      {N.slice(0, 7).map((i) => <path key={`c${i}`} transform={`translate(${((i * 390 + t * (9 + i * 2)) % 2600) - 1300} ${-1450 + ((i * 263) % 760)}) scale(${0.9 + rnd(i) * 0.8})`} d="M -190 30 Q -200 -20 -130 -24 Q -110 -80 -40 -66 Q 10 -112 70 -62 Q 140 -70 146 -14 Q 206 -8 190 30 Z" fill={mixc(c[2], c[3], 0.4)} opacity={0.35} />)}
    </Layer>
  );
};
export const Skyline: React.FC<{t: number; c?: string; base?: number; k?: number; lit?: number; warm?: string}> = ({t, c = '#2A1B4E', base = -150, k = 1, lit = 0.42, warm = PAL.gold}) => (
  <>
    {[0, 1].map((r) => (
      <Layer key={r} p={0.14 + r * 0.16} blur={r ? 0.8 : 2.2}>
        {Array.from({length: 17}).map((_, i) => {
          const w = 150 + rnd(i * 3 + r * 7) * 90;
          const h = (430 + rnd(i * 5 + r * 11) * 640) * k * (r ? 0.8 : 1.1);
          const x = -1500 + i * 185 + r * 70;
          const col = mixc(c, '#0B0920', r ? 0.45 : 0.05);
          return (
            <g key={i}>
              <rect x={x} y={base - h} width={w} height={h + 500} fill={col} />
              <rect x={x} y={base - h} width={w * 0.2} height={h + 500} fill="#fff" opacity={0.05} />
              {rnd(i + r) > 0.6 && <g><path d={`M ${x + w / 2} ${base - h} l 0 -80`} stroke={col} strokeWidth={7} /><circle cx={x + w / 2} cy={base - h - 82} r={6} fill={PAL.red} opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} /></g>}
              {Array.from({length: Math.floor(h / 52)}).map((_, q) => N.slice(0, 4).map((e) => rnd(i * 71 + q * 13 + e * 5 + r) < lit && <rect key={`${q}${e}`} x={x + 18 + (e * (w - 36)) / 4} y={base - h + 26 + q * 52} width={(w - 36) / 4 - 9} height={24} rx={2} fill={(i + e + q) % 5 === 0 ? '#FF8FC4' : warm} opacity={0.35 + 0.4 * r + 0.15 * Math.sin(t * 0.7 + i * q)} />))}
            </g>
          );
        })}
      </Layer>
    ))}
  </>
);

/* ================================================================== the avenue */
const SG = ['MODA', 'DISCOS', 'CAFÉ', '444', 'ARTE', 'CINE', 'FLORES'];
const SC = [PAL.magenta, PAL.blue, PAL.gold, PAL.red, PAL.violet];
export const Facade: React.FC<{i: number; x: number; t: number; w?: number}> = ({i, x, t, w = 760}) => {
  const h = 1350 + rnd(i * 9) * 650;
  const c = ['#2A1F4C', '#3B1836', '#1C2850', '#461A2E', '#2B2350'][((i % 5) + 5) % 5];
  const a = SC[((i * 2) % 5 + 5) % 5];
  const s = SG[((i % 7) + 7) % 7];
  const glass = i % 3 === 0 ? '#FFD9A0' : i % 3 === 1 ? '#FFB7D8' : '#B9D6FF';
  const fl = i % 4 === 1 ? 0.75 + 0.25 * Math.sin(t * 13) * Math.sin(t * 3.1) : 1;
  return (
    <g transform={`translate(${x} -200)`}>
      <rect x={-w / 2} y={-h} width={w} height={h + 60} fill={c} /><rect x={-w / 2} y={-h} width={44} height={h} fill={INK} opacity={0.22} /><rect x={w / 2 - 30} y={-h} width={30} height={h} fill="#fff" opacity={0.06} />
      <rect x={-w / 2 - 12} y={-h - 24} width={w + 24} height={40} fill={mixc(c, '#FFFFFF', 0.16)} />
      {N.slice(0, 7).map((r) => N.slice(0, 4).map((q) => {
        const y = -h + 90 + r * 210;
        if (y > -760) return null;
        const on = rnd(i * 31 + r * 7 + q * 3) < 0.46;
        return <g key={`${r}${q}`} transform={`translate(${-w / 2 + 74 + q * ((w - 150) / 3.6)} ${y})`}><rect x={-7} y={-7} width={122} height={144} fill={mixc(c, '#FFFFFF', 0.14)} /><rect width={108} height={130} fill={on ? (q + r) % 3 ? '#FFC98A' : '#FF9CC8' : '#120F2A'} />{on && (q + r) % 4 === 0 && <path d="M 20 130 Q 18 70 40 66 Q 30 40 54 40 Q 78 40 68 66 Q 90 70 88 130 Z" fill={INK} opacity={0.55} />}<path d="M 54 0 L 54 130 M 0 58 L 108 58" stroke={mixc(c, INK, 0.4)} strokeWidth={6} /><rect x={-12} y={134} width={132} height={12} fill={mixc(c, '#FFFFFF', 0.22)} /></g>;
      }))}
      <rect x={-w / 2} y={-650} width={w} height={20} fill={mixc(c, INK, 0.4)} />
      {/* lit window display with mannequins, plants, frames */}
      <rect x={-w / 2 + 46} y={-490} width={w - 290} height={440} fill={INK} /><rect x={-w / 2 + 56} y={-480} width={w - 310} height={420} fill={glass} opacity={0.92} />
      <rect x={-w / 2 + 56} y={-150} width={w - 310} height={90} fill={a} opacity={0.45} />
      {[0, 1, 2].map((q) => q === 1 ? <g key={q} transform={`translate(${-w / 2 + 130 + q * 145} -150)`}><rect x={-44} y={-210} width={88} height={110} rx={6} fill="#fff" stroke={INK} strokeWidth={6} /><path d="M -34 -112 L -6 -168 L 14 -138 L 26 -158 L 36 -112 Z" fill={a} /></g> : <g key={q} transform={`translate(${-w / 2 + 130 + q * 145} -150)`}><path d="M 0 0 L 0 -60" stroke={INK} strokeWidth={8} /><path d="M -46 -60 L -54 -190 Q 0 -230 54 -190 L 46 -60 Z" fill={SC[((i + q) % 5 + 5) % 5]} stroke={INK} strokeWidth={6} /><circle cx={0} cy={-236} r={24} fill="#F4E4DA" stroke={INK} strokeWidth={6} /></g>)}
      <path d={`M ${-w / 2 + 80} -480 L ${-w / 2 + 210} -480 L ${-w / 2 + 90} -60 L ${-w / 2 + 56} -60 L ${-w / 2 + 56} -400 Z`} fill="#fff" opacity={0.18} />
      <rect x={w / 2 - 210} y={-460} width={140} height={460} fill={mixc(a, INK, 0.45)} stroke={INK} strokeWidth={9} /><rect x={w / 2 - 186} y={-430} width={92} height={240} fill={glass} opacity={0.8} /><circle cx={w / 2 - 92} cy={-160} r={8} fill={PAL.gold} />
      <path d={`M ${-w / 2 + 30} -590 L ${w / 2 - 230} -590 L ${w / 2 - 204} -476 L ${-w / 2 + 4} -476 Z`} fill={a} stroke={INK} strokeWidth={6} />
      {[0, 1, 2, 3].map((q) => { const x0 = -w / 2 + 44 + q * ((w - 270) / 4); const d = (w - 270) / 8; return <path key={q} d={`M ${x0} -587 l ${d} 0 l -4 108 l ${-d - 10} 0 Z`} fill="#FFF3E8" opacity={0.85} />; })}
      <g opacity={fl}><rect x={-150} y={-738} width={300} height={78} rx={16} fill={INK} /><rect x={-142} y={-730} width={284} height={62} rx={12} fill="none" stroke={a} strokeWidth={5} /><text x={0} y={-682} textAnchor="middle" fontFamily={MONT} fontWeight={900} fontSize={48} fill="#FFF6EE" stroke={a} strokeWidth={2} style={{filter: `drop-shadow(0 0 10px ${a})`}}>{s}</text></g>
    </g>
  );
};
export const CarSide: React.FC<{x: number; c: string; dir: 1 | -1; t: number; s?: number; y?: number}> = ({x, c, dir, t, s = 1, y = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
    <ellipse cx={0} cy={2} rx={270} ry={14} fill="#05030F" opacity={0.55} />
    <path d="M 235 -90 L 760 -30 L 760 10 L 235 -50 Z" fill="#FFE9B8" opacity={0.22} />
    <path d="M -250 -44 Q -262 -120 -190 -128 L -140 -132 Q -104 -214 -20 -216 L 60 -216 Q 116 -212 156 -134 Q 246 -124 250 -44 Z" fill={c} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M -116 -134 Q -88 -192 -22 -194 L 4 -194 L 4 -134 Z M 22 -194 L 56 -194 Q 96 -190 126 -134 L 22 -134 Z" fill="#9CC4E8" stroke={INK} strokeWidth={6} /><path d="M -60 -188 L -90 -138 L -66 -138 L -36 -190 Z" fill="#fff" opacity={0.4} />
    <path d="M -236 -86 L 244 -86" stroke="#fff" strokeWidth={6} opacity={0.35} /><rect x={-60} y={-112} width={34} height={8} rx={4} fill={INK} /><rect x={62} y={-112} width={34} height={8} rx={4} fill={INK} />
    <rect x={226} y={-104} width={24} height={26} rx={9} fill="#FFF3D0" stroke={INK} strokeWidth={5} /><rect x={-252} y={-106} width={18} height={26} rx={7} fill={PAL.red} stroke={INK} strokeWidth={5} />
    {[-150, 148].map((w) => <g key={w} transform={`translate(${w} -38) rotate(${(x * dir) / 0.75})`}><circle r={46} fill="#15131F" stroke={INK} strokeWidth={8} /><circle r={23} fill="#B9BED2" />{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M 0 0 L 0 -21" stroke={INK} strokeWidth={6} transform={`rotate(${a})`} />)}</g>)}
    <g opacity={0}>{t}</g>
  </g>
);
export const LAMP_X = 620;
export const lampGlow = (x: number) => { const d = Math.abs(((x % LAMP_X) + LAMP_X * 1.5) % LAMP_X - LAMP_X / 2); return Math.max(0, 1 - d / 280); };
/** Avenue: sky, skyline, shopfronts, road with traffic, wet pavement. `cool` 0..1 drains it to blue. */
export const Avenue: React.FC<{t: number; cars?: number}> = ({t, cars = 4}) => {
  const {cam} = useFlat();
  const a = audio(t);
  const f0 = Math.floor((cam.x * 0.7) / 760);
  const l0 = Math.floor(cam.x / LAMP_X);
  return (
    <>
      <NightSky t={t} /><Skyline t={t} />
      <Layer p={0.7}>
        {[-2, -1, 0, 1, 2].map((i) => <Facade key={f0 + i} i={f0 + i} x={(f0 + i) * 760} t={t} />)}
        <rect x={cam.x * 0.7 - 2000} y={-205} width={4000} height={60} fill="#4A3A6A" /><rect x={cam.x * 0.7 - 2000} y={-160} width={4000} height={12} fill="#1B1433" />
      </Layer>
      <Layer p={0.86}>
        <rect x={cam.x * 0.86 - 2000} y={-150} width={4000} height={300} fill="#1A1530" />
        {Array.from({length: 14}).map((_, i) => { const x = Math.floor((cam.x * 0.86) / 260) * 260 - 1700 + i * 260; return <rect key={i} x={x} y={-112} width={130} height={9} rx={4} fill={PAL.cream} opacity={0.5} />; })}
        {N.slice(0, cars).map((i) => { const d = i % 2 ? 1 : -1; const v = 520 + i * 90; const X = 4200; const x = cam.x * 0.86 + ((((d * v * t + i * 1130) % X) + X) % X) - X / 2; return <CarSide key={i} x={x} y={d > 0 ? -66 : -102} dir={d as 1 | -1} c={[PAL.red, '#E9E3F2', PAL.violet, PAL.gold][i % 4]} t={t} s={0.92} />; })}
      </Layer>
      <Layer>
        <defs><linearGradient id="pav" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#5A3C6E" /><stop offset="0.35" stopColor="#33244F" /><stop offset="1" stopColor="#120D26" /></linearGradient></defs>
        <rect x={cam.x - 2000} y={-58} width={4000} height={1500} fill="url(#pav)" /><rect x={cam.x - 2000} y={-62} width={4000} height={16} fill="#9A7AA8" />
        {[34, 130, 250, 400].map((y, r) => <g key={y}><rect x={cam.x - 2000} y={y} width={4000} height={3 + r} fill="#0B0818" opacity={0.35} />{Array.from({length: 24}).map((_, i) => <rect key={i} x={Math.floor(cam.x / 230) * 230 - 2500 + i * 230 + (r % 2) * 115} y={[-46, 34, 130, 250][r]} width={4} height={[80, 96, 120, 150][r]} fill="#0B0818" opacity={0.3} />)}</g>)}
      </Layer>
      {/* neon and lamp reflections smeared on the wet floor */}
      <Layer blend="screen" blur={9}>
        {Array.from({length: 13}).map((_, i) => { const k = Math.floor(cam.x / 210) - 6 + i; return <rect key={k} x={k * 210 + 40 * Math.sin(k)} y={-30 + 60 * rnd(k)} width={46 + rnd(k + 3) * 70} height={300 + 260 * rnd(k + 5)} rx={30} fill={SC[((k % 5) + 5) % 5]} opacity={0.2 + 0.14 * a.bass + 0.04 * Math.sin(t * 2 + k)} />; })}
      </Layer>
      <Layer>
        {[-2, -1, 0, 1, 2, 3].map((i) => { const x = (l0 + i) * LAMP_X; return <g key={l0 + i} transform={`translate(${x} -34)`}><path d="M 0 0 L 0 -900 Q 0 -960 60 -960 L 96 -960" stroke={INK} strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M 0 0 L 0 -900 Q 0 -960 60 -960 L 96 -960" stroke="#5B5480" strokeWidth={11} fill="none" strokeLinecap="round" /><rect x={-20} y={-50} width={40} height={54} rx={7} fill={INK} /><path d="M 50 -952 L 142 -952 L 128 -984 L 64 -984 Z" fill={INK} /><ellipse cx={96} cy={-948} rx={38} ry={13} fill="#FFF3D0" /></g>; })}
      </Layer>
      <Layer blend="screen">
        <defs><linearGradient id="cone4" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={PAL.gold} stopOpacity={0.42} /><stop offset="1" stopColor={PAL.gold} stopOpacity={0} /></linearGradient><radialGradient id="halo4"><stop offset="0" stopColor={PAL.gold} stopOpacity={0.8} /><stop offset="1" stopColor={PAL.gold} stopOpacity={0} /></radialGradient></defs>
        {[-2, -1, 0, 1, 2, 3].map((i) => { const x = (l0 + i) * LAMP_X + 96; return <g key={i}><path d={`M ${x - 34} -980 L ${x + 34} -980 L ${x + 250} 20 L ${x - 250} 20 Z`} fill="url(#cone4)" /><circle cx={x} cy={-980} r={150} fill="url(#halo4)" /><ellipse cx={x} cy={24} rx={260} ry={40} fill={PAL.gold} opacity={0.16} /></g>; })}
      </Layer>
    </>
  );
};

/* ================================================================== interiors. `w` 1 = warm memory, 0 = cold present */
const wall = (w: number, cold: string, warm: string) => mixc(cold, warm, w);
export const Window: React.FC<{x: number; y: number; w: number; h: number; t: number; warm: number; panes?: number}> = ({x, y, w, h, t, warm, panes = 2}) => {
  const id = `wn${Math.round(x)}${Math.round(warm * 100)}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={mixc('#0A1030', '#F2805A', warm)} /><stop offset="1" stopColor={mixc('#2C3C8C', '#FFD08A', warm)} /></linearGradient><clipPath id={`${id}c`}><rect width={w} height={h} /></clipPath></defs>
      <rect x={-18} y={-18} width={w + 36} height={h + 36} rx={6} fill={mixc('#1C2140', '#7A3E2E', warm)} stroke={INK} strokeWidth={7} />
      <g clipPath={`url(#${id}c)`}>
        <rect width={w} height={h} fill={`url(#${id})`} />
        <circle cx={w * 0.72} cy={h * (0.24 + 0.1 * warm)} r={34 + 14 * warm} fill="#FFF3E0" opacity={0.92} />
        {N.slice(0, 9).map((i) => { const bw = w / 7; const bh = h * (0.24 + 0.42 * rnd(i + x)); return <g key={i}><rect x={i * bw - 30} y={h - bh} width={bw - 4} height={bh} fill={mixc(i % 2 ? '#141A44' : '#1C2458', i % 2 ? '#B85A50' : '#C96F58', warm)} />{N.slice(0, 8).map((q) => rnd(i * 9 + q) > 0.45 && h - bh + 16 + q * 30 < h && <rect key={q} x={i * bw - 18 + (q % 2) * bw * 0.4} y={h - bh + 14 + q * 28} width={bw * 0.24} height={13} fill={PAL.gold} opacity={0.6 + 0.3 * Math.sin(t + i * q)} />)}</g>; })}
        <path d={`M ${w * 0.1} 0 L ${w * 0.3} 0 L ${w * 0.08} ${h} L ${-w * 0.12} ${h} Z`} fill="#fff" opacity={0.12} />
      </g>
      {N.slice(1, panes).map((i) => <rect key={i} x={(w * i) / panes - 7} y={0} width={14} height={h} fill={mixc('#1C2140', '#7A3E2E', warm)} />)}
      <rect x={-34} y={h + 10} width={w + 68} height={22} rx={6} fill={mixc('#39406E', '#A9604A', warm)} stroke={INK} strokeWidth={6} />
    </g>
  );
};
export const Boards: React.FC<{c: string; y?: number}> = ({c, y = -70}) => (
  <><rect x={-2000} y={y} width={4000} height={1400} fill={c} />{[y + 60, y + 150, y + 270, y + 430].map((q, r) => <g key={q}><rect x={-2000} y={q} width={4000} height={4} fill={INK} opacity={0.25} />{N.map((i) => <rect key={i} x={-1700 + i * 230 + (r % 2) * 120} y={[y, y + 60, y + 150, y + 270][r]} width={4} height={[60, 90, 120, 160][r]} fill={INK} opacity={0.22} />)}</g>)}<rect x={-2000} y={y} width={4000} height={70} fill={INK} opacity={0.14} /></>
);
export const PlantPot: React.FC<{x: number; y?: number; s?: number; t: number; c?: string}> = ({x, y = 0, s = 1, t, c = '#2F8068'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={2} rx={80} ry={12} fill="#05030F" opacity={0.35} />
    {[-66, -40, -14, 14, 42, 68].map((a, i) => <g key={a} transform={`translate(0 -108) rotate(${a + 2.5 * Math.sin(t * 0.9 + i)})`}><path d={`M 0 0 Q -44 -110 0 ${-210 - (i % 3) * 36} Q 44 -110 0 0 Z`} fill={i % 2 ? c : mixc(c, '#FFFFFF', 0.22)} stroke={INK} strokeWidth={6} /><path d={`M 0 -10 L 0 ${-180 - (i % 3) * 36}`} stroke={INK} strokeWidth={3} opacity={0.4} /></g>)}
    <path d="M -66 -118 L 66 -118 L 50 0 L -50 0 Z" fill="#B3475A" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M -58 -88 L 58 -88" stroke="#fff" strokeWidth={7} opacity={0.3} />
  </g>
);
export const PendantL: React.FC<{x: number; t: number; on: number; y?: number}> = ({x, t, on, y = -1040}) => (
  <g transform={`translate(${x} ${y - 700}) rotate(${Math.sin(t * 0.8 + x) * 0.8})`}><path d="M 0 0 L 0 700" stroke={INK} strokeWidth={7} /><path d="M -76 768 Q -70 700 0 694 Q 70 700 76 768 Z" fill={PAL.wine} stroke={INK} strokeWidth={8} /><ellipse cx={0} cy={769} rx={72} ry={11} fill={on > 0.2 ? '#FFF3D0' : '#8A86A8'} stroke={INK} strokeWidth={5} /></g>
);
export const TableR: React.FC<{x?: number; y?: number; w?: number; c?: string; children?: React.ReactNode}> = ({x = 0, y = 0, w = 270, c = '#A65A3C', children}) => (
  <g transform={`translate(${x} ${y})`}><ellipse cx={0} cy={6} rx={150} ry={16} fill="#05030F" opacity={0.4} /><path d="M 0 -236 L 0 -14 M -86 2 Q 0 -36 86 2" stroke={INK} strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M 0 -232 L 0 -16" stroke="#6A3A2E" strokeWidth={10} /><rect x={-w} y={-256} width={w * 2} height={32} rx={14} fill={c} stroke={INK} strokeWidth={8} /><rect x={-w + 18} y={-250} width={w * 1.1} height={8} rx={4} fill="#fff" opacity={0.25} />{children}</g>
);
export const Mug: React.FC<{x: number; t: number; c?: string; steam?: number; y?: number}> = ({x, t, c = PAL.red, steam = 1, y = -258}) => (
  <g transform={`translate(${x} ${y})`}><rect x={-44} y={-5} width={88} height={9} rx={4} fill={PAL.cream} stroke={INK} strokeWidth={4} /><path d="M 24 -42 Q 50 -42 46 -22 Q 40 -10 24 -14" fill="none" stroke={INK} strokeWidth={9} /><path d="M -30 -54 L 30 -54 Q 30 -4 0 -4 Q -30 -4 -30 -54 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {steam > 0 && [0, 1].map((i) => { const k = (t * 0.35 + i / 2) % 1; return <path key={i} d={`M ${-8 + i * 16} ${-66 - k * 60} q ${13 * Math.sin(t * 1.6 + i)} -17 0 -34 q ${-13 * Math.sin(t * 1.6 + i)} -17 0 -34`} stroke="#fff" strokeWidth={7} fill="none" opacity={0.45 * steam * Math.sin(k * Math.PI)} strokeLinecap="round" />; })}</g>
);
export const ChairL: React.FC<{x: number; c?: string}> = ({x, c = '#7A2A3C'}) => (
  <g transform={`translate(${x} 0)`}><ellipse cx={0} cy={4} rx={104} ry={13} fill="#05030F" opacity={0.35} /><path d="M -74 0 L -70 -160 M 74 0 L 70 -160" stroke={INK} strokeWidth={17} strokeLinecap="round" /><path d="M -80 -176 L -92 -430 Q 0 -474 92 -430 L 80 -176 Z" fill={c} stroke={INK} strokeWidth={9} strokeLinejoin="round" /><path d="M -62 -214 L -70 -404 Q 0 -434 70 -404 L 62 -214 Z" fill="#fff" opacity={0.08} /><rect x={-92} y={-184} width={184} height={40} rx={14} fill={mixc(c, '#FFFFFF', 0.15)} stroke={INK} strokeWidth={8} /></g>
);
/** Café, seen from exactly the same place in the memory and in the present. */
export const Cafe: React.FC<{t: number; w: number}> = ({t, w}) => (
  <>
    <Layer p={0.8}>
      <rect x={-1600} y={-2200} width={3200} height={2300} fill={wall(w, '#1D2450', '#C46A4E')} /><rect x={-1600} y={-420} width={3200} height={360} fill={wall(w, '#151A3E', '#8E3F38')} />{N.map((i) => <rect key={i} x={-1500 + i * 190} y={-420} width={6} height={350} fill={INK} opacity={0.22} />)}<rect x={-1600} y={-434} width={3200} height={20} fill={wall(w, '#39427C', '#E09A6E')} />
      <Window x={-560} y={-1130} w={480} h={600} t={t} warm={w} /><Window x={80} y={-1130} w={480} h={600} t={t} warm={w} />
      <g transform="translate(-760 -760)"><rect x={-90} y={-120} width={180} height={230} rx={8} fill={PAL.cream} stroke={INK} strokeWidth={9} /><circle cx={0} cy={-26} r={52} fill={PAL.red} /><rect x={-50} y={52} width={100} height={12} rx={6} fill={INK} /></g>
      <g transform="translate(790 -700)"><path d="M -150 0 L 150 0 M -150 -190 L 150 -190" stroke={INK} strokeWidth={24} />{N.slice(0, 6).map((i) => <rect key={i} x={-130 + i * 44} y={(i % 2 ? -12 : -202) - 74 - (i % 3) * 16} width={32} height={74 + (i % 3) * 16} rx={6} fill={SC[i % 5]} stroke={INK} strokeWidth={5} />)}</g>
    </Layer>
    <Layer><Boards c={wall(w, '#2A2E5E', '#B0664A')} /><PlantPot x={-640} t={t} s={1.35} /><PlantPot x={650} t={t} s={1.15} /></Layer>
    <Layer p={0.95}><PendantL x={-250} t={t} on={w} /><PendantL x={260} t={t} on={w} /></Layer>
    {w > 0.3 && <Layer blend="screen" blur={18} o={w}><path d="M -560 -1100 L -80 -1100 L 250 60 L -330 60 Z" fill={PAL.gold} opacity={0.2} /><path d="M 80 -1100 L 560 -1100 L 890 60 L 310 60 Z" fill={PAL.gold} opacity={0.18} /></Layer>}
  </>
);
/** His bedroom at night. `h` drives the clock hands. */
export const Bedroom: React.FC<{t: number; h: number; glow?: number}> = ({t, h, glow = 0}) => (
  <>
    <Layer p={0.85}>
      <rect x={-1600} y={-2200} width={3200} height={2300} fill="#1B1F48" />{N.map((i) => <rect key={i} x={-1500 + i * 200} y={-2200} width={90} height={2300} fill="#fff" opacity={0.018} />)}
      <Window x={-290} y={-1150} w={520} h={560} t={t} warm={0} />
      <path d={`M -380 -1210 Q ${-300 + 9 * Math.sin(t)} -800 ${-350 + 14 * Math.sin(t * 0.9)} -480 L -460 -480 L -450 -1210 Z`} fill={PAL.wine} stroke={INK} strokeWidth={7} /><path d={`M 320 -1210 Q ${240 + 9 * Math.sin(t + 1)} -800 ${290 + 14 * Math.sin(t * 0.9 + 1)} -480 L 400 -480 L 390 -1210 Z`} fill={PAL.wine} stroke={INK} strokeWidth={7} /><path d="M -500 -1214 L 440 -1214" stroke={INK} strokeWidth={16} strokeLinecap="round" />
      <g transform="translate(500 -1000)"><circle r={78} fill={PAL.cream} stroke={INK} strokeWidth={12} />{N.slice(0, 12).map((i) => <path key={i} d="M 0 -62 L 0 -50" stroke={INK} strokeWidth={6} transform={`rotate(${i * 30})`} />)}<path d="M 0 0 L 0 -36" stroke={INK} strokeWidth={9} strokeLinecap="round" transform={`rotate(${h * 30})`} /><path d="M 0 0 L 0 -54" stroke={PAL.red} strokeWidth={6} strokeLinecap="round" transform={`rotate(${h * 360})`} /></g>
      <g transform="translate(-560 -800)"><rect x={-84} y={-110} width={168} height={220} rx={6} fill="#0E0B1C" stroke={INK} strokeWidth={8} /><text x={0} y={16} textAnchor="middle" fontFamily={MONT} fontWeight={900} fontSize={60} fill={PAL.red}>444</text></g>
    </Layer>
    <Layer>
      <Boards c="#272450" />
      <g><path d="M -470 -10 L -470 -520 Q -470 -560 -430 -560 L 340 -560 Q 380 -560 380 -520 L 380 -10 Z" fill="#3A2C5E" stroke={INK} strokeWidth={10} /><rect x={-510} y={-210} width={930} height={170} rx={34} fill="#4A5AA8" stroke={INK} strokeWidth={10} /><path d="M -500 -120 Q -300 -90 -60 -122 T 410 -112" stroke={INK} strokeWidth={6} opacity={0.35} fill="none" /><rect x={-440} y={-300} width={230} height={110} rx={46} fill="#E9E3F2" stroke={INK} strokeWidth={9} /><rect x={110} y={-300} width={230} height={110} rx={46} fill="#CFC8E4" stroke={INK} strokeWidth={9} /></g>
      <g transform="translate(560 0)"><path d="M 0 0 L 0 -380" stroke={INK} strokeWidth={16} /><path d="M -80 -370 L 80 -370 L 48 -500 L -48 -500 Z" fill={PAL.gold} stroke={INK} strokeWidth={8} /><ellipse cx={0} cy={2} rx={60} ry={12} fill={INK} /></g>
    </Layer>
    <Layer blend="screen"><defs><radialGradient id="bl4"><stop offset="0" stopColor={PAL.gold} stopOpacity={0.55} /><stop offset="1" stopColor={PAL.gold} stopOpacity={0} /></radialGradient></defs><circle cx={560} cy={-430} r={330} fill="url(#bl4)" /><path d="M -270 -590 L 230 -590 L 380 40 L -480 40 Z" fill="#6E8CFF" opacity={0.1 + glow * 0.1} /></Layer>
  </>
);
/** Living room with a table set for two. */
export const Dining: React.FC<{t: number; w: number; night: number; candle: number}> = ({t, w, night, candle}) => (
  <>
    <Layer p={0.8}>
      <rect x={-1600} y={-2200} width={3200} height={2300} fill={wall(w, '#221C48', '#7A2A3E')} />{N.map((i) => <path key={i} d={`M ${-1500 + i * 200} -2200 L ${-1500 + i * 200} -420`} stroke="#fff" strokeWidth={3} opacity={0.05} />)}<rect x={-1600} y={-420} width={3200} height={360} fill={wall(w, '#19143A', '#541A30')} /><rect x={-1600} y={-432} width={3200} height={16} fill={wall(w, '#4A4080', '#C4705E')} />
      <Window x={-330} y={-1180} w={660} h={620} t={t} warm={1 - night} panes={3} />
      {[-640, 640].map((x, i) => <g key={x} transform={`translate(${x} -860)`}><rect x={-86} y={-110} width={172} height={220} rx={8} fill={PAL.cream} stroke={INK} strokeWidth={9} />{i ? <path d="M -60 80 Q -30 -40 0 30 T 60 -60 L 60 80 Z" fill={PAL.magenta} /> : <g><circle cx={-18} cy={-10} r={42} fill={PAL.gold} /><circle cx={24} cy={24} r={34} fill={PAL.red} opacity={0.85} /></g>}</g>)}
    </Layer>
    <Layer><Boards c={wall(w, '#2C2350', '#8A3E3E')} /><ellipse cx={0} cy={60} rx={620} ry={64} fill={wall(w, '#3A2E6A', '#B0485A')} opacity={0.7} /><PlantPot x={-660} t={t} s={1.4} /><PlantPot x={670} t={t} s={1.2} /></Layer>
    <Layer blend="screen"><defs><radialGradient id="cd4"><stop offset="0" stopColor={PAL.gold} stopOpacity={0.7} /><stop offset="1" stopColor={PAL.gold} stopOpacity={0} /></radialGradient></defs><circle cx={0} cy={-370} r={470 + 14 * Math.sin(t * 9)} fill="url(#cd4)" opacity={candle * 0.75} /></Layer>
  </>
);
export const Candle: React.FC<{x: number; t: number; h: number; k: number}> = ({x, t, h, k}) => (
  <g transform={`translate(${x} -256)`}><rect x={-22} y={-9} width={44} height={10} rx={4} fill={PAL.gold} stroke={INK} strokeWidth={4} /><rect x={-11} y={-h - 8} width={22} height={h} rx={5} fill={PAL.cream} stroke={INK} strokeWidth={5} />{k > 0.05 && <path d={`M 0 ${-h - 10} Q ${-13 * k} ${-h - 26} ${2 * Math.sin(t * 11)} ${-h - 10 - 44 * k} Q ${13 * k} ${-h - 26} 0 ${-h - 10} Z`} fill={PAL.gold} stroke="#FF8A3D" strokeWidth={4} />}{k < 0.5 && <path d={`M 0 ${-h - 12} q ${10 * Math.sin(t * 2)} -26 0 -50 q ${-10 * Math.sin(t * 2)} -24 0 -46`} stroke="#fff" strokeWidth={5} opacity={0.35 * (1 - k)} fill="none" strokeLinecap="round" />}</g>
);
export const Bouquet: React.FC<{s?: number; t: number}> = ({s = 1, t}) => (
  <g transform={`scale(${s})`}><path d="M -34 -10 L 34 -10 L 16 92 L -16 92 Z" fill="#FFF3E8" stroke={INK} strokeWidth={6} strokeLinejoin="round" />{[[-40, -40], [0, -62], [40, -40], [-20, -20], [22, -18]].map(([x, y], i) => <g key={i} transform={`translate(${x + 2 * Math.sin(t * 2 + i)} ${y})`}><circle r={25} fill={i % 2 ? PAL.magenta : PAL.red} stroke={INK} strokeWidth={5} /><path d="M -10 0 Q 0 -14 10 0 Q 0 12 -10 0 M -4 4 Q 6 -4 12 6" stroke="#FFD0DA" strokeWidth={4} fill="none" /></g>)}<path d="M -28 20 Q 0 36 28 20" stroke={PAL.red} strokeWidth={8} fill="none" /></g>
);
export const Gift: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}><rect x={-46} y={-62} width={92} height={62} rx={5} fill={PAL.wine} stroke={INK} strokeWidth={6} /><rect x={-54} y={-82} width={108} height={26} rx={5} fill={PAL.red} stroke={INK} strokeWidth={6} /><rect x={-9} y={-82} width={18} height={82} fill={PAL.gold} /><path d="M 0 -84 Q -44 -122 -36 -88 Q -30 -78 0 -84 Q 44 -122 36 -88 Q 30 -78 0 -84" fill={PAL.gold} stroke={INK} strokeWidth={5} /></g>
);
/** Rooftop terrace. w 0 cold blue … 1 red and gold; the city brightens with it and with the bass. */
export const Terrace: React.FC<{t: number; w: number; bare?: number}> = ({t, w, bare = 0}) => {
  const a = audio(t);
  return (
    <>
      <NightSky t={t} c={[mixc('#060A20', '#1A0818', w), mixc('#11204E', '#4A1238', w), mixc('#1E3F86', '#B02848', w), mixc('#3E6FB8', '#FFB05E', w)]} moon={[-270, -1130]} />
      <Skyline t={t} c={mixc('#1B2C66', '#5A1A3E', w)} base={-190} k={0.95} lit={0.3 + 0.35 * w} warm={mixc('#9CC4FF', PAL.gold, w)} />
      <Layer p={0.6} blend="screen" blur={30} o={0.35 + 0.5 * w + 0.2 * a.bass * w}><ellipse cx={0} cy={-260} rx={1000} ry={210} fill={mixc('#2A5CC8', '#FF7A4A', w)} opacity={0.6} /></Layer>
      <Layer>
        <rect x={-1600} y={-70} width={3200} height={1300} fill={mixc('#1E2A56', '#6A2A3E', w)} />{[-10, 80, 190, 330].map((y) => <rect key={y} x={-1600} y={y} width={3200} height={4} fill={INK} opacity={0.3} />)}{N.map((i) => <rect key={i} x={-1500 + i * 200} y={-70} width={4} height={400} fill={INK} opacity={0.2} />)}
        <rect x={-1600} y={-344} width={3200} height={26} rx={8} fill={mixc('#7488C0', '#E9A070', w)} stroke={INK} strokeWidth={7} />{Array.from({length: 23}).map((_, i) => <rect key={i} x={-1540 + i * 140} y={-318} width={14} height={252} fill={mixc('#5A6CA6', '#C47A5E', w)} stroke={INK} strokeWidth={5} />)}<rect x={-1600} y={-82} width={3200} height={20} fill={INK} />
      </Layer>
      {bare < 1 && <Layer o={1 - bare}><PlantPot x={-570} t={t} s={1.3} /><PlantPot x={590} t={t} s={1.45} />
        <path d="M -1100 -1060 Q -550 -800 0 -1010 Q 550 -800 1100 -1060" stroke={INK} strokeWidth={6} fill="none" />{Array.from({length: 23}).map((_, i) => { const x = -1100 + i * 100; const k = ((x + 1100) % 1100) / 1100; const y = -1060 + 50 * (x > 0 ? 1 - k : k) + 400 * k * (1 - k) * 1.15; return <g key={i} transform={`translate(${x} ${y})`}><circle r={30} fill={PAL.gold} opacity={0.18 + 0.12 * a.pulse} /><circle cy={6} r={12} fill={mixc('#9CB4E8', '#FFF0C8', 0.3 + 0.7 * w)} stroke={INK} strokeWidth={4} /></g>; })}</Layer>}
    </>
  );
};
/** Party: LED wall that is a live spectrum, stage, moving beams. */
export const Club: React.FC<{t: number; dim?: number; bars: number[]}> = ({t, dim = 0, bars}) => {
  const a = audio(t);
  return (
    <>
      <Layer p={0.7}>
        <defs><linearGradient id="clw" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#12081F" /><stop offset="1" stopColor="#4A1040" /></linearGradient></defs>
        <rect x={-1600} y={-2200} width={3200} height={2300} fill="url(#clw)" />
        {[-1180, 700].map((x) => <Window key={x} x={x} y={-1100} w={430} h={560} t={t} warm={0.12} />)}
        <rect x={-560} y={-1290} width={1120} height={760} rx={20} fill="#0B0614" stroke={INK} strokeWidth={14} />
        {bars.map((v, i) => <g key={i}>{N.slice(0, 12).map((q) => q / 12 < 0.1 + v * 0.9 && <rect key={q} x={-534 + i * 38.2} y={-574 - q * 56} width={29} height={42} rx={5} fill={mixc(PAL.violet, q > 7 ? PAL.gold : PAL.magenta, Math.min(1, q / 8))} opacity={0.85 - dim * 0.6} />)}</g>)}
        <text x={0} y={-1010} textAnchor="middle" fontFamily={MONT} fontWeight={900} fontSize={250} fill="#FFF6EE" opacity={0.92 - dim * 0.5} style={{filter: `drop-shadow(0 0 ${18 + 22 * a.bass}px ${PAL.red})`}}>444</text>
        <rect x={-700} y={-300} width={1400} height={260} fill="#1C0F2C" stroke={INK} strokeWidth={10} />{N.slice(0, 14).map((i) => <circle key={i} cx={-650 + i * 100} cy={-250} r={12} fill={(i + Math.floor(t * 3)) % 3 ? PAL.gold : PAL.magenta} opacity={0.9 - dim * 0.6} />)}
        {[-790, 790].map((x) => <g key={x} transform={`translate(${x} -40)`}><rect x={-90} y={-470} width={180} height={470} rx={12} fill="#15101F" stroke={INK} strokeWidth={10} />{[-350, -150].map((y) => <g key={y}><circle cy={y} r={62 + 5 * a.bass} fill="#2B2438" stroke={INK} strokeWidth={8} /><circle cy={y} r={26 + 4 * a.bass} fill={PAL.red} /></g>)}</g>)}
      </Layer>
      <Layer p={0.75} blend="screen" blur={5} o={(0.55 + 0.35 * a.mid) * (1 - dim * 0.7)}>
        {[-620, -310, 0, 310, 620].map((x, i) => { const an = Math.sin(t * (0.9 + i * 0.13) + i * 1.4) * 34; return <path key={x} transform={`translate(${x} -1500) rotate(${an})`} d="M -14 0 L 14 0 L 190 1650 L -190 1650 Z" fill={[PAL.magenta, PAL.red, PAL.violet, PAL.gold, PAL.blue][i]} opacity={0.26} />; })}
      </Layer>
      <Layer>
        <rect x={-1600} y={-60} width={3200} height={1300} fill="#2A0F33" />{[-60, 20, 120, 250, 410].map((y, r) => <g key={y}>{Array.from({length: 18}).map((_, i) => <rect key={i} x={-1600 + i * 190 + (r % 2) * 95} y={y} width={182} height={[74, 94, 124, 154, 500][r]} rx={4} fill={[PAL.magenta, PAL.violet, PAL.red, PAL.blue][(i * 3 + r * 2 + Math.floor(t * 1.48)) % 4]} opacity={0.1 + 0.22 * a.bass * ((i + r) % 2) * (1 - dim)} />)}</g>)}
      </Layer>
    </>
  );
};
/** Dressing room with a lit mirror. */
export const Dressing: React.FC<{t: number; c: string; children?: React.ReactNode; back?: React.ReactNode}> = ({t, c, back}) => (
  <>
    <Layer p={0.9}>
      <rect x={-1600} y={-2200} width={3200} height={2300} fill={mixc(c, '#0B0818', 0.62)} />{N.map((i) => <rect key={i} x={-1500 + i * 190} y={-2200} width={6} height={2300} fill="#fff" opacity={0.05} />)}
      <rect x={-250} y={-1040} width={500} height={900} rx={250} fill={PAL.gold} stroke={INK} strokeWidth={12} /><rect x={-222} y={-1012} width={444} height={844} rx={222} fill={mixc(c, '#1A1734', 0.7)} />
      {N.slice(0, 12).map((i) => { const a = Math.PI * (1.02 + (i / 11) * 0.96); return <circle key={i} cx={Math.cos(a) * 290} cy={-790 + Math.sin(a) * 290} r={17} fill="#FFF3D0" stroke={INK} strokeWidth={5} style={{filter: `drop-shadow(0 0 ${12 + 5 * Math.sin(t * 2 + i)}px ${PAL.gold})`}} />; })}
      <g transform="translate(-440 -560)"><path d="M -110 0 L 110 0" stroke={INK} strokeWidth={14} />{[-70, -10, 50].map((x, i) => <g key={x} transform={`translate(${x} 0)`}><path d="M 0 0 L 0 26" stroke={INK} strokeWidth={6} /><path d="M -40 40 Q 0 14 40 40 L 32 250 L -32 250 Z" fill={[PAL.red, '#2B3150', PAL.violet][i]} stroke={INK} strokeWidth={6} /></g>)}</g>
    </Layer>
    {back}
    <Layer><Boards c={mixc(c, '#1A1230', 0.6)} y={-60} /></Layer>
  </>
);
export {AbsoluteFill};
