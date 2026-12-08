import React from 'react';
import {Layer} from '../../por-esos-ojos/core/camera';

const INK = '#0E0E16';

/** Night bedroom: cold moonlit window with the city, posters, nightstand clock; bed seen front-on. */
export const BED = {feetY: 1760, seatH: 150, x0: 70, x1: 860};
export const Bedroom: React.FC<{t: number; warm?: number; clock?: string}> = ({t, warm = 0, clock = '3:47'}) => (
  <g>
    <defs>
      <linearGradient id="br-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0B0E1C" />
        <stop offset="1" stopColor="#161B33" />
      </linearGradient>
      <linearGradient id="br-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#060914" />
        <stop offset="1" stopColor="#1C2550" />
      </linearGradient>
      <linearGradient id="br-beam" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#9DB6FF" stopOpacity={0.22} />
        <stop offset="1" stopColor="#9DB6FF" stopOpacity={0} />
      </linearGradient>
    </defs>
    <rect x={-600} y={-400} width={2300} height={2100} fill="url(#br-wall)" />
    {/* window */}
    <rect x={560} y={330} width={440} height={720} fill="url(#br-sky)" stroke={INK} strokeWidth={14} />
    <circle cx={880} cy={460} r={46} fill="#E8EEFF" opacity={0.9} />
    <circle cx={880} cy={460} r={110} fill="#C9D6FF" opacity={0.12} />
    <Layer depth={0.9}>
      {Array.from({length: 9}).map((_, i) => {
        const x = 570 + i * 50;
        const h = 140 + ((i * 67) % 200);
        return (
          <g key={i}>
            <rect x={x} y={1040 - h} width={46} height={h} fill="#0A0D1E" />
            {[0, 1, 2, 3].map((k) => ((i + k) % 3 === 0 ? <rect key={k} x={x + 10 + (k % 2) * 16} y={1040 - h + 20 + k * 30} width={8} height={10} fill="#FFD9A0" opacity={0.6} /> : null))}
          </g>
        );
      })}
    </Layer>
    <path d="M 780 330 L 780 1050 M 560 690 L 1000 690" stroke={INK} strokeWidth={12} />
    <rect x={540} y={1040} width={480} height={24} fill="#1E2340" stroke={INK} strokeWidth={8} />
    {/* moonlight beam on the floor */}
    <path d="M 570 1060 L 1000 1060 L 760 1900 L 200 1900 Z" fill="url(#br-beam)" />
    {/* posters */}
    <rect x={90} y={420} width={300} height={400} fill="#1A1424" stroke={INK} strokeWidth={10} />
    <g transform="translate(240 600) scale(0.9)" opacity={0.75}>
      <ellipse rx={110} ry={56} fill="none" stroke="#8E1F2C" strokeWidth={16} />
      <circle r={34} fill="none" stroke="#8E1F2C" strokeWidth={14} />
      {[-80, -40, 0, 40, 80].map((x) => <path key={x} d={`M ${x} -64 L ${x * 1.2} -100`} stroke="#8E1F2C" strokeWidth={12} strokeLinecap="round" />)}
    </g>
    <rect x={110} y={880} width={150} height={190} fill="#14182A" stroke={INK} strokeWidth={8} />
    {/* floor */}
    <rect x={-600} y={1660} width={2300} height={400} fill="#100F18" />
    {Array.from({length: 8}).map((_, i) => <path key={i} d={`M -600 ${1680 + i * i * 6} L 1700 ${1680 + i * i * 6}`} stroke="#000" strokeWidth={3} opacity={0.35} />)}
    {/* bed */}
    <rect x={BED.x0 - 30} y={1300} width={70} height={420} rx={12} fill="#1B1A26" stroke={INK} strokeWidth={9} />
    <rect x={BED.x0} y={1560} width={BED.x1 - BED.x0} height={60} rx={20} fill="#2B3352" stroke={INK} strokeWidth={9} />
    <path d={`M ${BED.x0 + 300} 1566 Q ${BED.x0 + 520} 1540 ${BED.x1} 1570 L ${BED.x1} 1700 Q ${BED.x1 - 30} 1714 ${BED.x1 - 60} 1690 L ${BED.x0 + 330} 1640 Z`} fill="#3A2E4E" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={BED.x0 + 30} y={1500} width={210} height={74} rx={30} fill="#3B4466" stroke={INK} strokeWidth={8} />
    <rect x={BED.x0} y={1616} width={BED.x1 - BED.x0} height={100} fill="#1E1A24" stroke={INK} strokeWidth={9} />
    {/* nightstand + clock */}
    <rect x={880} y={1500} width={150} height={220} fill="#1E1A24" stroke={INK} strokeWidth={9} />
    <rect x={900} y={1440} width={110} height={60} rx={10} fill="#0B0B10" stroke={INK} strokeWidth={6} />
    <text x={955} y={1483} textAnchor="middle" fontFamily="Inter, monospace" fontWeight={800} fontSize={34} fill="#FF3B3B" opacity={0.85 + 0.15 * Math.sin(t * 3)}>
      {clock}
    </text>
    <circle cx={955} cy={1470} r={90} fill="#FF3B3B" opacity={0.06} />
    {warm > 0 && <rect x={-600} y={-400} width={2300} height={2400} fill="#FF8A3D" opacity={0.12 * warm} style={{mixBlendMode: 'soft-light'}} />}
  </g>
);

/** Night street with a red neon «eye» sign, wet ground with red reflections and bokeh. */
export const NeonStreet: React.FC<{t: number}> = ({t}) => {
  const flick = Math.sin(t * 37) > 0.96 ? 0.55 : 1;
  return (
    <g>
      <defs>
        <linearGradient id="ns-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A0610" />
          <stop offset="1" stopColor="#2A0E1C" />
        </linearGradient>
        <radialGradient id="ns-glow">
          <stop offset="0" stopColor="#FF2E4D" stopOpacity={0.55} />
          <stop offset="1" stopColor="#FF2E4D" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-600} y={-400} width={2300} height={2400} fill="url(#ns-sky)" />
      {Array.from({length: 7}).map((_, i) => (
        <rect key={i} x={-300 + i * 260} y={300 + ((i * 97) % 300)} width={240} height={1400} fill={i % 2 ? '#120A16' : '#170C1C'} stroke={INK} strokeWidth={6} />
      ))}
      <circle cx={540} cy={760} r={520} fill="url(#ns-glow)" opacity={flick} />
      <g transform="translate(540 760)" opacity={flick}>
        {[0, 1].map((k) => (
          <g key={k} stroke={k ? '#FFD0D6' : '#FF2E4D'} strokeWidth={k ? 5 : 18} fill="none" strokeLinecap="round" opacity={k ? 0.9 : 0.7} filter={k ? undefined : 'url(#blur8)'}>
            <path d="M -200 0 Q 0 -150 200 0 Q 0 150 -200 0 Z" />
            <circle r={58} />
            {[-150, -75, 0, 75, 150].map((x) => <path key={x} d={`M ${x} ${-110 + Math.abs(x) * 0.3} L ${x * 1.15} ${-170 + Math.abs(x) * 0.3}`} />)}
          </g>
        ))}
      </g>
      <rect x={-600} y={1600} width={2300} height={500} fill="#0D0810" />
      <rect x={340} y={1600} width={400} height={300} fill="#FF2E4D" opacity={0.12 * flick} filter="url(#blur24)" />
      {Array.from({length: 18}).map((_, i) => {
        const c = ['#FF2E4D', '#FF6B35', '#C13AFF', '#FFB347'][i % 4];
        return <circle key={i} cx={((i * 263) % 1400) - 160} cy={300 + ((i * 151) % 1300)} r={30 + (i % 4) * 18} fill={c} opacity={0.18 + 0.1 * Math.sin(t + i)} filter="url(#blur14)" />;
      })}
    </g>
  );
};

/** Abstract judgement space: crimson glow, fog, long shadows radiating from the centre. */
export const Void: React.FC<{t: number; glow?: number}> = ({t, glow = 1}) => (
  <g>
    <defs>
      <radialGradient id="vd-glow" cx="0.5" cy="0.45" r="0.6">
        <stop offset="0" stopColor="#D63447" stopOpacity={0.55} />
        <stop offset="0.5" stopColor="#5A0E1C" stopOpacity={0.35} />
        <stop offset="1" stopColor="#05050A" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={-600} y={-400} width={2300} height={2400} fill="#06060B" />
    <rect x={-600} y={-400} width={2300} height={2400} fill="url(#vd-glow)" opacity={glow * (0.9 + 0.1 * Math.sin(t * 2))} />
    <rect x={-600} y={1700} width={2300} height={400} fill="#09080E" />
    {[-1, 1].map((s) => [0, 1, 2].map((k) => <path key={`${s}${k}`} d={`M 540 1760 L ${540 + s * (600 + k * 500)} 2200`} stroke="#000" strokeWidth={60 - k * 14} opacity={0.6} />))}
    {Array.from({length: 6}).map((_, i) => (
      <ellipse key={i} cx={((i * 331 + t * 20) % 1600) - 260} cy={1640 + (i % 3) * 50} rx={420} ry={60} fill="#C9B6C6" opacity={0.05} filter="url(#blur24)" />
    ))}
  </g>
);
