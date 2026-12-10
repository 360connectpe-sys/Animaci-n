import React from 'react';
import {Layer, rng} from '../../por-esos-ojos/core/camera';
import {INK} from '../../colapso/components/Stickman';
import {mix} from '../../colapso/components/ParkBackground';
import {LampPost, Skyline, Stars, StringLights, Tree} from '../../lacancion/env/Places';
import {COSMOS, MEMORY, PRESENT} from '../data/timeline';

const P = PRESENT;
const M = MEMORY;
const K = COSMOS;

/* ================================================================== shared */
export const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 0.35}) => <circle cx={x} cy={y} r={r} fill={c} opacity={o} filter="url(#blur24)" />;

const NeonSign: React.FC<{x: number; y: number; text: string; c: string; t: number; i: number; size?: number}> = ({x, y, text, c, t, i, size = 54}) => {
  const flick = i === 2 && Math.sin(t * 17) > 0.93 ? 0.35 : 1;
  return (
    <g opacity={flick}>
      <rect x={x - text.length * size * 0.36 - 16} y={y - size - 6} width={text.length * size * 0.72 + 32} height={size + 26} rx={12} fill="#0B0A1E" stroke={c} strokeWidth={4} />
      <text x={x} y={y} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={900} fontSize={size} fill={c} style={{filter: `drop-shadow(0 0 10px ${c})`}}>
        {text}
      </text>
      <circle cx={x} cy={y - size / 2} r={size * 2} fill={c} opacity={0.12} filter="url(#blur24)" />
    </g>
  );
};

/** Cars crossing the road: body, cabin glow, headlights and tail-light streaks. */
const Traffic: React.FC<{t: number; y: number; n?: number}> = ({t, y, n = 5}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const dir = i % 2 ? 1 : -1;
      const sp = 260 + (i * 47) % 140;
      const span = 3200;
      const x = (((t * sp * dir + i * 700) % span) + span) % span - 1100;
      const col = ['#FF4FA3', '#21D4FD', '#FFD166', '#703CFF', '#F7F5FB'][i % 5];
      const yy = y + (i % 2) * 60;
      return (
        <g key={i} transform={`translate(${x} ${yy}) scale(${dir} 1)`}>
          <path d="M -170 0 L 170 0" stroke={dir > 0 ? '#FF5A6A' : '#FFF2C2'} strokeWidth={10} opacity={0.35} filter="url(#blur8)" transform="translate(-160 -20)" />
          <path d="M -130 0 L -130 -54 Q -120 -70 -90 -72 L -60 -74 Q -36 -118 10 -120 L 60 -120 Q 96 -116 116 -76 L 132 -70 Q 146 -64 146 -44 L 146 0 Z" fill={col} stroke={INK} strokeWidth={6} />
          <path d="M -52 -76 Q -30 -108 4 -110 L 40 -110 L 40 -76 Z" fill="#BFD3FF" opacity={0.6} stroke={INK} strokeWidth={4} />
          <rect x={136} y={-56} width={14} height={14} rx={4} fill="#FFF6C8" />
          <path d="M 150 -50 L 420 -80 L 420 -20 Z" fill="#FFF6C8" opacity={0.12} />
          <rect x={-136} y={-54} width={10} height={14} rx={3} fill="#FF4060" />
          {[-80, 90].map((wx) => <circle key={wx} cx={wx} cy={0} r={26} fill="#0E0C18" stroke={INK} strokeWidth={5} />)}
        </g>
      );
    })}
  </g>
);

/* ================================================================== 1. neon avenue */
export const AVENUE_Y = 1760;
export const NeonAvenue: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="nv-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0A0F33" />
        <stop offset="0.45" stopColor={P.midnight} />
        <stop offset="0.75" stopColor={P.violet} />
        <stop offset="1" stopColor={P.magenta} />
      </linearGradient>
      <linearGradient id="nv-road" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1A1440" />
        <stop offset="1" stopColor="#0C0A22" />
      </linearGradient>
    </defs>
    <rect x={-1200} y={-800} width={3500} height={2400} fill="url(#nv-sky)" />
    <Layer depth={0.12}>
      <Stars t={t} n={70} k={0.6} />
      <Skyline t={t} base={1150} seed={61} n={40} w={86} x0={-1200} hMin={260} hMax={720} fill="#1C1A5A" win={P.turquoise} winK={0.55} />
    </Layer>
    <Layer depth={0.35}>
      <Skyline t={t} base={1180} seed={62} n={30} w={120} x0={-1200} hMin={160} hMax={460} fill="#16124A" win={P.neonPink} winK={0.6} />
      <NeonSign x={-300} y={820} text="24H" c={P.turquoise} t={t} i={0} />
      <NeonSign x={1380} y={760} text="CAFÉ" c={P.neonPink} t={t} i={1} />
      <NeonSign x={560} y={640} text="♥" c={P.magenta} t={t} i={2} size={80} />
    </Layer>
    {/* storefronts */}
    <Layer depth={0.6}>
      {Array.from({length: 8}).map((_, i) => {
        const x = -1100 + i * 420;
        const c = [P.neonPink, P.turquoise, M.gold, P.violet][i % 4];
        return (
          <g key={i}>
            <rect x={x} y={780} width={410} height={520} fill="#1A1548" stroke={INK} strokeWidth={6} />
            <rect x={x + 30} y={1000} width={350} height={290} fill={c} opacity={0.22} stroke={INK} strokeWidth={5} />
            <path d={`M ${x + 10} 1000 L ${x + 400} 1000 L ${x + 380} 940 L ${x + 30} 940 Z`} fill={c} opacity={0.85} stroke={INK} strokeWidth={5} />
            {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M ${x + 30 + k * 80} 940 L ${x + 50 + k * 80} 1000`} stroke="#ffffff" strokeWidth={10} opacity={0.25} />)}
            {[0, 1, 2].map((k) => <rect key={k} x={x + 40 + k * 120} y={820} width={90} height={80} fill={k === i % 3 ? M.gold : '#2A2470'} opacity={0.8} stroke={INK} strokeWidth={4} />)}
            <circle cx={x + 205} cy={1150} r={180} fill={c} opacity={0.1} filter="url(#blur24)" />
          </g>
        );
      })}
      {/* traffic light */}
      <g transform="translate(980 1300)">
        <rect x={-8} y={-460} width={16} height={460} fill="#0E0C1E" stroke={INK} strokeWidth={4} />
        <rect x={-30} y={-560} width={60} height={150} rx={14} fill="#15122E" stroke={INK} strokeWidth={5} />
        {['#FF4060', '#FFD166', '#21FDA0'].map((c, k) => <circle key={k} cx={0} cy={-530 + k * 46} r={16} fill={c} opacity={Math.floor(t / 2.5) % 3 === k ? 1 : 0.2} />)}
      </g>
    </Layer>
    {/* road + traffic */}
    <rect x={-1200} y={1300} width={3500} height={250} fill="url(#nv-road)" />
    <Traffic t={t} y={1440} />
    {/* wet sidewalk with coloured reflections */}
    <rect x={-1200} y={1550} width={3500} height={900} fill="#15113A" />
    <rect x={-1200} y={1550} width={3500} height={16} fill="#2C2670" />
    {Array.from({length: 18}).map((_, i) => {
      const x = -1100 + i * 190;
      const c = [P.neonPink, P.turquoise, M.gold, P.violet, P.magenta][i % 5];
      return <rect key={i} x={x} y={1580} width={22} height={260 + (i % 3) * 80} fill={c} opacity={0.12 + 0.06 * Math.sin(t * 2 + i)} filter="url(#blur8)" />;
    })}
    {Array.from({length: 10}).map((_, i) => <ellipse key={i} cx={-900 + i * 340} cy={1700 + (i % 3) * 70} rx={120} ry={18} fill="#8FB4FF" opacity={0.08} />)}
  </g>
);

/* ================================================================== 2. cosmic background (song card, starfield) */
export const Cosmos: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
  const r = rng(91);
  return (
    <g opacity={k}>
      <defs>
        <radialGradient id="cs-neb1" cx="0.3" cy="0.35" r="0.6">
          <stop offset="0" stopColor={K.fuchsia} stopOpacity={0.55} />
          <stop offset="1" stopColor={K.fuchsia} stopOpacity={0} />
        </radialGradient>
        <radialGradient id="cs-neb2" cx="0.7" cy="0.65" r="0.6">
          <stop offset="0" stopColor={K.cyan} stopOpacity={0.4} />
          <stop offset="1" stopColor={K.cyan} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="cs-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A0630" />
          <stop offset="0.5" stopColor={K.purple} />
          <stop offset="1" stopColor={K.blue} />
        </linearGradient>
      </defs>
      <rect x={-1200} y={-900} width={3500} height={3800} fill="url(#cs-bg)" />
      <ellipse cx={300 + Math.sin(t * 0.2) * 40} cy={600} rx={900} ry={700} fill="url(#cs-neb1)" />
      <ellipse cx={800 + Math.cos(t * 0.15) * 40} cy={1300} rx={900} ry={800} fill="url(#cs-neb2)" />
      {Array.from({length: 220}).map((_, i) => {
        const x = -400 + r() * 1900;
        const y = -300 + r() * 2500;
        const sz = r() < 0.08 ? 3.5 : 1 + r() * 1.8;
        return <circle key={i} cx={x} cy={y} r={sz} fill={r() < 0.2 ? K.star : '#fff'} opacity={0.35 + 0.6 * Math.abs(Math.sin(t * (0.5 + r() * 1.5) + i))} />;
      })}
    </g>
  );
};

/* ================================================================== 3–4. rooftop: night → dawn */
export const ROOF_Y = 1760;
export const Rooftop: React.FC<{t: number; dawn: number}> = ({t, dawn}) => {
  const d = dawn;
  const sky0 = mix('#0B0F3A', M.lilac, d);
  const sky1 = mix(P.violet, M.coral, d);
  const sky2 = mix(P.magenta, M.peach, d);
  const city = mix('#1A1650', '#7A4A7A', d);
  const city2 = mix('#120E3E', '#5A3060', d);
  return (
    <g>
      <defs>
        <linearGradient id="rt2-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky0} />
          <stop offset="0.6" stopColor={sky1} />
          <stop offset="1" stopColor={sky2} />
        </linearGradient>
      </defs>
      <rect x={-1200} y={-800} width={3500} height={2600} fill="url(#rt2-sky)" />
      <Layer depth={0.08}>
        <g opacity={1 - d}>
          <Stars t={t} n={120} />
          <Glow x={780} y={420} r={260} c="#E8E2FF" o={0.35} />
          <circle cx={780} cy={420} r={110} fill="#F4F0FF" />
          <circle cx={750} cy={400} r={18} fill="#DAD2F2" />
          <circle cx={810} cy={460} r={12} fill="#DAD2F2" />
        </g>
        <g opacity={d}>
          <Glow x={540} y={1060} r={420} c={M.gold} o={0.6} />
          <circle cx={540} cy={1080} r={150} fill="#FFE9B8" />
        </g>
        {[[-200, 560, 300], [600, 700, 240], [1100, 520, 280]].map(([x, y, w], i) => (
          <ellipse key={i} cx={x + ((t * 8 + i * 60) % 120)} cy={y} rx={w} ry={40} fill={mix('#C8A2FF', '#FFD9C8', d)} opacity={0.3} />
        ))}
      </Layer>
      <Layer depth={0.22}>
        <Skyline t={t} base={1200} seed={71} n={40} w={86} x0={-1200} hMin={200} hMax={560} fill={city} win={mix(M.gold, '#FFF2D8', d)} winK={0.8 - 0.5 * d} />
      </Layer>
      <Layer depth={0.4}>
        <Skyline t={t} base={1250} seed={72} n={28} w={130} x0={-1200} hMin={100} hMax={320} fill={city2} win={mix(P.turquoise, M.peach, d)} winK={0.7 - 0.4 * d} />
      </Layer>
      {/* railing + plants + string lights */}
      <rect x={-1200} y={1250} width={3500} height={220} fill={mix('#9DB8FF', '#FFE2C8', d)} opacity={0.12} />
      <path d="M -1200 1250 L 2300 1250" stroke={mix('#3A2E7A', '#7A4A5A', d)} strokeWidth={14} />
      {Array.from({length: 20}).map((_, i) => <path key={i} d={`M ${-1200 + i * 180} 1250 L ${-1200 + i * 180} 1470`} stroke={mix('#2A2260', '#6A3A4A', d)} strokeWidth={10} />)}
      {[-300, 1380].map((x) => <rect key={x} x={x - 10} y={480} width={20} height={990} fill="#0D0A22" stroke={INK} strokeWidth={4} />)}
      <StringLights t={t} x0={-300} x1={540} y={500} sag={80} n={10} color={M.gold} k={1 - 0.6 * d} />
      <StringLights t={t} x0={540} x1={1380} y={500} sag={80} n={10} color={M.gold} k={1 - 0.6 * d} />
      <rect x={-1200} y={1470} width={3500} height={1000} fill={mix('#1C1648', '#6A4A5A', d)} />
      {Array.from({length: 14}).map((_, i) => <path key={i} d={`M -1200 ${1500 + i * i * 6} L 2300 ${1500 + i * i * 6}`} stroke={mix('#15103A', '#5A3A4A', d)} strokeWidth={5} />)}
      <ellipse cx={540} cy={1800} rx={800} ry={160} fill={mix(M.gold, M.sunset, d)} opacity={0.08} />
      {[-220, 1300].map((x, i) => (
        <g key={x} transform={`translate(${x} 1520)`}>
          <path d="M -10 -160 Q -80 -300 -60 -360 M 0 -160 Q 10 -320 30 -370 M 10 -160 Q 80 -280 110 -310" stroke={mix('#2E7A6A', '#6A8A4A', d)} strokeWidth={18} fill="none" strokeLinecap="round" transform={`rotate(${Math.sin(t + i) * 2.5})`} />
          <rect x={-90} y={-160} width={180} height={170} rx={14} fill={mix('#3A2E7A', '#9A5A5A', d)} stroke={INK} strokeWidth={6} />
        </g>
      ))}
    </g>
  );
};

/* ================================================================== 5. café */
export const CAFE = {feetY: 1840, seatH: 160};
export const Cafe: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-1200} y={-800} width={3500} height={2600} fill="#141038" />
    {/* big window onto the lively street */}
    <svg x={-260} y={260} width={1600} height={900} viewBox="-260 260 1600 900" overflow="hidden">
      <rect x={-260} y={260} width={1600} height={900} fill="#1B1650" />
      <Layer depth={0.3}>
        <Skyline t={t} base={1000} seed={81} n={24} w={90} x0={-400} hMin={200} hMax={560} fill="#2A2270" win={P.neonPink} winK={0.6} />
      </Layer>
      <rect x={-260} y={1000} width={1600} height={160} fill="#231C5A" />
      {/* passers-by (silhouettes) */}
      {Array.from({length: 7}).map((_, i) => {
        const dir = i % 2 ? 1 : -1;
        const x = ((((t * (70 + i * 9) * dir + i * 320) % 1900) + 1900) % 1900) - 400;
        const c = [P.turquoise, P.neonPink, P.violet, M.gold][i % 4];
        const bob = Math.abs(Math.sin(t * 6 + i)) * 6;
        return (
          <g key={i} transform={`translate(${x} ${1150 - bob})`} opacity={0.85}>
            <rect x={-34} y={-200} width={68} height={130} rx={30} fill={c} opacity={0.55} />
            <circle cx={0} cy={-240} r={44} fill="#3A2E80" />
            <path d="M -16 -70 L -20 0 M 16 -70 L 20 0" stroke="#2A2270" strokeWidth={10} strokeLinecap="round" />
          </g>
        );
      })}
      <Traffic t={t} y={1130} n={3} />
    </svg>
    {[-260, 270, 800, 1340].map((x) => <rect key={x} x={x - 12} y={260} width={24} height={900} fill="#0B0820" />)}
    <rect x={-260} y={260} width={1600} height={900} fill="none" stroke="#0B0820" strokeWidth={30} />
    {[[-100, 0.07], [500, 0.05], [1000, 0.06]].map(([x, o], i) => <path key={i} d={`M ${x} 260 L ${x + 140} 260 L ${x - 200} 1160 L ${x - 340} 1160 Z`} fill="#E8E2FF" opacity={o} />)}
    {/* neon sign inside */}
    <text x={540} y={210} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={900} fontSize={64} fill={P.neonPink} style={{filter: `drop-shadow(0 0 12px ${P.neonPink})`}}>coffee & you</text>
    {/* pendant lamps */}
    {[200, 880].map((x, i) => (
      <g key={x} transform={`translate(${x} 0) rotate(${Math.sin(t * 0.8 + i) * 1.5} 0 -200)`}>
        <path d="M 0 -200 L 0 380" stroke="#0B0820" strokeWidth={5} />
        <path d="M -70 450 Q 0 360 70 450 Z" fill={M.gold} stroke={INK} strokeWidth={5} />
        <Glow x={0} y={470} r={240} c={M.gold} o={0.35} />
      </g>
    ))}
    {/* counter, plant, floor */}
    <rect x={-1200} y={1160} width={3500} height={1300} fill="#1E1650" />
    {Array.from({length: 18}).map((_, i) => <path key={i} d={`M ${-1200 + i * 200} 1500 L ${-1400 + i * 240} 2400`} stroke="#18124A" strokeWidth={5} />)}
    <rect x={-1200} y={1160} width={3500} height={20} fill="#2E2470" />
    <ellipse cx={540} cy={1750} rx={760} ry={130} fill={P.violet} opacity={0.12} filter="url(#blur14)" />
  </g>
);
/** Chair (seat in world at x, feetY) and the round table in front. */
export const Chair: React.FC<{x: number; feetY: number; empty?: number}> = ({x, feetY}) => (
  <g transform={`translate(${x} ${feetY})`}>
    <rect x={-110} y={-430} width={220} height={260} rx={40} fill="#3A2E8A" stroke={INK} strokeWidth={7} />
    <rect x={-90} y={-410} width={180} height={220} rx={30} fill="#4A3EA8" />
    <rect x={-120} y={-CAFE.seatH - 26} width={240} height={36} rx={14} fill="#2E2470" stroke={INK} strokeWidth={7} />
    <path d="M -100 -140 L -100 0 M 100 -140 L 100 0" stroke={INK} strokeWidth={12} strokeLinecap="round" />
  </g>
);
export const CafeTable: React.FC<{t: number}> = ({t}) => (
  <g>
    <path d="M 540 1700 L 540 1900" stroke={INK} strokeWidth={22} />
    <ellipse cx={540} cy={1700} rx={330} ry={46} fill="#E8E2FF" stroke={INK} strokeWidth={8} />
    <ellipse cx={540} cy={1694} rx={300} ry={34} fill="#FFFFFF" opacity={0.6} />
    {[[400, 0], [690, 1]].map(([cx, i]) => (
      <g key={cx} transform={`translate(${cx} 1690)`}>
        <rect x={-34} y={-64} width={68} height={64} rx={10} fill={i ? '#FF7096' : '#F7F5FB'} stroke={INK} strokeWidth={6} />
        <path d="M 34 -50 Q 58 -40 34 -18" stroke={INK} strokeWidth={6} fill="none" />
        {[0, 1].map((k) => {
          const q = (t * 0.4 + k * 0.5 + i * 0.3) % 1;
          return <path key={k} d={`M ${-6 + k * 12} ${-72 - q * 80} q 12 -20 0 -40 q -12 -20 0 -40`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.35 * Math.sin(q * Math.PI)} strokeLinecap="round" />;
        })}
      </g>
    ))}
  </g>
);

/* ================================================================== 6. beach at sunset */
export const SAND_Y = 1780;
export const Beach: React.FC<{t: number; sun?: number}> = ({t, sun = 1}) => {
  const r = rng(5);
  return (
    <g>
      <defs>
        <linearGradient id="bc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5A3AA8" />
          <stop offset="0.35" stopColor={M.lilac} />
          <stop offset="0.62" stopColor={M.coral} />
          <stop offset="0.85" stopColor={M.sunset} />
          <stop offset="1" stopColor={M.gold} />
        </linearGradient>
        <linearGradient id="bc-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7A6AC8" />
          <stop offset="0.3" stopColor="#1FB5C8" />
          <stop offset="1" stopColor="#0E8AA8" />
        </linearGradient>
        <linearGradient id="bc-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4C79A" />
          <stop offset="1" stopColor="#E0A27A" />
        </linearGradient>
      </defs>
      <rect x={-1200} y={-800} width={3500} height={2000} fill="url(#bc-sky)" />
      <Layer depth={0.08}>
        <Glow x={540} y={1060} r={460} c={M.gold} o={0.7 * sun} />
        <circle cx={540} cy={1080} r={170} fill="#FFE9B8" opacity={sun} />
        {[[-100, 520, 320], [700, 640, 260], [1200, 460, 300], [260, 820, 220]].map(([x, y, w], i) => (
          <g key={i} transform={`translate(${((t * 10 + i * 90) % 160) - 80} 0)`}>
            <ellipse cx={x} cy={y} rx={w} ry={44} fill="#FFC1D0" opacity={0.7} />
            <ellipse cx={x + 60} cy={y - 26} rx={w * 0.6} ry={34} fill="#FFD9E2" opacity={0.7} />
          </g>
        ))}
        {/* birds */}
        {Array.from({length: 5}).map((_, i) => {
          const x = ((t * 40 + i * 140) % 1600) - 300;
          const y = 380 + i * 40 + Math.sin(t + i) * 20;
          const f = Math.sin(t * 8 + i) * 10;
          return <path key={i} d={`M ${x - 18} ${y - f} Q ${x - 8} ${y - 10} ${x} ${y} Q ${x + 8} ${y - 10} ${x + 18} ${y - f}`} stroke="#3A2060" strokeWidth={4} fill="none" strokeLinecap="round" />;
        })}
      </Layer>
      {/* ocean with golden path, waves and foam */}
      <rect x={-1200} y={1160} width={3500} height={500} fill="url(#bc-sea)" />
      <path d="M 440 1160 L 640 1160 L 900 1660 L 180 1660 Z" fill={M.gold} opacity={0.35} />
      {Array.from({length: 26}).map((_, i) => {
        const y = 1180 + (i % 13) * 34;
        const x = -1000 + ((i * 271) % 3000) + Math.sin(t * 1.5 + i) * 30;
        return <path key={i} d={`M ${x} ${y} q 30 -10 60 0`} stroke="#FFF2D8" strokeWidth={4} fill="none" opacity={0.5} strokeLinecap="round" />;
      })}
      {/* animated shore wave */}
      {(() => {
        const w = Math.sin(t * 1.1) * 40;
        return (
          <g>
            <path d={`M -1200 ${1640 + w} Q -600 ${1600 + w} 0 ${1650 + w} Q 600 ${1700 + w} 1200 ${1640 + w} Q 1700 ${1600 + w} 2300 ${1650 + w} L 2300 1760 L -1200 1760 Z`} fill="#7FE6F0" opacity={0.6} />
            <path d={`M -1200 ${1660 + w} Q -600 ${1620 + w} 0 ${1670 + w} Q 600 ${1720 + w} 1200 ${1660 + w} Q 1700 ${1620 + w} 2300 ${1670 + w}`} stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.85} strokeLinecap="round" />
          </g>
        );
      })()}
      <rect x={-1200} y={1700} width={3500} height={900} fill="url(#bc-sand)" />
      <path d={`M -1200 1700 Q 0 ${1680 + Math.sin(t * 1.1) * 20} 2300 1700`} stroke="#FFF2D8" strokeWidth={6} fill="none" opacity={0.6} />
      {Array.from({length: 70}).map((_, i) => <circle key={i} cx={-1000 + r() * 3000} cy={1720 + r() * 600} r={2 + r() * 3} fill="#C98A62" opacity={0.5} />)}
      {/* footprints */}
      {Array.from({length: 8}).map((_, i) => <ellipse key={i} cx={300 + i * 60 + (i % 2) * 20} cy={1980 - i * 30} rx={14} ry={8} fill="#C98A62" opacity={0.6} />)}
      {/* palms */}
      {[-180, 1260].map((x, i) => {
        const sw = Math.sin(t * 0.9 + i) * 4;
        return (
          <g key={x} transform={`translate(${x} 1820)`}>
            <path d={`M 0 0 Q ${i ? -60 : 60} -400 ${i ? -40 : 40} -820`} stroke="#5A3A3A" strokeWidth={34} fill="none" strokeLinecap="round" />
            <g transform={`translate(${i ? -40 : 40} -820) rotate(${sw})`}>
              {[-150, -100, -40, 20, 80, 140].map((a, k) => (
                <path key={k} d="M 0 0 Q 120 -60 260 30 Q 130 -20 0 0 Z" fill={k % 2 ? '#2E7A5A' : '#3A9A6A'} stroke={INK} strokeWidth={5} transform={`rotate(${a + Math.sin(t * 1.4 + k) * 4})`} />
              ))}
            </g>
          </g>
        );
      })}
    </g>
  );
};

/* ================================================================== 7. imagined universe */
export const UNI_Y = 1640;
const Planet: React.FC<{x: number; y: number; r: number; c1: string; c2: string; ring?: boolean; t: number}> = ({x, y, r, c1, c2, ring, t}) => (
  <g>
    <defs>
      <radialGradient id={`pl-${x}`} cx="0.35" cy="0.35" r="0.75">
        <stop offset="0" stopColor={c1} />
        <stop offset="1" stopColor={c2} />
      </radialGradient>
    </defs>
    {ring && <ellipse cx={x} cy={y} rx={r * 1.9} ry={r * 0.45} fill="none" stroke={K.star} strokeWidth={8} opacity={0.6} transform={`rotate(-14 ${x} ${y})`} />}
    <circle cx={x} cy={y} r={r} fill={`url(#pl-${x})`} />
    <Glow x={x} y={y} r={r * 1.6} c={c1} o={0.2} />
    {ring && <path d={`M ${x - r * 1.9} ${y + r * 0.45} A ${r * 1.9} ${r * 0.45} 0 0 0 ${x + r * 1.9} ${y - r * 0.45}`} fill="none" stroke={K.star} strokeWidth={8} opacity={0.75} transform={`rotate(-14 ${x} ${y})`} />}
    <circle cx={x - r * 0.3} cy={y - r * 0.3 + Math.sin(t) * 2} r={r * 0.18} fill="#fff" opacity={0.18} />
  </g>
);
const Galaxy: React.FC<{x: number; y: number; s: number; t: number; c: string}> = ({x, y, s, t, c}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${t * 6})`}>
    {[0, 1, 2, 3].map((k) => (
      <ellipse key={k} cx={0} cy={0} rx={200 - k * 40} ry={60 - k * 10} fill="none" stroke={c} strokeWidth={10 - k * 2} opacity={0.25 + k * 0.1} transform={`rotate(${k * 40})`} />
    ))}
    <circle r={30} fill="#FFF6DA" opacity={0.9} />
    <circle r={80} fill={c} opacity={0.3} filter="url(#blur14)" />
  </g>
);
export const Universe: React.FC<{t: number; fade?: number}> = ({t, fade = 1}) => {
  const r = rng(17);
  return (
    <g opacity={fade}>
      <Cosmos t={t} />
      <Layer depth={0.1}>
        <Galaxy x={180} y={360} s={1.1} t={t} c={K.fuchsia} />
        <Galaxy x={960} y={820} s={0.7} t={-t} c={K.cyan} />
        <Planet x={880} y={300} r={110} c1="#FFB59A" c2={K.purple} ring t={t} />
        <Planet x={140} y={980} r={60} c1={K.cyan} c2={K.blue} t={t} />
        {/* shooting stars */}
        {[0, 1, 2].map((i) => {
          const q = ((t + i * 1.7) % 4) / 4;
          if (q > 0.25) return null;
          const k = q / 0.25;
          const x0 = -100 + i * 400;
          const y0 = 100 + i * 140;
          return <path key={i} d={`M ${x0 + k * 600} ${y0 + k * 300} l -${140 * (1 - k * 0.5)} -${70 * (1 - k * 0.5)}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={1 - k} />;
        })}
      </Layer>
      {/* mirror floor reflecting the sky */}
      <rect x={-1200} y={UNI_Y - 20} width={3500} height={1300} fill="#1A1060" opacity={0.85} />
      <rect x={-1200} y={UNI_Y - 20} width={3500} height={6} fill={K.cyan} opacity={0.6} />
      <g opacity={0.35}>
        {Array.from({length: 60}).map((_, i) => {
          const x = -500 + r() * 2100;
          const y = UNI_Y + 20 + r() * 600;
          return <rect key={i} x={x} y={y} width={2} height={10 + r() * 30} fill={r() < 0.3 ? K.star : '#fff'} opacity={0.4 + 0.5 * Math.abs(Math.sin(t + i))} />;
        })}
        <ellipse cx={540} cy={UNI_Y + 200} rx={700} ry={120} fill={K.fuchsia} opacity={0.4} filter="url(#blur24)" />
      </g>
      {Array.from({length: 8}).map((_, i) => <path key={i} d={`M ${-800 + i * 400} ${UNI_Y} L ${-1600 + i * 600} 2600`} stroke={K.cyan} strokeWidth={2} opacity={0.2} />)}
    </g>
  );
};

/** A floating «future» window: rounded luminous frame holding a tiny warm scene. */
export const FutureCard: React.FC<{x: number; y: number; w: number; h: number; k: number; kind: string; t: number; tilt?: number}> = ({x, y, w, h, k, kind, t, tilt = 0}) => {
  if (k <= 0) return null;
  const id = `fc-${kind}`;
  const bob = Math.sin(t * 1.2 + x) * 10;
  return (
    <g transform={`translate(${x} ${y + bob}) rotate(${tilt}) scale(${0.7 + 0.3 * k})`} opacity={k}>
      <defs>
        <clipPath id={id}>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} />
        </clipPath>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={M.lilac} />
          <stop offset="0.6" stopColor={M.coral} />
          <stop offset="1" stopColor={M.gold} />
        </linearGradient>
      </defs>
      <Glow x={0} y={0} r={w * 0.7} c={K.star} o={0.25} />
      <g clipPath={`url(#${id})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={`url(#${id}-bg)`} />
        <MiniScene kind={kind} w={w} h={h} t={t} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h * 0.3} fill="#fff" opacity={0.08} />
      </g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill="none" stroke="#FFF2D8" strokeWidth={6} />
      <rect x={-w / 2 - 8} y={-h / 2 - 8} width={w + 16} height={h + 16} rx={32} fill="none" stroke={K.star} strokeWidth={3} opacity={0.6} />
    </g>
  );
};
/** Tiny pair (two heads + bodies) used inside the future windows. */
const Pair: React.FC<{x: number; y: number; s: number; gap?: number}> = ({x, y, s, gap = 44}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${sd * gap} 0)`}>
        <rect x={-26} y={-60} width={52} height={70} rx={22} fill={sd < 0 ? '#17141F' : '#EEDDBF'} stroke={INK} strokeWidth={4} />
        <circle cx={0} cy={-92} r={34} fill="#FFF8EF" stroke={INK} strokeWidth={4} />
        <path d={sd < 0 ? 'M -34 -96 Q -34 -130 0 -128 Q 34 -130 34 -96 Q 10 -112 -34 -96 Z' : 'M -36 -86 Q -40 -132 0 -130 Q 40 -132 36 -86 L 38 -50 L 26 -50 L 26 -96 Q 0 -110 -26 -96 L -26 -50 L -38 -50 Z'} fill={sd < 0 ? '#141022' : '#3E2418'} stroke={INK} strokeWidth={3} />
        <path d="M -10 -84 Q 0 -78 10 -84" stroke={INK} strokeWidth={3} fill="none" />
        <circle cx={-12} cy={-96} r={3.5} fill={INK} />
        <circle cx={12} cy={-96} r={3.5} fill={INK} />
        <path d="M -12 10 L -14 50 M 12 10 L 14 50" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      </g>
    ))}
  </g>
);
const MiniScene: React.FC<{kind: string; w: number; h: number; t: number}> = ({kind, w, h, t}) => {
  const b = h / 2;
  switch (kind) {
    case 'viajar':
      return (
        <g>
          <path d={`M ${-w / 2} ${b - 40} L ${w / 2} ${b - 40}`} stroke="#7A4A7A" strokeWidth={60} />
          <g transform={`translate(${((t * 50) % w) - w / 2} ${-h / 4}) rotate(-8)`}>
            <path d="M -50 0 L 50 0 L 60 -8 L -40 -8 Z M -10 -4 L 10 -40 L 22 -40 L 14 -4 Z M -10 0 L 6 30 L 18 30 L 12 0 Z" fill="#fff" stroke={INK} strokeWidth={3} />
          </g>
          <Pair x={0} y={b - 60} s={0.8} />
          <rect x={60} y={b - 110} width={44} height={60} rx={8} fill="#FF7096" stroke={INK} strokeWidth={4} />
        </g>
      );
    case 'mar':
      return (
        <g>
          <rect x={-w / 2} y={0} width={w} height={b} fill="#1FB5C8" />
          <circle cx={0} cy={0} r={40} fill="#FFE9B8" />
          <path d={`M ${-w / 2} ${10 + Math.sin(t * 2) * 6} q 40 -14 80 0 t 80 0 t 80 0 t 80 0`} stroke="#fff" strokeWidth={4} fill="none" />
          <rect x={-w / 2} y={b - 50} width={w} height={50} fill="#F4C79A" />
          <Pair x={0} y={b - 30} s={0.7} />
        </g>
      );
    case 'casa':
      return (
        <g>
          <rect x={-w / 2} y={b - 50} width={w} height={50} fill="#6A9A5A" />
          <path d={`M -90 ${b - 50} L -90 ${b - 170} L 0 ${b - 240} L 90 ${b - 170} L 90 ${b - 50} Z`} fill="#FFF2D8" stroke={INK} strokeWidth={5} />
          <path d={`M -110 ${b - 160} L 0 ${b - 250} L 110 ${b - 160}`} stroke="#B85A5A" strokeWidth={22} fill="none" strokeLinejoin="round" />
          <rect x={-20} y={b - 120} width={40} height={70} fill="#7A4A3A" stroke={INK} strokeWidth={4} />
          <rect x={-70} y={b - 150} width={36} height={36} fill={M.gold} stroke={INK} strokeWidth={4} />
          <rect x={34} y={b - 150} width={36} height={36} fill={M.gold} stroke={INK} strokeWidth={4} />
        </g>
      );
    case 'cocinar':
      return (
        <g>
          <rect x={-w / 2} y={b - 90} width={w} height={90} fill="#8A5A4A" />
          <Pair x={0} y={b - 90} s={0.75} />
          <ellipse cx={0} cy={b - 100} rx={44} ry={12} fill="#2A2A3A" stroke={INK} strokeWidth={4} />
          {[0, 1].map((k) => {
            const q = (t * 0.5 + k * 0.5) % 1;
            return <path key={k} d={`M ${-10 + k * 20} ${b - 110 - q * 60} q 10 -14 0 -28`} stroke="#fff" strokeWidth={4} fill="none" opacity={Math.sin(q * Math.PI)} />;
          })}
        </g>
      );
    case 'bailar':
      return (
        <g>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#5A3AA8" opacity={0.6} />
          {[-60, 0, 60].map((x, k) => <circle key={k} cx={x} cy={-h / 2 + 30} r={10} fill={M.gold} opacity={0.6 + 0.4 * Math.sin(t * 4 + k)} />)}
          <g transform={`rotate(${Math.sin(t * 2) * 6} 0 ${b - 20})`}>
            <Pair x={0} y={b - 20} s={0.8} gap={34} />
          </g>
        </g>
      );
    case 'despertar':
      return (
        <g>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#FFE2C8" />
          <rect x={-w / 2 + 20} y={-h / 2 + 20} width={90} height={110} fill="#BFE6FF" stroke={INK} strokeWidth={4} />
          <rect x={-w / 2 + 10} y={b - 110} width={w - 20} height={110} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
          <circle cx={-34} cy={b - 120} r={34} fill="#FFF8EF" stroke={INK} strokeWidth={4} />
          <circle cx={34} cy={b - 120} r={34} fill="#FFF8EF" stroke={INK} strokeWidth={4} />
          <path d="M -46 -0 Q -34 0 -22 0" transform={`translate(0 ${b - 118})`} stroke={INK} strokeWidth={3} />
          <path d={`M -46 ${b - 118} Q -34 ${b - 112} -22 ${b - 118} M 22 ${b - 118} Q 34 ${b - 112} 46 ${b - 118}`} stroke={INK} strokeWidth={3} fill="none" />
          <path d={`M 0 ${b - 150} Q 34 ${b - 170} 68 ${b - 150} L 70 ${b - 100} L 2 ${b - 100} Z`} fill="#3E2418" />
          <rect x={-w / 2 + 10} y={b - 90} width={w - 20} height={90} rx={20} fill={M.lilac} stroke={INK} strokeWidth={5} />
        </g>
      );
    default: // montaña
      return (
        <g>
          <circle cx={60} cy={-20} r={44} fill="#FFE9B8" />
          <path d={`M ${-w / 2} ${b} L -60 ${-20} L 20 ${b} Z`} fill="#7A4A8A" stroke={INK} strokeWidth={4} />
          <path d={`M -20 ${b} L 80 ${10} L ${w / 2} ${b} Z`} fill="#5A3A7A" stroke={INK} strokeWidth={4} />
          <Pair x={-60} y={-14} s={0.45} gap={30} />
        </g>
      );
  }
};

/* ================================================================== 8. bedroom (night, vivid) */
export const BED = {feetY: 1800, seatH: 260, x: 540};
export const Bedroom: React.FC<{t: number}> = ({t}) => {
  const curtain = (x0: number, w: number, seed: number) => {
    const sw = (k: number) => Math.sin(t * 0.9 + seed + k) * 12 * k;
    return (
      <g>
        <path d={`M ${x0} 200 L ${x0 + w} 200 Q ${x0 + w + sw(1)} 700 ${x0 + w + sw(1.6) + 16} 1240 Q ${x0 + w / 2 + sw(1.5)} 1262 ${x0 + sw(1.3)} 1240 Q ${x0 - 6 + sw(0.7)} 700 ${x0} 200 Z`} fill={P.violet} stroke={INK} strokeWidth={6} opacity={0.92} />
        {[0.3, 0.6].map((k, i) => <path key={i} d={`M ${x0 + w * k} 210 Q ${x0 + w * k + sw(0.8)} 700 ${x0 + w * k + sw(1.4)} 1236`} stroke="#4A2AA8" strokeWidth={7} fill="none" />)}
      </g>
    );
  };
  return (
    <g>
      <defs>
        <linearGradient id="bd-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#120E3A" />
          <stop offset="1" stopColor="#2A1A6A" />
        </linearGradient>
        <linearGradient id="bd-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A0A3A" />
          <stop offset="0.7" stopColor={P.electric} />
          <stop offset="1" stopColor={P.magenta} />
        </linearGradient>
      </defs>
      <rect x={-1200} y={-800} width={3500} height={3000} fill="url(#bd-wall)" />
      {/* LED strip along the ceiling */}
      <rect x={-1200} y={120} width={3500} height={10} fill={P.neonPink} />
      <rect x={-1200} y={90} width={3500} height={120} fill={P.neonPink} opacity={0.25} filter="url(#blur24)" />
      {/* window */}
      <svg x={180} y={240} width={720} height={960} viewBox="180 240 720 960" overflow="hidden">
        <rect x={180} y={240} width={720} height={960} fill="url(#bd-sky)" />
        <Layer depth={0.15}>
          <Stars t={t} n={50} />
          <Glow x={700} y={420} r={200} c="#E8E2FF" o={0.4} />
          <circle cx={700} cy={420} r={84} fill="#F4F0FF" />
          {[[300, 560, 160], [620, 680, 120]].map(([x, y, w], i) => <ellipse key={i} cx={x + ((t * 12 + i * 80) % 200) - 100} cy={y} rx={w} ry={26} fill="#C8A2FF" opacity={0.35} />)}
          <Skyline t={t} base={1210} seed={91} n={12} w={66} x0={160} hMin={140} hMax={420} fill="#160F4A" win={P.turquoise} winK={0.6} />
        </Layer>
      </svg>
      <rect x={180} y={240} width={720} height={960} fill="none" stroke="#0B0820" strokeWidth={24} />
      <path d="M 540 240 L 540 1200 M 180 720 L 900 720" stroke="#0B0820" strokeWidth={14} />
      {curtain(60, 170, 0)}
      {curtain(850, 170, 2)}
      {/* desk with lamp, photos, headphones (left, partly off-frame) */}
      <g transform="translate(-300 1380)">
        <rect x={-200} y={0} width={420} height={24} fill="#3A2A8A" stroke={INK} strokeWidth={5} />
        <path d="M 160 0 L 100 -160 L 160 -200" stroke="#0B0820" strokeWidth={10} fill="none" />
        <path d="M 120 -230 L 220 -190 L 190 -140 Z" fill={M.gold} stroke={INK} strokeWidth={5} />
        <Glow x={190} y={-140} r={200} c={M.gold} o={0.35} />
        <rect x={-150} y={-140} width={110} height={140} fill="#FF7096" stroke={INK} strokeWidth={5} transform="rotate(-6 -95 -70)" />
        <rect x={-136} y={-126} width={82} height={100} fill={M.peach} transform="rotate(-6 -95 -70)" />
      </g>
      {/* photo strip on the wall */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${-120 + i * 18} ${560 + i * 150}) rotate(${-6 + i * 5})`}>
          <rect x={-60} y={-70} width={120} height={140} fill="#FFF2D8" stroke={INK} strokeWidth={4} />
          <rect x={-50} y={-60} width={100} height={96} fill={[M.coral, M.sunset, M.lilac][i]} />
        </g>
      ))}
      {/* floor */}
      <rect x={-1200} y={1500} width={3500} height={1000} fill="#1E1450" />
      <ellipse cx={540} cy={1560} rx={700} ry={60} fill={P.neonPink} opacity={0.12} filter="url(#blur14)" />
      {/* bed: headboard behind, mattress */}
      <rect x={-60} y={1180} width={1200} height={260} rx={40} fill="#2A1E7A" stroke={INK} strokeWidth={8} />
      <rect x={-80} y={1440} width={1240} height={200} rx={30} fill="#E8E2FF" stroke={INK} strokeWidth={8} />
      <ellipse cx={240} cy={1430} rx={170} ry={60} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
      <ellipse cx={840} cy={1430} rx={170} ry={60} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
      <path d="M 700 1420 Q 840 1400 980 1430" stroke="#D9D2F2" strokeWidth={6} fill="none" />
      {/* nightstand with phone */}
      <g transform="translate(1240 1640)">
        <rect x={-110} y={-200} width={220} height={200} rx={14} fill="#3A2A8A" stroke={INK} strokeWidth={6} />
        <rect x={-46} y={-216} width={92} height={18} rx={6} fill="#0B0820" stroke={INK} strokeWidth={4} />
      </g>
    </g>
  );
};
/** Blanket over the lap (drawn in front of the character). */
export const Blanket: React.FC<{t: number}> = ({t}) => (
  <g>
    <path d={`M -100 1470 Q 300 ${1410 + Math.sin(t) * 6} 540 1440 Q 800 1480 1180 1440 L 1180 1900 L -100 1900 Z`} fill={P.electric} stroke={INK} strokeWidth={8} />
    <path d="M -100 1510 Q 300 1470 540 1500 Q 800 1530 1180 1490" stroke="#5A8AFF" strokeWidth={8} fill="none" />
    {Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${60 + i * 190} 1530 q 30 80 -10 300`} stroke="#1A4ACC" strokeWidth={6} fill="none" opacity={0.6} />)}
  </g>
);

/* ================================================================== 9. city from above */
export const CityAbove: React.FC<{t: number}> = ({t}) => {
  const r = rng(23);
  return (
    <g>
      <defs>
        <linearGradient id="ca-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#070A30" />
          <stop offset="0.5" stopColor={K.purple} />
          <stop offset="0.8" stopColor={P.magenta} />
          <stop offset="1" stopColor={M.coral} />
        </linearGradient>
      </defs>
      <rect x={-1200} y={-1600} width={3500} height={4200} fill="url(#ca-sky)" />
      <Layer depth={0.05}>
        <Stars t={t} n={160} />
        <Glow x={540} y={-180} r={420} c="#E8E2FF" o={0.4} />
        <circle cx={540} cy={-180} r={190} fill="#F6F2FF" />
        <circle cx={480} cy={-220} r={30} fill="#DDD5F5" />
        <circle cx={600} cy={-120} r={22} fill="#DDD5F5" />
      </Layer>
      <Layer depth={0.3}>
        {[[-200, 500, 400], [800, 380, 340], [300, 760, 300]].map(([x, y, w], i) => (
          <ellipse key={i} cx={x + ((t * 14 + i * 100) % 240) - 120} cy={y} rx={w} ry={50} fill="#E8D2FF" opacity={0.3} />
        ))}
      </Layer>
      <Layer depth={0.6}>
        <Skyline t={t} base={1700} seed={33} n={40} w={86} x0={-1200} hMin={300} hMax={820} fill="#1A1258" win={M.gold} winK={0.8} />
      </Layer>
      <Skyline t={t} base={2000} seed={34} n={30} w={130} x0={-1200} hMin={200} hMax={520} fill="#120C40" win={P.turquoise} winK={0.7} />
      <rect x={-1200} y={1990} width={3500} height={800} fill="#0C0830" />
      {Array.from({length: 80}).map((_, i) => <circle key={i} cx={-1000 + r() * 3000} cy={2010 + r() * 500} r={3 + r() * 4} fill={[M.gold, P.neonPink, P.turquoise][i % 3]} opacity={0.5 + 0.4 * Math.sin(t * 2 + i)} />)}
    </g>
  );
};

export {LampPost, Tree};
