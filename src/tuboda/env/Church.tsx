import React from 'react';
import {Layer} from '../../por-esos-ojos/core/camera';
import {Silhouette} from '../../caperuza/components/Silhouettes';

const INK = '#0D0E14';
const GOLD = '#F2C97D';
const CREAM = '#FFF3D6';

const Cross: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#0A1418" stroke="#0A1418">
    <rect x={-6} y={-90} width={12} height={110} />
    <rect x={-34} y={-62} width={68} height={12} />
    {[[0, -96], [-38, -56], [38, -56]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={9} />)}
  </g>
);

const Lightning: React.FC<{t: number; at: number[]}> = ({t, at}) => (
  <g>
    {at.map((a, i) => {
      const d = t - a;
      if (d < 0 || d > 0.35) return null;
      const o = d < 0.06 ? 1 : d < 0.12 ? 0.3 : d < 0.18 ? 0.9 : 1 - (d - 0.18) / 0.17;
      const x = i % 2 ? 860 : 170;
      return (
        <g key={i} opacity={o}>
          <rect x={-800} y={-600} width={2700} height={2000} fill="#BFF4F0" opacity={0.18} />
          <path d={`M ${x} -300 L ${x - 40} -60 L ${x + 20} -40 L ${x - 50} 220 L ${x + 10} 200 L ${x - 70} 520`} stroke="#E8FFFD" strokeWidth={7} fill="none" strokeLinejoin="round" />
          <path d={`M ${x} -300 L ${x - 40} -60 L ${x + 20} -40 L ${x - 50} 220 L ${x + 10} 200 L ${x - 70} 520`} stroke="#7FF0E6" strokeWidth={26} fill="none" opacity={0.35} filter="url(#blur8)" />
        </g>
      );
    })}
  </g>
);

/**
 * Church exterior on a stormy petrol-teal night (as the cover): central dome + two side domes with
 * crosses, big arched doors spilling warm gold light. `door` 0 closed … 1 open. Ground plaza from y≈1760.
 */
export const ChurchExterior: React.FC<{t: number; door?: number; lightning?: number[]; inside?: React.ReactNode}> = ({t, door = 1, lightning = [], inside}) => {
  const dw = 150 * (1 - door);
  return (
    <g>
      <defs>
        <linearGradient id="ce-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#06110F" />
          <stop offset="0.45" stopColor="#14343B" />
          <stop offset="1" stopColor="#2D6A6A" />
        </linearGradient>
        <radialGradient id="ce-door">
          <stop offset="0" stopColor={CREAM} />
          <stop offset="0.6" stopColor={GOLD} />
          <stop offset="1" stopColor="#B9852F" />
        </radialGradient>
        <radialGradient id="ce-spill">
          <stop offset="0" stopColor={GOLD} stopOpacity={0.55} />
          <stop offset="1" stopColor={GOLD} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-900} y={-800} width={2900} height={2700} fill="url(#ce-sky)" />
      <Layer depth={0.3} blur={14}>
        {Array.from({length: 9}).map((_, i) => (
          <ellipse key={i} cx={((i * 271 + t * 14) % 1900) - 400} cy={-100 + (i % 4) * 180} rx={380} ry={130} fill={i % 2 ? '#0B1E22' : '#1E4A50'} opacity={0.75} />
        ))}
      </Layer>
      <Lightning t={t} at={lightning} />
      {/* church */}
      <g>
        <rect x={140} y={900} width={800} height={860} fill="#0C1A1E" stroke={INK} strokeWidth={10} />
        {/* side towers */}
        {[220, 860].map((x) => (
          <g key={x}>
            <rect x={x - 90} y={760} width={180} height={1000} fill="#0E2024" stroke={INK} strokeWidth={9} />
            <path d={`M ${x - 100} 770 Q ${x - 100} 600 ${x} 580 Q ${x + 100} 600 ${x + 100} 770 Z`} fill="#10262B" stroke={INK} strokeWidth={9} />
            <Cross x={x} y={570} s={0.8} />
            <path d={`M ${x - 30} 1000 Q ${x} 940 ${x + 30} 1000 L ${x + 30} 1120 L ${x - 30} 1120 Z`} fill={GOLD} opacity={0.35 + 0.1 * Math.sin(t * 2 + x)} stroke={INK} strokeWidth={6} />
          </g>
        ))}
        {/* central dome */}
        <rect x={380} y={620} width={320} height={300} fill="#0F2327" stroke={INK} strokeWidth={9} />
        <path d="M 360 640 Q 360 380 540 350 Q 720 380 720 640 Z" fill="#12292E" stroke={INK} strokeWidth={10} />
        <path d="M 420 600 Q 430 440 540 410" stroke="#244C52" strokeWidth={8} fill="none" opacity={0.6} />
        <circle cx={540} cy={340} r={16} fill="#0A1418" />
        <Cross x={540} y={330} s={1.1} />
        <circle cx={540} cy={760} r={70} fill={GOLD} opacity={0.4 + 0.08 * Math.sin(t * 1.5)} stroke={INK} strokeWidth={8} />
        <path d="M 540 690 L 540 830 M 470 760 L 610 760 M 490 710 L 590 810 M 590 710 L 490 810" stroke={INK} strokeWidth={5} />
        {/* doors */}
        <path d="M 390 1760 L 390 1250 Q 390 1110 540 1100 Q 690 1110 690 1250 L 690 1760 Z" fill="url(#ce-door)" stroke={INK} strokeWidth={10} />
        {inside}
        <path d={`M 390 1760 L 390 1250 Q 390 1110 540 1100 L ${390 + dw} 1110 L ${390 + dw} 1760 Z`} fill="#3A2416" stroke={INK} strokeWidth={8} opacity={door < 1 ? 1 : 0} />
        <path d={`M 690 1760 L 690 1250 Q 690 1110 540 1100 L ${690 - dw} 1110 L ${690 - dw} 1760 Z`} fill="#3A2416" stroke={INK} strokeWidth={8} opacity={door < 1 ? 1 : 0} />
        <rect x={390 + dw - 4} y={1110} width={Math.max(0, 300 - 2 * dw) + 8} height={650} fill="none" />
        <circle cx={540} cy={1500} r={520} fill="url(#ce-spill)" opacity={door} style={{mixBlendMode: 'screen'}} />
      </g>
      {/* steps + plaza */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={300 - i * 50} y={1760 + i * 34} width={480 + i * 100} height={34} fill={i % 2 ? '#0C1C20' : '#10252A'} stroke={INK} strokeWidth={5} />
      ))}
      <path d={`M ${540 - 150 * door} 1760 L ${540 + 150 * door} 1760 L ${540 + 330 * door} 1900 L ${540 - 330 * door} 1900 Z`} fill={GOLD} opacity={0.25 * door} />
      <rect x={-900} y={1896} width={2900} height={700} fill="#081315" />
      <ellipse cx={540} cy={1980} rx={500} ry={50} fill={GOLD} opacity={0.08 * door} />
    </g>
  );
};

/** Silhouettes of the wedding seen through the open doors (tiny, gold-backlit). */
export const DoorWedding: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={470} y={1420} width={140} height={20} fill="#B9852F" opacity={0.6} />
    <Silhouette x={515} y={1700} s={0.3} t={t} hair="long" fill="#FFF3D6" rim="#FFFFFF" />
    <Silhouette x={570} y={1700} s={0.32} t={t} fill="#2A1C12" rim="#FFE2A8" />
  </g>
);

/** Warm golden interior: stained-glass window, floral arch, candles, pews with guests, aisle. */
export const ChurchInterior: React.FC<{t: number; clap?: number}> = ({t, clap = 0}) => (
  <g>
    <defs>
      <linearGradient id="ci-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3A2614" />
        <stop offset="1" stopColor="#7A5428" />
      </linearGradient>
      <radialGradient id="ci-win">
        <stop offset="0" stopColor={CREAM} />
        <stop offset="1" stopColor={GOLD} />
      </radialGradient>
      <radialGradient id="ci-glow">
        <stop offset="0" stopColor={CREAM} stopOpacity={0.7} />
        <stop offset="1" stopColor={GOLD} stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={-900} y={-800} width={2900} height={2900} fill="url(#ci-wall)" />
    {[-160, 1240].map((x) => <rect key={x} x={x - 60} y={-200} width={120} height={1800} fill="#2A1A0E" />)}
    <path d="M 380 1120 L 380 520 Q 380 330 540 300 Q 700 330 700 520 L 700 1120 Z" fill="url(#ci-win)" stroke="#2A1A0E" strokeWidth={16} />
    <path d="M 540 300 L 540 1120 M 380 700 L 700 700 M 380 900 L 700 900" stroke="#B9852F" strokeWidth={8} />
    <circle cx={540} cy={560} r={900} fill="url(#ci-glow)" opacity={0.55} />
    {/* altar + arch of flowers */}
    <rect x={160} y={1200} width={760} height={70} fill="#E9D8B4" stroke={INK} strokeWidth={8} />
    <rect x={120} y={1270} width={840} height={40} fill="#C9B48C" stroke={INK} strokeWidth={8} />
    <path d="M 300 1200 L 300 900 Q 540 700 780 900 L 780 1200" stroke="#F7EEDB" strokeWidth={26} fill="none" />
    {Array.from({length: 14}).map((_, i) => {
      const a = Math.PI * (i / 13);
      return <circle key={i} cx={540 - Math.cos(a) * 240} cy={1000 - Math.sin(a) * 200 + (i % 2) * 10} r={24} fill={i % 3 ? '#FFFFFF' : '#F4C6C8'} stroke={INK} strokeWidth={4} />;
    })}
    {[200, 260, 820, 880].map((x, i) => {
      const f = 1 + 0.15 * Math.sin(t * 13 + i * 2);
      return (
        <g key={x}>
          <rect x={x - 12} y={1080 - i * 0} width={24} height={120} fill="#FFF8EA" stroke={INK} strokeWidth={4} />
          <ellipse cx={x} cy={1066} rx={9 * f} ry={18 * f} fill="#FFB547" />
          <circle cx={x} cy={1060} r={60} fill={GOLD} opacity={0.25} filter="url(#blur14)" />
        </g>
      );
    })}
    {/* aisle */}
    <path d="M 470 1310 L 610 1310 L 900 2100 L 180 2100 Z" fill="#8E2F34" opacity={0.85} />
    <path d="M 470 1310 L 610 1310 L 900 2100 L 180 2100 Z" fill="none" stroke="#F2C97D" strokeWidth={6} opacity={0.5} />
    {/* pews with guests */}
    {[0, 1, 2, 3].map((r) => {
      const y = 1420 + r * 160;
      const s = 0.45 + r * 0.12;
      return (
        <g key={r}>
          {[-1, 1].map((side) =>
            [0, 1, 2].map((k) => {
              const x = 540 + side * (170 + r * 70 + k * (110 + r * 30));
              const c = clap > 0 ? Math.sin(t * 14 + k + r) * 0.5 + 0.5 : 0;
              return <Silhouette key={`${side}${k}`} x={x} y={y + 120 * s} s={s} t={t} hair={(k + r) % 2 ? 'long' : 'short'} fill="#2A1A10" rim="#F2C97D" armTo={clap > 0 ? {x: -side * 30 * c, y: -470 - 40 * c} : undefined} />;
            }),
          )}
          <rect x={-200} y={y + 40 * s} width={560 - r * 0} height={70 * s + 30} fill="#4A2C16" stroke={INK} strokeWidth={6} />
          <rect x={720} y={y + 40 * s} width={560} height={70 * s + 30} fill="#4A2C16" stroke={INK} strokeWidth={6} />
        </g>
      );
    })}
  </g>
);

/** Dream space for the last dance: dark void, gold spotlight cone, reflective floor, drifting sparkles. */
export const DreamSpace: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="dr-cone" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={CREAM} stopOpacity={0.55} />
        <stop offset="1" stopColor={GOLD} stopOpacity={0.05} />
      </linearGradient>
      <radialGradient id="dr-pool">
        <stop offset="0" stopColor={GOLD} stopOpacity={0.6} />
        <stop offset="1" stopColor={GOLD} stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={-900} y={-800} width={2900} height={2900} fill="#0A0806" />
    <path d={`M ${460 + Math.sin(t * 0.4) * 10} -200 L ${620 + Math.sin(t * 0.4) * 10} -200 L 980 1800 L 100 1800 Z`} fill="url(#dr-cone)" filter="url(#blur14)" />
    <ellipse cx={540} cy={1780} rx={520} ry={110} fill="url(#dr-pool)" />
    {Array.from({length: 40}).map((_, i) => {
      const k = (t * 0.05 + i * 0.071) % 1;
      return <circle key={i} cx={200 + ((i * 197) % 680) + Math.sin(t + i) * 20} cy={1700 - k * 1700} r={2 + (i % 3)} fill={CREAM} opacity={Math.sin(k * Math.PI) * 0.8} />;
    })}
  </g>
);
