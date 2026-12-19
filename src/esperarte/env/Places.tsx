import React from 'react';
import {INK} from '../../colapso/components/Stickman';
import {mix} from '../../colapso/components/ParkBackground';
import {Glow} from '../../aquelnap/env/World';
import {Skyline} from '../../lacancion/env/Places';
import {MONT} from '../../aquelnap/fonts';
import {CALM, HOPE, PARTY} from '../data/timeline';

/** Dance academy: sun from the left windows, a full mirror wall at the back, wood floor. dawn 0 = afternoon gold, 1 = cool dawn. */
export const ACAD = {feetY: 1780, mirrorTop: 380, mirrorBottom: 1330, floorY: 1330};
export const Academy: React.FC<{t: number; dawn?: number; reflection?: React.ReactNode}> = ({t, dawn = 0, reflection}) => {
  const sun = mix(HOPE.gold, CALM.sky, dawn);
  return (
    <g>
      <defs>
        <linearGradient id="ac-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mix('#F2DCC0', '#C9D8E6', dawn)} />
          <stop offset="1" stopColor={mix('#E2C29E', '#AFC2D4', dawn)} />
        </linearGradient>
        <linearGradient id="ac-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mix('#C08452', '#9A8A7A', dawn)} />
          <stop offset="1" stopColor={mix('#8A5530', '#6A6060', dawn)} />
        </linearGradient>
        <clipPath id="ac-mirror">
          <rect x={-200} y={ACAD.mirrorTop} width={1700} height={ACAD.mirrorBottom - ACAD.mirrorTop} />
        </clipPath>
      </defs>
      <rect x={-1300} y={-900} width={3700} height={3600} fill="url(#ac-wall)" />
      {/* windows on the left wall (the light source) */}
      {[-900, -560].map((x) => (
        <g key={x}>
          <rect x={x} y={300} width={280} height={900} fill={mix('#FFE6B0', '#CFEAFF', dawn)} stroke="#6A4A30" strokeWidth={14} />
          <Skyline t={t} base={1200} seed={601 + x} n={4} w={70} x0={x} hMin={80} hMax={260} fill={mix('#D8A070', '#8AA6C0', dawn)} win="#fff" winK={0} />
          <path d={`M ${x + 140} 300 L ${x + 140} 1200`} stroke="#6A4A30" strokeWidth={10} />
          <path d={`M ${x} 1200 Q ${x + 40} ${700 + Math.sin(t) * 10} ${x - 20} 300 L ${x - 70} 300 L ${x - 70} 1200 Z`} fill={mix(HOPE.pink, CALM.dawn, dawn)} opacity={0.9} stroke={INK} strokeWidth={5} />
        </g>
      ))}
      {/* the mirror wall, with the room (and the dancers' backs) reflected */}
      <rect x={-210} y={ACAD.mirrorTop - 10} width={1720} height={ACAD.mirrorBottom - ACAD.mirrorTop + 20} fill="#8A6A50" />
      <g clipPath="url(#ac-mirror)">
        <rect x={-200} y={ACAD.mirrorTop} width={1700} height={950} fill={mix('#E8D8C8', '#C2D2E0', dawn)} />
        <rect x={-200} y={1080} width={1700} height={250} fill={mix('#B07A4A', '#8A8078', dawn)} opacity={0.7} />
        {reflection}
        {[0, 1, 2].map((i) => <path key={i} d={`M ${-100 + i * 520} ${ACAD.mirrorTop} L ${100 + i * 520} ${ACAD.mirrorBottom}`} stroke="#fff" strokeWidth={50} opacity={0.08} />)}
        <rect x={-200} y={ACAD.mirrorTop} width={1700} height={950} fill="#BFD3FF" opacity={0.08} />
      </g>
      {[300, 820].map((x) => <rect key={x} x={x - 4} y={ACAD.mirrorTop} width={8} height={950} fill="#8A6A50" />)}
      {/* barre */}
      <path d="M -200 1130 L 1500 1130" stroke="#E8E0D0" strokeWidth={14} />
      {[0, 400, 800, 1200].map((x) => <path key={x} d={`M ${x - 100} 1130 L ${x - 100} 1330`} stroke="#B8A890" strokeWidth={8} />)}
      {/* clock + speaker */}
      <g transform="translate(1320 230)">
        <circle r={60} fill="#FFF8EE" stroke={INK} strokeWidth={6} />
        <path d={`M 0 0 L ${Math.sin(t * 0.5) * 34} ${-Math.cos(t * 0.5) * 34} M 0 0 L 0 -46`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      </g>
      <rect x={-1100} y={1150} width={120} height={180} rx={14} fill="#222" stroke={INK} strokeWidth={6} />
      <circle cx={-1040} cy={1210} r={34} fill="#444" />
      {/* floor with sunlight patches */}
      <rect x={-1300} y={ACAD.floorY} width={3700} height={1600} fill="url(#ac-floor)" />
      {Array.from({length: 26}).map((_, i) => <path key={i} d={`M ${-1300 + i * 150} ${ACAD.floorY} L ${-1700 + i * 190} 2900`} stroke="#000" strokeWidth={3} opacity={0.12} />)}
      {[-900, -560].map((x) => <path key={x} d={`M ${x} ${ACAD.floorY} L ${x + 280} ${ACAD.floorY} L ${x + 1400} 2100 L ${x + 700} 2100 Z`} fill={sun} opacity={0.22} />)}
      {/* bags and bottles by the wall */}
      {[1150, 1260].map((x, i) => (
        <g key={x}>
          <rect x={x - 50} y={ACAD.floorY - 130} width={100} height={120} rx={30} fill={[HOPE.lavender, PARTY.electric][i]} stroke={INK} strokeWidth={5} />
          <rect x={x + 60} y={ACAD.floorY - 90} width={26} height={80} rx={8} fill={HOPE.sky} opacity={0.8} stroke={INK} strokeWidth={4} />
        </g>
      ))}
      {/* sunbeams + floating dust */}
      <g style={{mixBlendMode: 'screen'}}>
        {[-900, -560].map((x, i) => <path key={i} d={`M ${x} 300 L ${x + 280} 300 L ${x + 1500} 1900 L ${x + 900} 1900 Z`} fill={sun} opacity={0.12 * (1 - 0.5 * dawn)} />)}
        {Array.from({length: 30}).map((_, i) => <circle key={i} cx={-600 + ((i * 137 + t * 14) % 1500)} cy={400 + ((i * 271 + t * 9) % 1200)} r={2 + (i % 3)} fill="#FFF6D8" opacity={0.6} />)}
      </g>
    </g>
  );
};

/** Event hall for the party: chandeliers, draped fabric, tables, a dance floor and moving spots. lights 1 → 0 when it ends. */
export const HALL = {feetY: 1780};
export const EventHall: React.FC<{t: number; lights?: number}> = ({t, lights = 1}) => (
  <g>
    <rect x={-1300} y={-900} width={3700} height={3600} fill={mix('#120A22', '#2A1440', lights)} />
    {Array.from({length: 9}).map((_, i) => (
      <path key={i} d={`M ${-1100 + i * 400} 80 Q ${-900 + i * 400} 380 ${-700 + i * 400} 80`} stroke={PARTY.gold} strokeWidth={30} fill="none" opacity={0.35 * lights + 0.1} />
    ))}
    {[-200, 540, 1280].map((x, i) => (
      <g key={x} transform={`translate(${x} 200) rotate(${Math.sin(t * 0.6 + i) * 1.2})`}>
        <path d="M 0 -300 L 0 0" stroke="#3A2A20" strokeWidth={6} />
        <ellipse cx={0} cy={30} rx={130} ry={40} fill={PARTY.gold} opacity={0.9} stroke={INK} strokeWidth={6} />
        {[-100, -50, 0, 50, 100].map((dx) => <circle key={dx} cx={dx} cy={70} r={12} fill="#FFF3C8" opacity={lights} />)}
        <Glow x={0} y={60} r={260} c={PARTY.gold} o={0.45 * lights} />
      </g>
    ))}
    {/* tables with flowers */}
    {[-700, -300, 1380, 1780].map((x, i) => (
      <g key={x} transform={`translate(${x} 1450)`}>
        <ellipse cx={0} cy={0} rx={200} ry={46} fill="#FFF0D8" stroke={INK} strokeWidth={6} />
        <path d="M -190 0 L -170 200 M 190 0 L 170 200" stroke="#E8D0B0" strokeWidth={10} />
        <circle cx={0} cy={-50} r={40} fill={[PARTY.magenta, HOPE.pink, PARTY.violet, HOPE.gold][i]} stroke={INK} strokeWidth={5} />
        <Glow x={0} y={-30} r={90} c="#FFF3C8" o={0.3 * lights} />
      </g>
    ))}
    {/* dance floor */}
    <rect x={-1300} y={1500} width={3700} height={1400} fill={mix('#1A1030', '#3A2050', lights)} />
    {Array.from({length: 14}).map((_, i) => <ellipse key={i} cx={-800 + i * 220} cy={1700 + (i % 3) * 60} rx={90} ry={20} fill={[PARTY.magenta, PARTY.electric, PARTY.gold][i % 3]} opacity={0.15 * lights} />)}
    {/* moving spots */}
    {[0, 1, 2].map((i) => {
      const x = 540 + Math.sin(t * 0.8 + i * 2.1) * 700;
      return (
        <g key={i} style={{mixBlendMode: 'screen'}} opacity={lights}>
          <path d={`M ${x} -100 L ${x - 160} 1900 L ${x + 160} 1900 Z`} fill={[PARTY.magenta, PARTY.cyan, PARTY.gold][i]} opacity={0.14} />
          <ellipse cx={x} cy={1720} rx={220} ry={50} fill={[PARTY.magenta, PARTY.cyan, PARTY.gold][i]} opacity={0.3} />
        </g>
      );
    })}
    <text x={540} y={1260} textAnchor="middle" fontFamily={MONT} fontWeight={900} fontSize={60} fill={PARTY.gold} opacity={0.5 * lights} letterSpacing={10}>
      GALA DE BAILE
    </text>
  </g>
);
