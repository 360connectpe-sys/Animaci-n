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
      {/* stone courses + glowing lancet windows on the facade */}
      <g opacity={0.35}>
        {Array.from({length: 22}).map((_, i) => (
          <path key={i} d={`M 140 ${930 + i * 38} L 940 ${930 + i * 38}`} stroke="#061012" strokeWidth={3} />
        ))}
        {Array.from({length: 22}).map((_, i) =>
          [0, 1, 2, 3, 4, 5, 6, 7].map((k) => <path key={`${i}-${k}`} d={`M ${160 + k * 100 + (i % 2) * 50} ${930 + i * 38} l 0 38`} stroke="#061012" strokeWidth={2} />),
        )}
      </g>
      {[300, 780].map((x) => (
        <g key={x}>
          <path d={`M ${x - 34} 1420 L ${x - 34} 1270 Q ${x} 1210 ${x + 34} 1270 L ${x + 34} 1420 Z`} fill={GOLD} opacity={0.55 + 0.1 * Math.sin(t * 1.7 + x)} stroke={INK} strokeWidth={7} />
          <path d={`M ${x} 1240 L ${x} 1420 M ${x - 34} 1330 L ${x + 34} 1330`} stroke={INK} strokeWidth={4} />
          <ellipse cx={x} cy={1340} rx={90} ry={130} fill={GOLD} opacity={0.12} filter="url(#blur14)" />
        </g>
      ))}
      {/* door moulding + flower garland + ribbons */}
      <path d="M 372 1760 L 372 1250 Q 372 1090 540 1080 Q 708 1090 708 1250 L 708 1760" stroke="#1C3238" strokeWidth={20} fill="none" />
      {Array.from({length: 17}).map((_, i) => {
        const a = Math.PI * (i / 16);
        const gx = 540 - Math.cos(a) * 168;
        const gy = 1250 - Math.sin(a) * 160;
        return <circle key={i} cx={gx} cy={gy} r={17} fill={i % 3 === 1 ? '#F4C6C8' : '#FFFFFF'} stroke={INK} strokeWidth={3} />;
      })}
      {[-1, 1].map((sd) => (
        <path key={sd} d={`M ${540 + sd * 168} 1250 q ${sd * 14} 60 ${sd * -6 + Math.sin(t * 2 + sd) * 8} 160`} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.85} />
      ))}
      {/* lanterns beside the doors */}
      {[330, 750].map((x, i) => {
        const f = 1 + 0.08 * Math.sin(t * 11 + i * 3);
        return (
          <g key={x}>
            <circle cx={x} cy={1300} r={110 * f} fill={GOLD} opacity={0.22} filter="url(#blur14)" />
            <path d={`M ${x - 18} 1270 L ${x + 18} 1270 L ${x + 14} 1330 L ${x - 14} 1330 Z`} fill="#FFE2A8" stroke={INK} strokeWidth={5} />
            <path d={`M ${x - 24} 1270 L ${x + 24} 1270 L ${x} 1246 Z`} fill="#0A1418" stroke={INK} strokeWidth={4} />
            <ellipse cx={x} cy={1305} rx={5 * f} ry={10 * f} fill="#FFB547" />
          </g>
        );
      })}
      {/* steps + plaza */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={300 - i * 50} y={1760 + i * 34} width={480 + i * 100} height={34} fill={i % 2 ? '#0C1C20' : '#10252A'} stroke={INK} strokeWidth={5} />
      ))}
      <path d={`M ${540 - 150 * door} 1760 L ${540 + 150 * door} 1760 L ${540 + 330 * door} 1900 L ${540 - 330 * door} 1900 Z`} fill={GOLD} opacity={0.25 * door} />
      <rect x={-900} y={1896} width={2900} height={700} fill="#081315" />
      <ellipse cx={540} cy={1980} rx={500} ry={50} fill={GOLD} opacity={0.08 * door} />
      {/* volumetric light from the doors, puddles, flowers, fence, trees, wedding car, ground fog */}
      <g style={{mixBlendMode: 'screen'}} opacity={door}>
        {[-2, -1, 0, 1, 2].map((k) => (
          <path key={k} d={`M ${540 + k * 40} 1300 L ${540 + k * 60 + 60} 1300 L ${540 + k * 260 + 140 + Math.sin(t * 0.7 + k) * 20} 2300 L ${540 + k * 260 - 60 + Math.sin(t * 0.7 + k) * 20} 2300 Z`} fill={GOLD} opacity={0.07 + 0.03 * Math.sin(t * 1.3 + k * 2)} filter="url(#blur14)" />
        ))}
      </g>
      {[[320, 2010, 160], [820, 2060, 200], [520, 2140, 240]].map(([cx, cy, rx], i) => (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={rx * 0.16} fill="#0F2A2E" />
          <ellipse cx={cx} cy={cy} rx={rx * 0.6} ry={rx * 0.06} fill={GOLD} opacity={0.35 * door} filter="url(#blur4)" />
          <ellipse cx={cx + Math.sin(t * 2 + i) * 20} cy={cy} rx={20 + ((t * 30 + i * 13) % 60)} ry={4 + ((t * 6 + i) % 10)} fill="none" stroke="#9FE3DC" strokeWidth={2} opacity={0.5 - ((t * 0.5 + i * 0.3) % 1) * 0.5} />
        </g>
      ))}
      {[250, 830].map((x) => (
        <g key={x}>
          <rect x={x - 40} y={1730} width={80} height={60} rx={8} fill="#1C2A2C" stroke={INK} strokeWidth={5} />
          {[-24, 0, 24, -12, 12].map((dx, i) => <circle key={i} cx={x + dx} cy={1720 - (i > 2 ? 26 : 0)} r={18} fill={i % 2 ? '#FFFFFF' : '#F4C6C8'} stroke={INK} strokeWidth={3} />)}
        </g>
      ))}
      <g>
        {Array.from({length: 30}).map((_, i) => {
          const x = -520 + i * 70;
          if (x > 40 && x < 1040) return null;
          return <path key={i} d={`M ${x} 1990 L ${x} 1830 M ${x - 8} 1840 L ${x} 1818 L ${x + 8} 1840`} stroke="#050A0B" strokeWidth={8} fill="none" />;
        })}
        <path d="M -540 1870 L 40 1870 M 1040 1870 L 1620 1870 M -540 1950 L 40 1950 M 1040 1950 L 1620 1950" stroke="#050A0B" strokeWidth={9} />
      </g>
      {[[-90, 1.15], [1190, 1.25]].map(([x, sc], i) => (
        <g key={i} transform={`translate(${x} 1990) scale(${sc}) rotate(${Math.sin(t * 0.8 + i) * 1.5})`}>
          <path d="M 0 0 L -6 -520 M -4 -300 L -120 -470 M -4 -360 L 110 -540 M -70 -400 L -150 -440 M 60 -470 L 140 -480 M -5 -450 L -40 -640 M -40 -560 L 10 -660" stroke="#03080A" strokeWidth={18} strokeLinecap="round" fill="none" />
        </g>
      ))}
      <g transform="translate(1080 1930)">
        <path d="M -40 0 L -20 -90 Q 40 -170 170 -170 L 330 -170 Q 420 -160 460 -90 L 520 -80 L 520 0 Z" fill="#E9EFEF" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <path d="M 40 -100 Q 80 -150 170 -152 L 240 -152 L 240 -100 Z M 260 -152 L 330 -152 Q 390 -140 420 -100 L 260 -100 Z" fill="#20393E" stroke={INK} strokeWidth={5} />
        <path d="M -30 -60 Q 200 -30 520 -60" stroke="#F2C97D" strokeWidth={10} fill="none" />
        <circle cx={60} cy={0} r={44} fill="#101416" stroke={INK} strokeWidth={6} />
        <circle cx={420} cy={0} r={44} fill="#101416" stroke={INK} strokeWidth={6} />
        <path d="M -40 -40 L -120 20 M -40 -30 L -100 40" stroke="#BFC7C8" strokeWidth={3} />
        <rect x={-140} y={14} width={24} height={30} rx={4} fill="#9AA3A5" stroke={INK} strokeWidth={3} />
        <rect x={-116} y={34} width={24} height={30} rx={4} fill="#9AA3A5" stroke={INK} strokeWidth={3} />
      </g>
      <g opacity={0.5}>
        {Array.from({length: 5}).map((_, i) => (
          <ellipse key={i} cx={((i * 420 + t * 26) % 2400) - 700} cy={1930 + (i % 2) * 70} rx={520} ry={70} fill="#7FD8D0" opacity={0.08} filter="url(#blur24)" />
        ))}
      </g>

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
    {/* god rays from the window + dust motes */}
    <g style={{mixBlendMode: 'screen'}}>
      {[-1, 0, 1].map((k) => (
        <path key={k} d={`M ${470 + k * 70} 400 L ${600 + k * 70} 400 L ${700 + k * 330} 2100 L ${380 + k * 330} 2100 Z`} fill={CREAM} opacity={0.07 + 0.03 * Math.sin(t * 0.9 + k)} filter="url(#blur14)" />
      ))}
    </g>
    {Array.from({length: 40}).map((_, i) => {
      const k = (t * 0.03 + i * 0.061) % 1;
      return <circle key={i} cx={300 + ((i * 173) % 520) + Math.sin(t * 0.7 + i) * 30} cy={500 + ((i * 97) % 1200) - k * 200} r={2 + (i % 2)} fill={CREAM} opacity={0.6 * Math.sin(k * Math.PI)} />;
    })}
    {/* columns with capitals + floral swags */}
    {[60, 1020].map((x) => (
      <g key={x}>
        <rect x={x - 44} y={300} width={88} height={1100} fill="#5E3E1E" stroke={INK} strokeWidth={6} />
        <rect x={x - 60} y={280} width={120} height={36} fill="#7A5428" stroke={INK} strokeWidth={6} />
        {[0, 1, 2].map((k) => <path key={k} d={`M ${x - 30 + k * 30} 320 L ${x - 30 + k * 30} 1400`} stroke="#3A2614" strokeWidth={4} />)}
      </g>
    ))}
    {[[60, 380], [380, 700], [700, 1020]].map(([a, b], i) => (
      <path key={i} d={`M ${a} 330 Q ${(a + b) / 2} ${430 + Math.sin(t + i) * 6} ${b} 330`} stroke="#FFFFFF" strokeWidth={14} fill="none" strokeDasharray="2 18" strokeLinecap="round" opacity={0.9} />
    ))}
    {/* chandeliers */}
    {[230, 850].map((x, i) => {
      const sw = Math.sin(t * 0.6 + i) * 3;
      return (
        <g key={x} transform={`rotate(${sw} ${x} -200)`}>
          <path d={`M ${x} -200 L ${x} 150`} stroke="#2A1A0E" strokeWidth={5} />
          <circle cx={x} cy={200} r={170} fill={GOLD} opacity={0.22} filter="url(#blur24)" />
          <path d={`M ${x - 90} 200 Q ${x} 260 ${x + 90} 200`} stroke="#B9852F" strokeWidth={8} fill="none" />
          <path d={`M ${x - 60} 160 Q ${x} 200 ${x + 60} 160`} stroke="#B9852F" strokeWidth={6} fill="none" />
          {[-90, -45, 0, 45, 90].map((dx, k) => (
            <g key={k}>
              <rect x={x + dx - 5} y={180 + Math.abs(dx) * 0.2} width={10} height={26} fill="#FFF8EA" />
              <ellipse cx={x + dx} cy={172 + Math.abs(dx) * 0.2} rx={5} ry={9 * (1 + 0.15 * Math.sin(t * 12 + k))} fill="#FFB547" />
            </g>
          ))}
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
          {[360, 720].map((bx) => (
            <g key={bx} transform={`translate(${bx} ${y + 40 * s}) scale(${s * 1.3})`}>
              <path d="M 0 0 L -14 50 M 0 0 L 14 50" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />
              {[-16, 0, 16, -8, 8].map((dx, k) => <circle key={k} cx={dx} cy={k > 2 ? -14 : 0} r={12} fill={k % 2 ? '#F4C6C8' : '#FFFFFF'} stroke={INK} strokeWidth={3} />)}
            </g>
          ))}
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
    <rect x={-900} y={1780} width={2900} height={600} fill="#120D08" />
    {Array.from({length: 9}).map((_, i) => <path key={i} d={`M 540 1780 L ${540 + (i - 4) * 420} 2400`} stroke="#2A1E10" strokeWidth={3} />)}
    <ellipse cx={540} cy={1780} rx={520} ry={110} fill="url(#dr-pool)" />
    <g transform={`rotate(${Math.sin(t * 0.5) * 2} 540 -300)`}>
      <path d="M 540 -300 L 540 330" stroke="#3A2A14" strokeWidth={5} />
      <circle cx={540} cy={400} r={220} fill={GOLD} opacity={0.18} filter="url(#blur24)" />
      {[0, 1, 2].map((r) => <ellipse key={r} cx={540} cy={360 + r * 40} rx={160 - r * 40} ry={26 - r * 6} fill="none" stroke="#C9A24A" strokeWidth={6} />)}
      {Array.from({length: 12}).map((_, i) => {
        const a = (i / 12) * Math.PI * 2 + t * 0.2;
        return <g key={i}><path d={`M ${540 + Math.cos(a) * 150} ${370 + Math.sin(a) * 24} l 0 46`} stroke="#FFF3D6" strokeWidth={3} opacity={0.8} /><circle cx={540 + Math.cos(a) * 150} cy={418 + Math.sin(a) * 24} r={6} fill="#FFF3D6" /></g>;
      })}
    </g>
    {Array.from({length: 14}).map((_, i) => (
      <circle key={`b${i}`} cx={((i * 271) % 1300) - 110} cy={200 + ((i * 173) % 1300)} r={30 + (i % 4) * 16} fill={i % 2 ? GOLD : '#FFF3D6'} opacity={0.08 + 0.05 * Math.sin(t + i)} filter="url(#blur14)" />
    ))}
    {Array.from({length: 24}).map((_, i) => {
      const p = (t * (0.06 + (i % 4) * 0.012) + i * 0.13) % 1;
      const x = ((i * 233) % 1200) - 60 + Math.sin(t + i) * 40;
      const y = p * 1900;
      return <ellipse key={`p${i}`} cx={x} cy={y} rx={10} ry={6} transform={`rotate(${(t * 90 + i * 50) % 360} ${x} ${y})`} fill={i % 3 ? '#C8303F' : '#F4C6C8'} opacity={0.75 * Math.sin(p * Math.PI)} />;
    })}
    {Array.from({length: 40}).map((_, i) => {
      const k = (t * 0.05 + i * 0.071) % 1;
      return <circle key={i} cx={200 + ((i * 197) % 680) + Math.sin(t + i) * 20} cy={1700 - k * 1700} r={2 + (i % 3)} fill={CREAM} opacity={Math.sin(k * Math.PI) * 0.8} />;
    })}
  </g>
);
