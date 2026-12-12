import React from 'react';
import {Layer, rng} from '../../por-esos-ojos/core/camera';
import {INK} from '../../colapso/components/Stickman';
import {mix} from '../../colapso/components/ParkBackground';
import {Glow} from '../../aquelnap/env/World';
import {Skyline, Stars} from '../../lacancion/env/Places';
import {MONT} from '../../aquelnap/fonts';
import {COVER, NIGHT, WARM} from '../data/timeline';

const N = NIGHT;

/* ================================================================== the distance: two cities, mountains, a road, a dotted line */
export const DistanceMap: React.FC<{t: number; line: number; label?: number; dawn?: number}> = ({t, line, label = 0, dawn = 0}) => {
  const top = mix('#0B1236', '#2A2A6A', dawn);
  const mid = mix('#2A2060', COVER.purple, dawn);
  const low = mix(COVER.purple, COVER.pink, dawn);
  const A = {x: 120, y: 1290};
  const B = {x: 960, y: 1230};
  const arc = `M ${A.x} ${A.y} Q 540 ${780} ${B.x} ${B.y}`;
  const len = 1250;
  return (
    <g>
      <defs>
        <linearGradient id="dm-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="0.62" stopColor={mid} />
          <stop offset="1" stopColor={low} />
        </linearGradient>
      </defs>
      <rect x={-1300} y={-900} width={3700} height={3600} fill="url(#dm-sky)" />
      <Layer depth={0.05}>
        <Stars t={t} n={120} k={0.9} />
        <Glow x={540} y={360} r={260} c="#EDE6FF" o={0.4} />
        <circle cx={540} cy={360} r={105} fill={N.moon} />
        <circle cx={510} cy={335} r={18} fill="#DCD4F4" />
        <circle cx={575} cy={392} r={13} fill="#DCD4F4" />
        {[[-200, 560, 320], [700, 640, 260], [1250, 520, 300]].map(([x, y, w], i) => (
          <ellipse key={i} cx={x + ((t * 9 + i * 80) % 200)} cy={y} rx={w} ry={38} fill={COVER.cloud} opacity={0.22} />
        ))}
      </Layer>
      {/* mountain ranges between the two cities */}
      <Layer depth={0.12}>
        <path d="M -1300 1260 L -700 980 L -350 1120 L 0 900 L 300 1080 L 560 860 L 820 1060 L 1100 900 L 1500 1120 L 2400 1000 L 2400 1500 L -1300 1500 Z" fill="#3A2C6E" stroke={INK} strokeWidth={5} />
        <path d="M 0 900 L 40 950 L -40 960 Z M 560 860 L 610 920 L 510 925 Z M 1100 900 L 1150 955 L 1050 960 Z" fill={N.moon} opacity={0.8} />
      </Layer>
      <Layer depth={0.2}>
        <path d="M -1300 1360 Q -400 1150 200 1280 Q 700 1390 1200 1240 Q 1800 1120 2400 1300 L 2400 1700 L -1300 1700 Z" fill="#251C52" stroke={INK} strokeWidth={5} />
        {/* the road, with tiny cars */}
        <path d="M -200 1500 Q 200 1360 540 1400 Q 860 1440 1300 1330" stroke="#14102E" strokeWidth={34} fill="none" />
        <path d="M -200 1500 Q 200 1360 540 1400 Q 860 1440 1300 1330" stroke="#FFE6A8" strokeWidth={4} fill="none" strokeDasharray="24 22" strokeDashoffset={-t * 60} opacity={0.6} />
        {[0, 1, 2].map((i) => {
          const k = ((t * 0.08 + i / 3) % 1);
          const x = -200 + k * 1500;
          const y = 1500 - Math.sin(k * Math.PI) * 120 - k * 80;
          return <circle key={i} cx={x} cy={y} r={7} fill={i % 2 ? '#FF6A6A' : '#FFF2C2'} />;
        })}
      </Layer>
      {/* city A (his): modern towers — city B (hers): low houses and warm lights */}
      <Layer depth={0.28}>
        <Skyline t={t} base={1330} seed={201} n={7} w={44} x0={A.x - 150} hMin={120} hMax={300} fill="#18124A" win={N.cyan} winK={0.8} />
        <g>
          {Array.from({length: 7}).map((_, i) => {
            const x = B.x - 150 + i * 46;
            const h = 50 + ((i * 37) % 50);
            return (
              <g key={i}>
                <rect x={x} y={1270 - h} width={42} height={h} fill="#2A1A4A" stroke={INK} strokeWidth={3} />
                <path d={`M ${x - 4} ${1270 - h} L ${x + 21} ${1250 - h} L ${x + 46} ${1270 - h} Z`} fill="#4A2A5A" stroke={INK} strokeWidth={3} />
                <rect x={x + 14} y={1270 - h + 14} width={14} height={14} fill={N.city} opacity={0.6 + 0.4 * Math.sin(t * 2 + i)} />
              </g>
            );
          })}
        </g>
      </Layer>
      {/* glowing points + dotted line growing between them */}
      {[A, B].map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={60 + 10 * Math.sin(t * 3 + i)} fill={i ? WARM.pink : N.cyan} opacity={0.25} filter="url(#blur14)" />
          <circle cx={p.x} cy={p.y} r={16} fill="#fff" stroke={i ? WARM.pink : N.cyan} strokeWidth={6} />
        </g>
      ))}
      <mask id="dm-reveal">
        <path d={arc} stroke="#ffffff" strokeWidth={30} fill="none" pathLength={len} strokeDasharray={`${len * line} ${len * 2}`} />
      </mask>
      <path d={arc} stroke="#ffffff" strokeWidth={7} fill="none" strokeDasharray="2 22" strokeLinecap="round" mask="url(#dm-reveal)" />
      <path d={arc} stroke={N.cyan} strokeWidth={18} fill="none" opacity={0.25} filter="url(#blur8)" mask="url(#dm-reveal)" />
      <g opacity={label} transform={`translate(540 ${910 - (1 - label) * 30})`}>
        <rect x={-190} y={-76} width={380} height={104} rx={52} fill="rgba(12,10,40,0.75)" stroke={N.cyan} strokeWidth={4} />
        <text x={0} y={0} textAnchor="middle" fontFamily={MONT} fontWeight={900} fontSize={72} fill="#fff" letterSpacing={4} style={{filter: `drop-shadow(0 0 12px ${N.cyan})`}}>
          1004 KM
        </text>
      </g>
    </g>
  );
};

/* ================================================================== rain (screen space) */
export const Rain: React.FC<{t: number; k?: number; n?: number}> = ({t, k = 1, n = 90}) => {
  if (k <= 0.01) return null;
  const R = rng(9);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: n}).map((_, i) => {
        const x0 = R() * 1300 - 100;
        const sp = 1600 + R() * 900;
        const y = ((R() * 2200 + t * sp) % 2200) - 200;
        const l = 40 + R() * 50;
        return <path key={i} d={`M ${x0 - y * 0.12} ${y} l ${-l * 0.12} ${l}`} stroke="#CFE4FF" strokeWidth={2 + (i % 3)} opacity={0.35 * k} strokeLinecap="round" />;
      })}
      {Array.from({length: 16}).map((_, i) => {
        const q = (t * 2.2 + i * 0.37) % 1;
        const x = (i * 211) % 1080;
        const y = 1640 + ((i * 97) % 260);
        return <ellipse key={`s${i}`} cx={x} cy={y} rx={6 + q * 26} ry={2 + q * 6} fill="none" stroke="#CFE4FF" strokeWidth={2} opacity={(1 - q) * 0.5 * k} />;
      })}
    </svg>
  );
};

/** An open umbrella over someone standing at (x, y) with scale s. */
export const Umbrella: React.FC<{x: number; y: number; s?: number; c: string; t: number; i?: number}> = ({x, y, s = 1, c, t, i = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 1.8 + i) * 3} 0 -500)`}>
    <path d="M 60 -300 L 60 -760" stroke="#1A1428" strokeWidth={8} />
    <path d="M -200 -720 Q -190 -900 60 -910 Q 310 -900 320 -720 Q 280 -750 240 -720 Q 200 -750 160 -720 Q 120 -750 60 -722 Q 0 -750 -40 -720 Q -80 -750 -120 -720 Q -160 -750 -200 -720 Z" fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M 60 -910 L 60 -930" stroke={INK} strokeWidth={8} />
    <path d="M -60 -860 Q 0 -890 60 -896" stroke="#fff" strokeWidth={8} opacity={0.25} fill="none" strokeLinecap="round" />
  </g>
);

/* ================================================================== bus stop (everyday memories) */
export const BusStop: React.FC<{x: number; feetY: number; t: number}> = ({x, feetY, t}) => (
  <g transform={`translate(${x} ${feetY})`}>
    <rect x={-380} y={-760} width={760} height={40} rx={10} fill="#2A3A5A" stroke={INK} strokeWidth={6} />
    <rect x={-360} y={-720} width={720} height={560} fill="#BFE6FF" opacity={0.25} stroke={INK} strokeWidth={5} />
    <path d="M -360 -720 L -360 0 M 360 -720 L 360 0" stroke="#2A3A5A" strokeWidth={14} />
    <rect x={-320} y={-680} width={200} height={300} rx={10} fill={WARM.gold} opacity={0.85} stroke={INK} strokeWidth={5} />
    <text x={-220} y={-520} textAnchor="middle" fontFamily={MONT} fontWeight={900} fontSize={54} fill="#1A1428">BUS</text>
    <rect x={-300} y={-210} width={600} height={30} rx={8} fill="#5A4A3A" stroke={INK} strokeWidth={5} />
    <path d="M -260 -180 L -260 0 M 260 -180 L 260 0" stroke="#3A2E2A" strokeWidth={10} />
    <g transform={`translate(420 0)`}>
      <path d="M 0 0 L 0 -760" stroke="#2A3A5A" strokeWidth={12} />
      <circle cx={0} cy={-800} r={50} fill={WARM.sky} stroke={INK} strokeWidth={6} />
      <text x={0} y={-782} textAnchor="middle" fontFamily={MONT} fontWeight={900} fontSize={50} fill="#fff">B</text>
    </g>
    <circle cx={0} cy={-740} r={8} fill="#fff" opacity={0.4 + 0.3 * Math.sin(t * 3)} />
  </g>
);

/* ================================================================== travel terminal */
export const TERM = {feetY: 1800};
const BOARD = [
  ['NORTE', '22:40', 'A TIEMPO'],
  ['SUR', '22:55', 'EMBARCANDO'],
  ['COSTA', '23:10', 'A TIEMPO'],
  ['SIERRA', '23:30', 'A TIEMPO'],
];
export const Terminal: React.FC<{t: number; dim?: number}> = ({t, dim = 0}) => (
  <g>
    <rect x={-1300} y={-900} width={3700} height={3600} fill="#2A2E5A" />
    {/* big windows: dusk outside, buses pulling out */}
    <Layer depth={0.2}>
      <rect x={-1200} y={180} width={3400} height={880} fill="url(#term-sky)" />
      <defs>
        <linearGradient id="term-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A3A8A" />
          <stop offset="0.6" stopColor={COVER.purple} />
          <stop offset="1" stopColor={WARM.sunset} />
        </linearGradient>
      </defs>
      <Skyline t={t} base={1000} seed={301} n={36} w={100} x0={-1200} hMin={80} hMax={260} fill="#2A2050" win={WARM.gold} winK={0.5} />
      {[0, 1].map((i) => {
        const x = ((t * (90 + i * 50) + i * 900) % 3200) - 1200;
        return (
          <g key={i} transform={`translate(${x} ${1050})`}>
            <rect x={-260} y={-170} width={520} height={150} rx={26} fill={i ? '#E9EEF5' : WARM.sunset} stroke={INK} strokeWidth={6} />
            {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={-230 + k * 96} y={-145} width={76} height={60} rx={8} fill="#2A3A5A" />)}
            <circle cx={-150} cy={-20} r={30} fill="#1A1428" />
            <circle cx={150} cy={-20} r={30} fill="#1A1428" />
          </g>
        );
      })}
      {Array.from({length: 9}).map((_, i) => <rect key={i} x={-1200 + i * 400} y={180} width={22} height={880} fill="#1E2248" />)}
      <rect x={-1200} y={180} width={3400} height={880} fill="#BFD3FF" opacity={0.08} />
    </Layer>
    {/* departures board */}
    <Layer depth={0.35}>
      <g transform="translate(540 300)">
        <rect x={-380} y={-60} width={760} height={330} rx={16} fill="#0B0A1E" stroke={INK} strokeWidth={8} />
        <text x={-340} y={-8} fontFamily={MONT} fontWeight={900} fontSize={34} fill={WARM.gold} letterSpacing={6}>SALIDAS</text>
        {BOARD.map(([d, h, s], i) => (
          <g key={i} transform={`translate(0 ${40 + i * 56})`}>
            <text x={-340} y={0} fontFamily={MONT} fontWeight={800} fontSize={30} fill="#fff">{d}</text>
            <text x={20} y={0} fontFamily={MONT} fontWeight={800} fontSize={30} fill="#fff">{h}</text>
            <text x={170} y={0} fontFamily={MONT} fontWeight={800} fontSize={26} fill={i === 1 ? (Math.sin(t * 5) > 0 ? '#7CF29A' : '#2E6A40') : '#9AA4D0'}>{s}</text>
          </g>
        ))}
      </g>
    </Layer>
    {/* pillars, seats, suitcases */}
    {[-420, 1500].map((x) => <rect key={x} x={x - 50} y={0} width={100} height={1800} fill="#3A3E70" stroke={INK} strokeWidth={6} />)}
    <g transform="translate(1260 1500)">
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${i * 130} 0)`}>
          <rect x={-55} y={-120} width={110} height={110} rx={20} fill="#5A6AB0" stroke={INK} strokeWidth={5} />
          <rect x={-55} y={-20} width={110} height={30} rx={8} fill="#4A5A9A" stroke={INK} strokeWidth={5} />
        </g>
      ))}
    </g>
    <rect x={-1300} y={1420} width={3700} height={1600} fill="#3C4278" />
    {Array.from({length: 14}).map((_, i) => <path key={i} d={`M ${-1300 + i * 280} 1420 L ${-1500 + i * 330} 3000`} stroke="#2E3366" strokeWidth={4} />)}
    {/* floor reflections of the windows */}
    {Array.from({length: 8}).map((_, i) => <rect key={i} x={-1100 + i * 420} y={1440} width={300} height={260} fill={WARM.sunset} opacity={0.07} filter="url(#blur8)" />)}
    <rect x={-1300} y={-900} width={3700} height={3600} fill="#0A0A20" opacity={dim * 0.35} />
  </g>
);

/** A rolling suitcase whose handle is held at (x, y) (world). */
export const Suitcase: React.FC<{x: number; y: number; c?: string; tilt?: number}> = ({x, y, c = '#C9B6FF', tilt = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <path d="M 0 0 L 0 120" stroke="#2A2A3A" strokeWidth={8} />
    <rect x={-80} y={120} width={160} height={230} rx={22} fill={c} stroke={INK} strokeWidth={6} />
    <path d="M -40 140 L -40 330 M 40 140 L 40 330" stroke="#000" strokeWidth={5} opacity={0.18} />
    <circle cx={-50} cy={358} r={14} fill="#1A1428" />
    <circle cx={50} cy={358} r={14} fill="#1A1428" />
  </g>
);
