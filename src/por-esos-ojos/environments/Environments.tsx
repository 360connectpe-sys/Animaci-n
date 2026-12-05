import React from 'react';
import {Layer, rng} from '../core/camera';
import {PAL} from '../core/theme';

/** City skyline with lit windows that flicker slightly. `t` seconds, `warm` 0..1 amount of gold light. */
export const Skyline: React.FC<{t: number; y: number; seed: number; color: string; scale?: number; lit?: number}> = ({t, y, seed, color, scale = 1, lit = 0.5}) => {
  const r = rng(seed);
  const out: React.ReactNode[] = [];
  let x = -300;
  let i = 0;
  while (x < 1400) {
    const w = (60 + r() * 120) * scale;
    const h = (180 + r() * 520) * scale;
    out.push(<rect key={`b${i}`} x={x} y={y - h} width={w - 6} height={h + 400} fill={color} />);
    for (let wy = y - h + 18 * scale; wy < y - 10; wy += 26 * scale) {
      for (let wx = x + 10 * scale; wx < x + w - 18 * scale; wx += 20 * scale) {
        const v = r();
        if (v < lit * 0.45) {
          const fl = 0.75 + 0.25 * Math.sin(t * (0.6 + v * 3) + v * 40);
          out.push(<rect key={`w${i}-${wx}-${wy}`} x={wx} y={wy} width={8 * scale} height={11 * scale} fill={v < lit * 0.15 ? PAL.amber : '#f6d8a0'} opacity={0.55 * fl} />);
        }
      }
    }
    x += w;
    i++;
  }
  return <g>{out}</g>;
};

/** Scene 1: night apartment room — window over the city, curtains, desk, lamp, phone, headphones. */
export const NightRoom: React.FC<{t: number}> = ({t}) => {
  const sway = Math.sin(t * 0.8) * 6;
  return (
    <>
      <Layer depth={0.25}>
        <rect x={-400} y={-200} width={1900} height={2400} fill="#0b1220" />
        <rect x={150} y={330} width={780} height={760} fill="#132443" />
        <circle cx={760} cy={470} r={160} fill="#2a4a7a" opacity={0.35} />
        <Skyline t={t} y={1080} seed={7} color="#16223a" scale={0.8} lit={0.55} />
        <Skyline t={t} y={1090} seed={19} color="#0f1830" scale={1.1} lit={0.4} />
      </Layer>
      <Layer depth={0.6}>
        {/* wall with the window opening */}
        <path d="M -400 -200 H 1500 V 2200 H -400 Z M 150 330 V 1090 H 930 V 330 Z" fill="#1a2233" fillRule="evenodd" />
        <rect x={150} y={330} width={780} height={760} fill="none" stroke="#2c3648" strokeWidth={22} />
        <rect x={530} y={330} width={18} height={760} fill="#2c3648" />
        <rect x={120} y={1080} width={840} height={34} rx={6} fill="#2f3a4f" />
        {/* curtains */}
        <path d={`M 90 300 Q ${150 + sway} 700 ${110 + sway * 1.4} 1150 L 40 1150 Q 60 700 30 300 Z`} fill="#26344d" />
        <path d={`M 990 300 Q ${930 + sway} 700 ${970 + sway * 1.4} 1150 L 1040 1150 Q 1020 700 1050 300 Z`} fill="#26344d" />
        <rect x={20} y={286} width={1060} height={16} rx={8} fill="#3a4559" />
        {/* floor */}
        <rect x={-400} y={1480} width={1900} height={800} fill="#121826" />
        <rect x={-400} y={1480} width={1900} height={10} fill="#1c2334" />
      </Layer>
      <Layer depth={1}>
        {/* desk with lamp, phone and headphones case */}
        <rect x={620} y={1250} width={420} height={26} rx={6} fill="#5a3d2a" />
        <rect x={640} y={1276} width={16} height={210} fill="#3e2a1d" />
        <rect x={1000} y={1276} width={16} height={210} fill="#3e2a1d" />
        <path d="M 900 1250 L 920 1120 L 880 1110" stroke="#2a2d36" strokeWidth={8} fill="none" />
        <path d="M 840 1100 L 920 1090 L 940 1130 L 830 1140 Z" fill="#2f3340" />
        <circle cx={885} cy={1140} r={220} fill="url(#lampGlow)" style={{mixBlendMode: 'screen'}} />
        <rect x={700} y={1238} width={70} height={14} rx={4} fill="#11131a" />
        {/* chair */}
        <rect x={330} y={1346} width={230} height={22} rx={8} fill="#2c2f38" />
        <rect x={345} y={1366} width={14} height={122} fill="#20232b" />
        <rect x={532} y={1366} width={14} height={122} fill="#20232b" />
      </Layer>
    </>
  );
};

export const NightRoomFront: React.FC = () => (
  <Layer depth={1.6} blur={14}>
    <rect x={-200} y={1660} width={900} height={120} rx={20} fill="#3a2a1f" />
    <rect x={120} y={1540} width={130} height={150} rx={18} fill="#d9d2c4" />
    <ellipse cx={185} cy={1545} rx={65} ry={16} fill="#5a3b25" />
  </Layer>
);

/** Scene 2: small humble room — worn cement walls, bulb, bed, old table with coins, backpack. */
export const HumbleRoom: React.FC<{t: number}> = ({t}) => {
  const swing = Math.sin(t * 0.9) * 1.5;
  return (
    <>
      <Layer depth={0.5}>
        <rect x={-400} y={-200} width={1900} height={2400} fill="#4a4540" />
        <rect x={-400} y={-200} width={1900} height={2400} filter="url(#concrete)" />
        {/* cracks and stains */}
        <path d="M 120 500 l 40 60 l -20 50 l 30 70" stroke="#2f2b27" strokeWidth={3} fill="none" opacity={0.6} />
        <ellipse cx={820} cy={760} rx={120} ry={60} fill="#3b3631" opacity={0.5} />
        {/* small window with cold light */}
        <rect x={680} y={520} width={220} height={200} fill="#9fb6c8" />
        <rect x={680} y={520} width={220} height={200} fill="none" stroke="#2e2a26" strokeWidth={14} />
        <rect x={784} y={520} width={12} height={200} fill="#2e2a26" />
        <polygon points="680,720 900,720 980,1500 520,1500" fill="#cfe2f2" opacity={0.08} />
        {/* bed */}
        <rect x={-120} y={1180} width={520} height={120} rx={14} fill="#5d5650" />
        <rect x={-120} y={1150} width={520} height={50} rx={18} fill="#8c8479" />
        <rect x={-100} y={1120} width={150} height={50} rx={20} fill="#b7aea0" />
        {/* floor */}
        <rect x={-400} y={1490} width={1900} height={800} fill="#3a3530" />
      </Layer>
      <Layer depth={1}>
        {/* hanging bulb */}
        <g transform={`rotate(${swing} 560 -100)`}>
          <line x1={560} y1={-100} x2={560} y2={360} stroke="#1e1b18" strokeWidth={4} />
          <circle cx={560} cy={380} r={22} fill="#ffe1a0" />
          <circle cx={560} cy={380} r={260} fill="url(#bulbGlow)" style={{mixBlendMode: 'screen'}} />
        </g>
        {/* old table with coins, folded clothes and a used backpack */}
        <rect x={430} y={1220} width={520} height={28} rx={4} fill="#6b4c33" />
        <rect x={450} y={1248} width={18} height={250} fill="#4b3424" />
        <rect x={912} y={1248} width={18} height={250} fill="#4b3424" />
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse key={i} cx={590 + i * 26} cy={1214 - (i % 2) * 3} rx={13} ry={5} fill={PAL.gold} stroke="#6b5326" strokeWidth={2} />
        ))}
        <rect x={820} y={1176} width={110} height={44} rx={6} fill="#6f7680" />
        <rect x={826} y={1160} width={98} height={18} rx={6} fill="#8a9099" />
        <path d="M -60 1400 q 20 -110 110 -110 q 90 0 100 110 z" fill="#3c4a3a" stroke="#1f251e" strokeWidth={5} />
      </Layer>
    </>
  );
};

export const HumbleFront: React.FC = () => (
  <Layer depth={1.6} blur={14}>
    <rect x={980} y={-200} width={160} height={2400} fill="#2a2420" />
    <rect x={-160} y={1620} width={300} height={40} rx={8} fill="#5a3f2b" />
  </Layer>
);

/** Scene 3/4: luxury apartment. `warmth` 1 = golden evening, 0 = cold night (lights off, desaturated). */
export const LuxuryApartment: React.FC<{t: number; warmth: number}> = ({t, warmth}) => (
  <>
    <Layer depth={0.2}>
      <rect x={-400} y={-200} width={1900} height={2400} fill="#0b1324" />
      <Skyline t={t} y={1150} seed={31} color="#121c33" scale={0.7} lit={0.7} />
      <Skyline t={t} y={1170} seed={47} color="#0d1528" scale={1.0} lit={0.5} />
    </Layer>
    <Layer depth={0.55}>
      {/* floor-to-ceiling windows: mullions and frame */}
      {[-60, 260, 580, 900].map((x) => (
        <rect key={x} x={x} y={180} width={14} height={1110} fill="#1c2433" />
      ))}
      <rect x={-200} y={160} width={1500} height={30} fill="#1c2433" />
      <rect x={-400} y={1290} width={1900} height={1000} fill={warmth > 0.5 ? '#2a2420' : '#141a26'} />
      <rect x={-400} y={1290} width={1900} height={1000} fill="#2e2418" opacity={warmth * 0.6} />
      {/* floor reflection of the city */}
      <rect x={-400} y={1300} width={1900} height={260} fill="#2a3a5c" opacity={0.18} />
    </Layer>
    <Layer depth={1}>
      {/* wide sofa */}
      <rect x={140} y={1250} width={800} height={150} rx={40} fill={warmth > 0.5 ? '#4a3b33' : '#2a2d36'} />
      <rect x={140} y={1150} width={800} height={130} rx={50} fill={warmth > 0.5 ? '#5a473c' : '#323641'} />
      <rect x={100} y={1190} width={90} height={210} rx={40} fill={warmth > 0.5 ? '#5a473c' : '#323641'} />
      <rect x={890} y={1190} width={90} height={210} rx={40} fill={warmth > 0.5 ? '#5a473c' : '#323641'} />
      {/* glass table with car keys and watch */}
      <rect x={300} y={1500} width={480} height={18} rx={6} fill="#9fb4c8" opacity={0.35} />
      <rect x={330} y={1518} width={10} height={90} fill="#8a96a6" opacity={0.6} />
      <rect x={740} y={1518} width={10} height={90} fill="#8a96a6" opacity={0.6} />
      <rect x={430} y={1488} width={40} height={14} rx={4} fill="#1a1c22" />
      <circle cx={600} cy={1494} r={12} fill="none" stroke={PAL.gold} strokeWidth={4} />
      {/* small side lamp */}
      <rect x={1000} y={1060} width={10} height={330} fill="#2a2d36" />
      <path d="M 960 1060 L 1050 1060 L 1030 1010 L 980 1010 Z" fill="#e9d5b0" />
      <circle cx={1005} cy={1050} r={200} fill="url(#lampGlow)" style={{mixBlendMode: 'screen'}} opacity={0.55 + 0.45 * warmth} />
    </Layer>
    {/* golden evening wash fades out as the room turns cold */}
    <rect x={-400} y={-200} width={1900} height={2400} fill={PAL.amber} opacity={0.16 * warmth} style={{mixBlendMode: 'screen'}} />
    <rect x={-400} y={-200} width={1900} height={2400} fill="#0d1a33" opacity={0.28 * (1 - warmth)} style={{mixBlendMode: 'multiply'}} />
  </>
);

/** Scene 5: urban park at sunset — stone path, trees, bench, lamps, leaves, golden sky. */
export const SunsetPark: React.FC<{t: number}> = ({t}) => {
  const r = rng(5);
  const leaves = Array.from({length: 26}, () => ({x: r() * 1300 - 100, y: r() * 1700, s: 0.6 + r() * 0.8, p: r() * 6}));
  return (
    <>
      <Layer depth={0.15}>
        <rect x={-400} y={-200} width={1900} height={2400} fill="url(#sunsetSky)" />
        <circle cx={700} cy={900} r={140} fill="#ffe0a3" />
        <circle cx={700} cy={900} r={520} fill="url(#sunGlow)" style={{mixBlendMode: 'screen'}} />
      </Layer>
      <Layer depth={0.35}>
        <Skyline t={t} y={1080} seed={63} color="#7a5a5a" scale={0.6} lit={0.2} />
        {Array.from({length: 7}, (_, i) => (
          <circle key={i} cx={-100 + i * 220} cy={1030 - (i % 2) * 40} r={150} fill="#5a4a3e" opacity={0.9} />
        ))}
      </Layer>
      <Layer depth={0.7}>
        <rect x={-400} y={1060} width={1900} height={1200} fill="#5b6b3c" />
        <path d="M 360 2200 Q 520 1400 560 1080 L 640 1080 Q 760 1400 980 2200 Z" fill="#b89a74" />
        {[1180, 1300, 1460, 1680, 1960].map((y, i) => (
          <path key={y} d={`M ${560 - (y - 1080) * 0.25} ${y} Q 600 ${y + 8} ${640 + (y - 1080) * 0.4} ${y}`} stroke="#8c7356" strokeWidth={3 + i} fill="none" />
        ))}
        {/* lamps */}
        {[60, 1000].map((x) => (
          <g key={x}>
            <rect x={x} y={700} width={12} height={560} fill="#2c2a2a" />
            <circle cx={x + 6} cy={700} r={20} fill="#ffe2a8" />
            <circle cx={x + 6} cy={700} r={120} fill="url(#lampGlow)" style={{mixBlendMode: 'screen'}} opacity={0.6} />
          </g>
        ))}
      </Layer>
      <Layer depth={1}>
        {/* bench */}
        <rect x={180} y={1330} width={720} height={26} rx={8} fill="#7b5236" stroke="#2e1f14" strokeWidth={4} />
        <rect x={180} y={1190} width={720} height={22} rx={8} fill="#7b5236" stroke="#2e1f14" strokeWidth={4} />
        <rect x={180} y={1240} width={720} height={22} rx={8} fill="#7b5236" stroke="#2e1f14" strokeWidth={4} />
        {[220, 860].map((x) => (
          <rect key={x} x={x} y={1356} width={16} height={140} fill="#2e2a28" />
        ))}
      </Layer>
      {/* drifting leaves */}
      <Layer depth={1.1}>
        {leaves.map((l, i) => {
          const x = l.x + ((t * 40 * l.s) % 1300);
          const y = l.y + Math.sin(t * 1.5 + l.p) * 30 + t * 18;
          return <ellipse key={i} cx={((x + 100) % 1300) - 100} cy={y % 1900} rx={10 * l.s} ry={5 * l.s} fill={i % 3 ? '#d98a3a' : '#e7b65c'} opacity={0.8} transform={`rotate(${t * 60 + i * 30} ${x} ${y})`} />;
        })}
      </Layer>
    </>
  );
};

export const ParkFront: React.FC = () => (
  <Layer depth={1.7} blur={14}>
    {[0, 1, 2, 3].map((i) => (
      <ellipse key={i} cx={-40 + i * 90} cy={1780 - i * 30} rx={120} ry={60} fill="#6b5a2e" opacity={0.9} />
    ))}
    <ellipse cx={1050} cy={300} rx={160} ry={90} fill="#7a5a2e" opacity={0.8} />
  </Layer>
);

/** Gradients used by the environments. */
export const EnvDefs: React.FC = () => (
  <defs>
    <radialGradient id="lampGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#ffd59a" stopOpacity={0.75} />
      <stop offset="1" stopColor="#ffd59a" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="bulbGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#ffd890" stopOpacity={0.6} />
      <stop offset="1" stopColor="#ffd890" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="sunsetSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#2b2a4a" />
      <stop offset="0.35" stopColor="#8a4f5c" />
      <stop offset="0.6" stopColor="#e08a56" />
      <stop offset="0.8" stopColor="#f3c27a" />
    </linearGradient>
    <radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#fff0c8" stopOpacity={0.8} />
      <stop offset="1" stopColor="#ffb870" stopOpacity={0} />
    </radialGradient>
  </defs>
);
