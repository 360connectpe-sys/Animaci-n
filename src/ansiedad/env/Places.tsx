import React from 'react';
import {Layer} from '../../por-esos-ojos/core/camera';
import {INK} from '../../colapso/components/Stickman';
import {Glow} from '../../aquelnap/env/World';
import {Skyline, Stars} from '../../lacancion/env/Places';
import {MONT} from '../../aquelnap/fonts';
import {ALONE, MEM, SHOW} from '../data/timeline';

/* ================================================================== night train station: warm memories on the left, a cold empty way on the right */
export const PLAT = {feetY: 1760};
export const TrainStation: React.FC<{t: number; train: number}> = ({t, train}) => (
  <g>
    <defs>
      <linearGradient id="ts-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0A1030" />
        <stop offset="1" stopColor={ALONE.petrol} />
      </linearGradient>
      <linearGradient id="ts-warm" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={MEM.gold} stopOpacity={0.45} />
        <stop offset="0.5" stopColor={MEM.gold} stopOpacity={0} />
      </linearGradient>
    </defs>
    <rect x={-1300} y={-900} width={3700} height={3600} fill="url(#ts-sky)" />
    <Layer depth={0.08}>
      <Stars t={t} n={60} k={0.6} />
      <Skyline t={t} base={1150} seed={401} n={30} w={110} x0={-1300} hMin={160} hMax={480} fill="#14213F" win={ALONE.warm} winK={0.45} />
    </Layer>
    {/* canopy + columns */}
    <path d="M -1300 300 L 2400 300 L 2400 360 L -1300 360 Z" fill="#1A2438" stroke={INK} strokeWidth={8} />
    {Array.from({length: 9}).map((_, i) => {
      const x = -900 + i * 420;
      const warm = x < 540;
      return (
        <g key={i}>
          <rect x={x - 26} y={360} width={52} height={1400} fill="#202C44" stroke={INK} strokeWidth={6} />
          <path d={`M ${x} 360 L ${x} 520`} stroke="#0E1424" strokeWidth={6} />
          <rect x={x - 70} y={520} width={140} height={22} rx={8} fill={warm ? MEM.gold : '#BFE6FF'} />
          <path d={`M ${x - 70} 542 L ${x + 70} 542 L ${x + 210} 1760 L ${x - 210} 1760 Z`} fill={warm ? MEM.gold : '#9AD9EF'} opacity={0.07} />
          <Glow x={x} y={560} r={150} c={warm ? MEM.gold : '#9AD9EF'} o={0.35} />
        </g>
      );
    })}
    {/* departures sign */}
    <g transform="translate(840 440)">
      <rect x={-200} y={-50} width={400} height={90} rx={10} fill="#0B0A1E" stroke={INK} strokeWidth={6} />
      <text x={0} y={12} textAnchor="middle" fontFamily={MONT} fontWeight={900} fontSize={34} fill="#9AD9EF" letterSpacing={4}>ANDÉN 2 · 00:40</text>
    </g>
    {/* tracks */}
    <rect x={-1300} y={1180} width={3700} height={120} fill="#0E1424" />
    {[1215, 1265].map((y) => <rect key={y} x={-1300} y={y} width={3700} height={8} fill="#5A6A8A" />)}
    {Array.from({length: 40}).map((_, i) => <rect key={i} x={-1300 + i * 95} y={1205} width={40} height={80} fill="#1A2030" />)}
    {/* passing train */}
    {train > 0 && train < 1 && (
      <g transform={`translate(${2400 - train * 4600} 0)`}>
        <rect x={0} y={760} width={2600} height={460} rx={40} fill="#C9D3E6" stroke={INK} strokeWidth={8} />
        <rect x={0} y={1110} width={2600} height={40} fill={SHOW.electric} />
        {Array.from({length: 14}).map((_, i) => <rect key={i} x={60 + i * 180} y={820} width={140} height={150} rx={14} fill="#FFF0C8" opacity={0.85} stroke={INK} strokeWidth={5} />)}
        <path d="M -400 990 L 0 990" stroke="#fff" strokeWidth={30} opacity={0.15} filter="url(#blur8)" />
      </g>
    )}
    {/* platform */}
    <rect x={-1300} y={1300} width={3700} height={1600} fill="#2A344C" />
    <rect x={-1300} y={1300} width={3700} height={26} fill="#E8D36A" />
    {Array.from({length: 18}).map((_, i) => <path key={i} d={`M ${-1300 + i * 220} 1326 L ${-1600 + i * 280} 2900`} stroke="#222A3E" strokeWidth={4} />)}
    <rect x={-1300} y={1300} width={1900} height={1600} fill="url(#ts-warm)" />
    {/* wet reflections */}
    {Array.from({length: 9}).map((_, i) => {
      const x = -900 + i * 420;
      return <rect key={i} x={x - 30} y={1340} width={60} height={300} fill={x < 540 ? MEM.gold : '#9AD9EF'} opacity={0.1} filter="url(#blur8)" />;
    })}
  </g>
);

/* ================================================================== the shop window seen from inside: glass, display, reflections */
export const GlassFrame: React.FC<{t: number}> = ({t}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
    <rect x={0} y={0} width={1080} height={70} fill="#0C0A1E" />
    <rect x={0} y={1720} width={1080} height={200} fill="#0C0A1E" />
    <rect x={0} y={0} width={46} height={1920} fill="#0C0A1E" />
    <rect x={1034} y={0} width={46} height={1920} fill="#0C0A1E" />
    {/* glass streaks */}
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${120 + i * 300 + Math.sin(t * 0.3 + i) * 20} 70 L ${-120 + i * 300} 1720`} stroke="#ffffff" strokeWidth={40 + i * 20} opacity={0.05} />
    ))}
    {/* display shelf silhouettes in the foreground */}
    <rect x={46} y={1560} width={988} height={30} fill="#1A1430" />
    {[180, 420, 760, 930].map((x, i) => (
      <g key={i}>
        <rect x={x - 40} y={1430 - (i % 2) * 60} width={80} height={130 + (i % 2) * 60} rx={12} fill="#120E26" />
        <circle cx={x} cy={1420 - (i % 2) * 60} r={20} fill={i % 2 ? SHOW.magenta : SHOW.cyan} opacity={0.35} />
      </g>
    ))}
    <text x={540} y={46} textAnchor="middle" fontFamily={MONT} fontWeight={900} fontSize={30} fill={SHOW.magenta} letterSpacing={10} opacity={0.8}>
      ABIERTO 24 H
    </text>
  </svg>
);
