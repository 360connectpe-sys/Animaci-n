import React from 'react';
import {Layer, rng} from '../../por-esos-ojos/core/camera';
import {INK} from '../../colapso/components/Stickman';
import {mix} from '../../colapso/components/ParkBackground';
import {Stars} from '../../lacancion/env/Places';
import {Glow} from '../../aquelnap/env/World';
import {GARDEN, NIGHT, WARM} from '../data/timeline';

const G = GARDEN;
const N = NIGHT;
const Wm = WARM;
export const GARDEN_Y = 1780;
export const STATUE = {x: 540, base: 1330, headY: 640, haloY: 470};

/* ------------------------------------------------------------------ vines that grow (stroke reveal) */
const Vine: React.FC<{d: string; grow: number; w?: number; c?: string; leaves?: [number, number][]; t: number}> = ({d, grow, w = 7, c = G.emerald, leaves = [], t}) => (
  <g>
    <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - grow} />
    {leaves.map(([x, y], i) =>
      i / leaves.length < grow ? (
        <ellipse key={i} cx={x} cy={y} rx={14} ry={8} fill={i % 3 ? G.leaf : G.emerald} stroke={INK} strokeWidth={2.5} transform={`rotate(${(i * 57) % 180 + Math.sin(t + i) * 8} ${x} ${y})`} />
      ) : null,
    )}
  </g>
);

/* ------------------------------------------------------------------ marble angel (symbolic, our own design) */
export const Statue: React.FC<{t: number; grow: number; halo?: number; gold?: number; tears?: number}> = ({t, grow, halo = 1, gold = 0, tears = 1}) => {
  const m = mix(G.marble, '#FFE8C8', gold);
  const sh = mix('#B9B4C4', '#D8B890', gold);
  const {x, base, headY, haloY} = STATUE;
  const wing = (s: number) => (
    <g transform={`translate(${x + s * 120} ${headY + 230}) scale(${s} 1) rotate(${-8 + Math.sin(t * 0.6) * 1.2})`}>
      {Array.from({length: 6}).map((_, i) => {
        const len = 470 - i * 46;
        const a = -38 + i * 16;
        return (
          <g key={i} transform={`rotate(${a})`}>
            <path d={`M 0 0 Q ${len * 0.5} -60 ${len} -14 Q ${len * 0.55} 34 0 22 Z`} fill={i % 2 ? m : mix(m, sh, 0.3)} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <path d={`M ${len * 0.62} -18 Q ${len * 0.85} -16 ${len - 8} -12`} stroke={mix('#E8A8A8', Wm.gold, gold)} strokeWidth={6} fill="none" opacity={0.7} />
          </g>
        );
      })}
    </g>
  );
  return (
    <g>
      {/* halo */}
      <g opacity={halo}>
        <Glow x={x} y={haloY} r={260} c={G.halo} o={0.45 + 0.1 * Math.sin(t * 2)} />
        <ellipse cx={x} cy={haloY} rx={150} ry={34} fill="none" stroke="#FFF6DA" strokeWidth={16} />
        <ellipse cx={x} cy={haloY} rx={150} ry={34} fill="none" stroke={G.halo} strokeWidth={34} opacity={0.35} filter="url(#blur8)" />
      </g>
      {wing(-1)}
      {wing(1)}
      {/* shoulders / bust */}
      <path d={`M ${x - 210} ${base - 40} Q ${x - 220} ${headY + 220} ${x - 90} ${headY + 160} L ${x + 90} ${headY + 160} Q ${x + 220} ${headY + 220} ${x + 210} ${base - 40} Z`} fill={m} stroke={INK} strokeWidth={9} />
      <path d={`M ${x - 150} ${headY + 260} Q ${x} ${headY + 330} ${x + 150} ${headY + 260}`} stroke={sh} strokeWidth={10} fill="none" opacity={0.7} />
      {/* head (round like our characters, but carved) */}
      <circle cx={x} cy={headY} r={150} fill={m} stroke={INK} strokeWidth={9} />
      <circle cx={x - 40} cy={headY + 40} r={150} fill={sh} opacity={0.25} clipPath="url(#st-head)" />
      <defs>
        <clipPath id="st-head">
          <circle cx={x} cy={headY} r={150} />
        </clipPath>
      </defs>
      {/* curls */}
      {Array.from({length: 11}).map((_, i) => {
        const a = Math.PI + (i / 10) * Math.PI;
        return <circle key={i} cx={x + Math.cos(a) * 140} cy={headY + Math.sin(a) * 140 + 10} r={40} fill={m} stroke={INK} strokeWidth={6} />;
      })}
      {/* flower crown */}
      {[-110, -60, 60, 110].map((dx, i) => (
        <g key={dx} transform={`translate(${x + dx} ${headY - 120 + Math.abs(dx) * 0.5})`}>
          {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={Math.cos(k * 1.26) * 14} cy={Math.sin(k * 1.26) * 14} r={12} fill={i % 2 ? '#E85A7A' : '#F4A0B0'} stroke={INK} strokeWidth={3} />)}
          <circle r={8} fill={Wm.gold} />
        </g>
      ))}
      {/* closed eyes + soft mouth */}
      {[-1, 1].map((s) => <path key={s} d={`M ${x + s * 52 - 22} ${headY + 6} Q ${x + s * 52} ${headY + 20} ${x + s * 52 + 22} ${headY + 6}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />)}
      <path d={`M ${x - 16} ${headY + 70} Q ${x} ${headY + 64} ${x + 16} ${headY + 70}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* dark tears (the pain that piles up) */}
      {[-1, 1].map((s) => (
        <g key={`t${s}`} opacity={tears}>
          <path d={`M ${x + s * 52} ${headY + 20} Q ${x + s * 56} ${headY + 70} ${x + s * 50} ${headY + 120}`} stroke="#1A1226" strokeWidth={10} fill="none" strokeLinecap="round" />
          <circle cx={x + s * 50} cy={headY + 126 + ((t * 10) % 6)} r={7} fill="#1A1226" />
        </g>
      ))}
      {/* pedestal */}
      <rect x={x - 230} y={base - 50} width={460} height={60} rx={8} fill={mix('#CFCAD8', '#E8D0A8', gold)} stroke={INK} strokeWidth={8} />
      <rect x={x - 190} y={base + 10} width={380} height={320} fill={mix('#A8A2B8', '#C8A880', gold)} stroke={INK} strokeWidth={8} />
      <rect x={x - 150} y={base + 60} width={300} height={220} fill="none" stroke={INK} strokeWidth={5} opacity={0.4} />
      <Vine t={t} grow={grow} d={`M ${x - 190} ${base + 330} Q ${x - 120} ${base + 200} ${x - 170} ${base + 80} Q ${x - 210} ${headY + 260} ${x - 120} ${headY + 200}`} leaves={Array.from({length: 12}).map((_, i) => [x - 180 + Math.sin(i) * 30, base + 300 - i * 60] as [number, number])} />
      <Vine t={t} grow={grow * 0.9} d={`M ${x + 190} ${base + 330} Q ${x + 140} ${base + 160} ${x + 200} ${base + 40} Q ${x + 220} ${headY + 300} ${x + 100} ${headY + 180}`} leaves={Array.from({length: 11}).map((_, i) => [x + 185 - Math.sin(i) * 30, base + 300 - i * 62] as [number, number])} />
    </g>
  );
};

/* ------------------------------------------------------------------ the garden */
const Column: React.FC<{x: number; base: number; h: number; c: string; broken?: boolean}> = ({x, base, h, c, broken}) => (
  <g>
    <rect x={x - 60} y={base - 40} width={120} height={40} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={x - 44} y={base - h} width={88} height={h - 40} fill={c} stroke={INK} strokeWidth={6} />
    {[-22, 0, 22].map((dx) => <path key={dx} d={`M ${x + dx} ${base - h + 20} L ${x + dx} ${base - 50}`} stroke={INK} strokeWidth={3} opacity={0.3} />)}
    {broken ? (
      <path d={`M ${x - 44} ${base - h} L ${x - 10} ${base - h - 40} L ${x + 10} ${base - h - 14} L ${x + 44} ${base - h - 30} L ${x + 44} ${base - h} Z`} fill={c} stroke={INK} strokeWidth={6} />
    ) : (
      <g>
        <rect x={x - 66} y={base - h - 40} width={132} height={40} fill={c} stroke={INK} strokeWidth={6} />
        <path d={`M ${x - 66} ${base - h - 20} q -24 0 -24 20 M ${x + 66} ${base - h - 20} q 24 0 24 20`} stroke={INK} strokeWidth={5} fill="none" />
      </g>
    )}
  </g>
);
const Bush: React.FC<{x: number; y: number; s: number; c: string; fl: string; t: number; i: number}> = ({x, y, s, c, fl, t, i}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 0.8 + i) * 1.5})`}>
    {[-60, 0, 60, -30, 30].map((dx, k) => <circle key={k} cx={dx} cy={k > 2 ? -70 : -30} r={60} fill={k % 2 ? c : mix(c, '#000000', 0.15)} stroke={INK} strokeWidth={5} />)}
    {[[-50, -60], [10, -100], [50, -40], [-10, -30], [40, -90]].map(([fx, fy], k) => (
      <g key={k} transform={`translate(${fx} ${fy})`}>
        {[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={Math.cos(j * 1.26) * 9} cy={Math.sin(j * 1.26) * 9} r={8} fill={fl} />)}
        <circle r={5} fill={Wm.gold} />
      </g>
    ))}
  </g>
);

export const AngelGarden: React.FC<{t: number; grow?: number; gold?: number; statue?: number; moon?: number}> = ({t, grow = 1, gold = 0, statue = 1, moon = 1}) => {
  const r = rng(77);
  const sky0 = mix('#0E0A2A', '#5A3A88', gold);
  const sky1 = mix(G.deep, Wm.coral, gold);
  const sky2 = mix(G.slate, Wm.gold, gold);
  return (
    <g>
      <defs>
        <linearGradient id="ag-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky0} />
          <stop offset="0.55" stopColor={sky1} />
          <stop offset="1" stopColor={sky2} />
        </linearGradient>
        <radialGradient id="ag-fog" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#E8E6F4" stopOpacity={0.45} />
          <stop offset="1" stopColor="#E8E6F4" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-1400} y={-900} width={4000} height={3000} fill="url(#ag-sky)" />
      <Layer depth={0.05}>
        <Stars t={t} n={140} k={1 - gold * 0.6} />
        <g opacity={moon * (1 - gold)}>
          <Glow x={880} y={260} r={240} c="#E8E2FF" o={0.4} />
          <circle cx={880} cy={260} r={96} fill="#F4F0FF" />
        </g>
      </Layer>
      {/* far cypresses + ruins */}
      <Layer depth={0.2}>
        {Array.from({length: 14}).map((_, i) => {
          const x = -1200 + i * 260 + (i % 3) * 40;
          const h = 420 + (i % 4) * 90;
          return <path key={i} d={`M ${x} 1260 Q ${x - 50} ${1260 - h * 0.6} ${x} ${1260 - h} Q ${x + 50} ${1260 - h * 0.6} ${x} 1260 Z`} fill={mix('#1A2E3A', '#7A5A4A', gold)} />;
        })}
        <rect x={-1400} y={1240} width={4000} height={400} fill={mix('#1A2638', '#7A5A5A', gold)} />
      </Layer>
      {/* light rays from above */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M ${300 + i * 110} -200 L ${120 + i * 160} 1900 L ${220 + i * 160} 1900 Z`} fill={mix('#E8F0FF', Wm.gold, gold)} opacity={(0.05 + 0.03 * Math.sin(t * 0.7 + i)) * (1 + gold)} />
      ))}
      <Layer depth={0.5}>
        <Column x={-520} base={1500} h={760} c={mix('#8C88A0', '#C8A888', gold)} />
        <Column x={-160} base={1460} h={520} c={mix('#7C788E', '#B89878', gold)} broken />
        <Column x={1240} base={1460} h={560} c={mix('#7C788E', '#B89878', gold)} broken />
        <Column x={1600} base={1500} h={780} c={mix('#8C88A0', '#C8A888', gold)} />
        <Vine t={t} grow={grow} d="M -520 1500 Q -580 1200 -500 1000 Q -440 860 -520 740" leaves={Array.from({length: 10}).map((_, i) => [-520 + Math.sin(i * 1.3) * 50, 1480 - i * 74] as [number, number])} />
        <Vine t={t} grow={grow} d="M 1600 1500 Q 1660 1200 1580 1000 Q 1520 840 1600 720" leaves={Array.from({length: 10}).map((_, i) => [1600 + Math.sin(i * 1.3) * 50, 1480 - i * 76] as [number, number])} />
      </Layer>
      {/* stone stairs up to the angel */}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={STATUE.x - 420 + i * 40} y={1660 - i * 66} width={840 - i * 80} height={70} fill={mix('#6E6A84', '#B89878', gold)} stroke={INK} strokeWidth={6} />
      ))}
      {statue > 0 && (
        <g opacity={statue}>
          <Statue t={t} grow={grow} gold={gold} />
        </g>
      )}
      {/* fountain (left) */}
      <g transform="translate(-260 1640)">
        <ellipse cx={0} cy={60} rx={300} ry={60} fill={mix('#2A4A6A', '#C88A5A', gold)} stroke={INK} strokeWidth={8} />
        <ellipse cx={0} cy={50} rx={260} ry={42} fill={mix('#4A8ABA', '#FFC98A', gold)} />
        {[0, 1, 2].map((k) => <ellipse key={k} cx={0} cy={50} rx={60 + ((t * 60 + k * 70) % 220)} ry={(60 + ((t * 60 + k * 70) % 220)) * 0.16} fill="none" stroke="#E8F4FF" strokeWidth={3} opacity={1 - ((t * 60 + k * 70) % 220) / 220} />)}
        <rect x={-30} y={-200} width={60} height={250} fill={mix('#8C88A0', '#C8A888', gold)} stroke={INK} strokeWidth={6} />
        <ellipse cx={0} cy={-200} rx={110} ry={26} fill={mix('#8C88A0', '#C8A888', gold)} stroke={INK} strokeWidth={6} />
        {[-1, 1].map((s) => (
          <path key={s} d={`M 0 -230 Q ${s * 90} ${-330 + Math.sin(t * 6) * 4} ${s * 150} 40`} stroke="#CFEFFF" strokeWidth={8} fill="none" opacity={0.7} strokeDasharray="30 14" strokeDashoffset={-t * 120} />
        ))}
      </g>
      {/* path + water reflections */}
      <rect x={-1400} y={GARDEN_Y - 80} width={4000} height={900} fill={mix('#232038', '#8A6A5A', gold)} />
      {Array.from({length: 26}).map((_, i) => (
        <rect key={i} x={-1300 + (i % 13) * 300 + (Math.floor(i / 13) % 2) * 150} y={GARDEN_Y - 60 + Math.floor(i / 13) * 120} width={280} height={100} rx={10} fill={mix('#3A3654', '#A88A78', gold)} stroke={INK} strokeWidth={4} opacity={0.9} />
      ))}
      <ellipse cx={STATUE.x} cy={GARDEN_Y + 80} rx={380} ry={50} fill={mix(G.halo, Wm.gold, gold)} opacity={0.16 + 0.05 * Math.sin(t * 2)} filter="url(#blur14)" />
      <ellipse cx={-40} cy={GARDEN_Y + 140} rx={220} ry={30} fill="#9FD8FF" opacity={0.18} />
      {/* bushes with flowers */}
      <Bush x={-720} y={1720} s={1.2} c={mix(G.emerald, '#7A8A3A', gold)} fl="#F4F0FF" t={t} i={0} />
      <Bush x={110} y={1730} s={0.9} c={mix('#0A6A4A', '#8A8A3A', gold)} fl="#F4A0B0" t={t} i={1} />
      <Bush x={980} y={1730} s={0.95} c={mix('#0A6A4A', '#8A8A3A', gold)} fl="#FFFFFF" t={t} i={2} />
      <Bush x={1800} y={1720} s={1.2} c={mix(G.emerald, '#7A8A3A', gold)} fl="#E85A7A" t={t} i={3} />
      {/* floating halos */}
      {[[-380, 820], [1380, 700], [180, 420], [1700, 1100]].map(([hx, hy], i) => (
        <g key={i} transform={`translate(${hx} ${hy + Math.sin(t * 0.9 + i) * 24})`} opacity={0.7}>
          <ellipse rx={46} ry={12} fill="none" stroke="#FFF6DA" strokeWidth={6} />
          <ellipse rx={46} ry={12} fill="none" stroke={G.halo} strokeWidth={16} opacity={0.4} filter="url(#blur4)" />
        </g>
      ))}
      {/* fog layers */}
      {[0, 1, 2].map((i) => <ellipse key={i} cx={-400 + ((t * (20 + i * 8) + i * 700) % 2600)} cy={1660 + i * 70} rx={700} ry={110} fill="url(#ag-fog)" />)}
      {/* suspended petals + golden particles */}
      {Array.from({length: 30}).map((_, i) => {
        const x = -700 + r() * 2600 + Math.sin(t * 0.5 + i) * 30;
        const y = 300 + r() * 1400 + Math.sin(t * 0.7 + i * 2) * 26;
        const petal = i % 3 === 0;
        return petal ? (
          <ellipse key={i} cx={x} cy={y} rx={11} ry={6} fill={i % 2 ? '#F4A0B0' : '#FFFFFF'} transform={`rotate(${t * 20 + i * 30} ${x} ${y})`} opacity={0.85} />
        ) : (
          <circle key={i} cx={x} cy={y} r={3 + (i % 3)} fill={G.halo} opacity={0.4 + 0.4 * Math.sin(t * 2 + i)} />
        );
      })}
    </g>
  );
};
