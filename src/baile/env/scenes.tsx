import React from 'react';
import {Layer, rng} from '../../por-esos-ojos/core/camera';
import {City, LampLight, Plaster, RainStreaks, WoodFloor} from '../../por-esos-ojos/environments/kit';
import {Particles} from '../../por-esos-ojos/environments/More';
import {BAILE} from '../core/palette';

const C = BAILE;

/** Defs used by every baile background (gradients are namespaced with `b-`). */
export const BaileDefs: React.FC = () => (
  <defs>
    <linearGradient id="b-dusk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#1c2a3f" />
      <stop offset="0.55" stopColor="#b5714e" />
      <stop offset="0.85" stopColor="#e6b77a" />
      <stop offset="1" stopColor="#f1d9af" />
    </linearGradient>
    <linearGradient id="b-dawn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#182638" />
      <stop offset="0.6" stopColor="#7d6d7a" />
      <stop offset="1" stopColor="#f1d9af" />
    </linearGradient>
    <linearGradient id="b-sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#3b6b6a" />
      <stop offset="1" stopColor="#172d26" />
    </linearGradient>
    <linearGradient id="b-blinds" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#0c1a16" />
      <stop offset="1" stopColor="#1c3a2e" />
    </linearGradient>
    <radialGradient id="b-warm" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#f5d08a" stopOpacity={0.9} />
      <stop offset="1" stopColor="#f5d08a" stopOpacity={0} />
    </radialGradient>
    <filter id="b-blur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation={12} />
    </filter>
    <filter id="b-fabric" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves={2} seed={4} />
      <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.16 0" />
    </filter>
  </defs>
);

/* ---------- 01 Sala vintage nocturna ---------- */
export const Scene01Room: React.FC<{t: number}> = ({t}) => (
  <>
    <Layer depth={0.5}>
      <Plaster x={-300} y={-300} w={1700} h={1700} base={C.greenDark} seed={21} peel={0.5} />
      {/* wainscot */}
      <rect x={-300} y={1080} width={1700} height={360} fill="#1f3a2f" />
      {Array.from({length: 9}, (_, i) => (
        <rect key={i} x={-300 + i * 180} y={1100} width={150} height={320} fill="none" stroke="#2c4a3c" strokeWidth={4} />
      ))}
      {/* window with slatted blinds, outside: night vegetation */}
      <rect x={70} y={340} width={340} height={560} fill="url(#b-blinds)" />
      {Array.from({length: 22}, (_, i) => (
        <rect key={i} x={70} y={340 + i * 26} width={340} height={14} fill={i % 2 ? '#2a4a3c' : '#223d32'} opacity={0.9} />
      ))}
      <path d="M 150 900 Q 180 700 230 640 Q 260 760 300 900 Z" fill="#0b1712" />
      <path d="M 300 900 Q 330 760 380 700 Q 370 820 360 900 Z" fill="#0b1712" />
      <rect x={60} y={330} width={360} height={18} fill="#4a3424" />
      <rect x={60} y={900} width={360} height={24} fill="#4a3424" />
    </Layer>
    <Layer depth={0.8}>
      {/* sideboard and record player */}
      <rect x={180} y={1190} width={680} height={230} fill="#4a3424" stroke="#1d130d" strokeWidth={4} />
      <rect x={180} y={1190} width={680} height={14} fill="#6b4a33" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={200 + i * 220} y={1220} width={200} height={190} fill="none" stroke="#2f1f15" strokeWidth={4} />
      ))}
      <rect x={300} y={1040} width={380} height={150} rx={8} fill="#5a3f2b" stroke="#1d130d" strokeWidth={5} />
      <rect x={316} y={1054} width={348} height={122} rx={4} fill="#2a1c12" />
      <circle cx={470} cy={1115} r={70} fill="#0b0b0d" stroke="#2a2a2e" strokeWidth={3} />
      {[30, 42, 54, 62].map((r) => (
        <circle key={r} cx={470} cy={1115} r={r} fill="none" stroke="#24242a" strokeWidth={1.5} />
      ))}
      <circle cx={470} cy={1115} r={12} fill={C.gold} />
      <path d="M 560 1060 L 600 1060 L 596 1140" stroke="#c8c8c8" strokeWidth={6} fill="none" strokeLinecap="round" />
      <rect x={560} y={1140} width={44} height={20} rx={4} fill="#1d130d" />
      {/* stacked records on the side */}
      {Array.from({length: 7}, (_, i) => (
        <g key={i}>
          <ellipse cx={940} cy={1372 - i * 16} rx={70} ry={14} fill="#121212" stroke="#2a2a2a" strokeWidth={2} />
          <ellipse cx={940} cy={1369 - i * 16} rx={22} ry={5} fill={i % 2 ? C.terra : C.gold} />
        </g>
      ))}
      <rect x={880} y={1400} width={130} height={18} fill="#4a3424" />
      {/* books, cups */}
      <rect x={720} y={1170} width={60} height={20} fill="#7a3a2a" />
      <rect x={724} y={1150} width={52} height={20} fill="#2f5a4a" />
      <rect x={660} y={1186} width={70} height={6} fill="#c09060" />
      {/* lamp in amber, with light on the wall and the sideboard */}
      <path d="M 880 1280 L 880 900" stroke="#2a1c12" strokeWidth={8} />
      <path d="M 840 920 L 920 920 L 900 860 L 860 860 Z" fill={C.gold} />
      <LampLight x={880} y={905} r={520} color="#f5c77a" strength={0.85} poolY={1250} poolW={320} />
      {/* floor */}
      <WoodFloor y0={1440} y1={2000} vx={540} vy={900} color="#2a1d14" line="#120b07" />
      <ellipse cx={520} cy={1560} rx={420} ry={55} fill="#000" opacity={0.25} filter="url(#b-blur)" />
    </Layer>
    <Layer depth={1.4}>
      {/* blurred plant in the foreground */}
      <g filter="url(#b-blur)" opacity={0.9}>
        <rect x={-260} y={1620} width={300} height={320} rx={24} fill="#2f2118" />
        {Array.from({length: 9}, (_, i) => (
          <ellipse key={i} cx={-160 + Math.cos(i * 1.2) * 130} cy={1560 - i * 26} rx={92} ry={36} fill={i % 2 ? '#2f5a3a' : '#3f6e4a'} transform={`rotate(${-40 + i * 12} ${-160} ${1600 - i * 26})`} />
        ))}
      </g>
    </Layer>
    <Particles t={t} cx={470} cy={1000} w={520} h={300} n={18} spread={0} seed={7} color="#f5d08a" opacity={0.35} />
  </>
);

/* ---------- 02 Calle puertorriqueña al atardecer ---------- */
export const Scene02Street: React.FC<{t: number}> = ({t}) => {
  const facades = [
    {x: -120, w: 250, h: 780, c: C.cream},
    {x: 140, w: 230, h: 720, c: C.terra},
    {x: 380, w: 260, h: 820, c: C.green},
    {x: 650, w: 230, h: 760, c: C.gold},
    {x: 890, w: 280, h: 800, c: '#e8c9a0'},
  ];
  return (
    <>
      <Layer depth={0.1}>
        <rect x={-600} y={-300} width={2300} height={2400} fill="url(#b-dusk)" />
        <circle cx={760} cy={1020} r={70} fill="#fff1cc" />
      </Layer>
      <Layer depth={0.5}>
        {facades.map((f, i) => (
          <g key={i}>
            <rect x={f.x} y={1280 - f.h} width={f.w} height={f.h + 260} fill={f.c} />
            <rect x={f.x} y={1280 - f.h} width={f.w} height={f.h + 260} filter="url(#b-fabric)" />
            <rect x={f.x + f.w - 26} y={1280 - f.h} width={26} height={f.h + 260} fill="#000" opacity={0.12} />
            {[0, 1].map((r) =>
              [0, 1].map((c) => {
                const wx = f.x + 36 + c * 100;
                const wy = 1280 - f.h + 90 + r * 210;
                return (
                  <g key={`${r}${c}`}>
                    <rect x={wx} y={wy} width={70} height={120} fill="#2a2420" />
                    <rect x={wx - 10} y={wy - 6} width={90} height={12} fill="#2f5a3a" />
                    <rect x={wx - 14} y={wy + 120} width={98} height={18} fill="#3b2d24" />
                    <rect x={wx - 10} y={wy} width={20} height={120} fill={C.green} opacity={0.8} />
                    {Array.from({length: 6}, (_, k) => (
                      <rect key={k} x={wx - 8 + k * 14} y={wy + 124} width={6} height={20} fill="#2a1c12" />
                    ))}
                  </g>
                );
              }),
            )}
            {/* iron balcony */}
            <rect x={f.x + 20} y={1280 - f.h + 320} width={f.w - 40} height={14} fill="#1d2a24" />
            {Array.from({length: 11}, (_, k) => (
              <rect key={k} x={f.x + 24 + k * ((f.w - 48) / 10)} y={1280 - f.h + 334} width={5} height={70} fill="#1d2a24" />
            ))}
            {/* plants on the balcony */}
            <ellipse cx={f.x + 60} cy={1280 - f.h + 300} rx={34} ry={22} fill="#2f6b3c" />
            <ellipse cx={f.x + f.w - 60} cy={1280 - f.h + 300} rx={30} ry={20} fill="#3f7a46" />
          </g>
        ))}
        {/* cables and a lamp post */}
        <path d="M -600 420 Q 300 540 1500 380" stroke="#1d1a18" strokeWidth={3} fill="none" />
        <path d="M -600 440 Q 300 560 1500 400" stroke="#1d1a18" strokeWidth={3} fill="none" />
      </Layer>
      <Layer depth={0.85}>
        {/* cobblestone street in perspective */}
        <path d="M -600 1290 L 1700 1290 L 1700 2300 L -600 2300 Z" fill="#4a3d36" />
        {Array.from({length: 22}, (_, i) => (
          <line key={i} x1={540 + (i - 11) * 70} y1={1290} x2={540 + (i - 11) * 400} y2={2300} stroke="#2a221e" strokeWidth={3} opacity={0.6} />
        ))}
        {Array.from({length: 14}, (_, i) => {
          const k = Math.pow((i + 1) / 15, 1.8);
          const y = 1290 + k * 1010;
          return <line key={i} x1={-600} y1={y} x2={1700} y2={y} stroke="#2a221e" strokeWidth={2 + k * 4} opacity={0.5} />;
        })}
        {/* sidewalk */}
        <rect x={-600} y={1260} width={2300} height={40} fill="#8a7a6c" />
        <rect x={-600} y={1296} width={2300} height={10} fill="#2a221e" opacity={0.5} />
        {/* lamp post with a warm light */}
        <rect x={930} y={820} width={12} height={650} fill="#1d1a18" />
        <path d="M 930 830 Q 980 780 1010 800" stroke="#1d1a18" strokeWidth={8} fill="none" />
        <ellipse cx={1010} cy={808} rx={18} ry={8} fill="#ffe2a3" />
        <LampLight x={1010} y={810} r={380} color="#f5c77a" strength={0.7} poolY={1550} poolW={300} />
      </Layer>
      <Layer depth={1.5}>
        <g filter="url(#b-blur)" opacity={0.85}>
          <rect x={1400} y={1500} width={200} height={600} fill="#2f2118" />
          <ellipse cx={1520} cy={1420} rx={150} ry={120} fill="#2f5a3a" />
        </g>
      </Layer>
    </>
  );
};

/* ---------- 03 Apartamento pequeño, noche lluviosa ---------- */
export const Scene03Apartment: React.FC<{t: number}> = ({t}) => (
  <>
    <Layer depth={0.3}>
      <rect x={-300} y={-300} width={1700} height={2400} fill={C.nightBlue} />
      <Plaster x={-300} y={-300} w={1700} h={1900} base={C.nightBlue} seed={31} peel={0.4} />
      {/* big window with city glimpsed through the rain */}
      <rect x={250} y={280} width={560} height={740} fill="#0f1b2d" />
      <City t={t} y={1020} seed={44} scale={0.4} color="#1d2c48" lit={0.5} warm={0.4} />
      <RainStreaks t={t} x={250} y={280} w={560} h={740} n={90} seed={6} opacity={0.5} />
      <rect x={250} y={280} width={560} height={740} fill="none" stroke="#2a3a52" strokeWidth={20} />
      <rect x={520} y={280} width={16} height={740} fill="#2a3a52" />
    </Layer>
    <Layer depth={0.7}>
      {/* curtains in green */}
      <path d="M 170 260 Q 230 640 180 1080 L 290 1080 Q 260 640 320 260 Z" fill={C.green} />
      <path d="M 850 260 Q 800 640 860 1080 L 760 1080 Q 800 640 730 260 Z" fill={C.green} />
      <path d="M 150 250 H 350 V 280 H 150 Z" fill="#2a3a52" />
      <path d="M 730 250 H 880 V 280 H 730 Z" fill="#2a3a52" />
      {/* framed photos on the wall */}
      {[[60, 440, 150, 180], [1050, 460, 120, 150]].map(([x, y, w, h], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} fill="#e8d7b8" stroke="#2a1c12" strokeWidth={8} />
          <rect x={x + 14} y={y + 14} width={w - 28} height={h - 40} fill="#5a4a3e" />
          <circle cx={x + w / 2} cy={y + h * 0.4} r={18} fill="#c79a6e" />
        </g>
      ))}
    </Layer>
    <Layer depth={1}>
      {/* sofa with fabric cushions */}
      <rect x={-40} y={1200} width={780} height={180} rx={36} fill="#2c4a3a" stroke="#0e1a14" strokeWidth={5} />
      <rect x={-40} y={1150} width={780} height={120} rx={44} fill={C.green} stroke="#0e1a14" strokeWidth={5} />
      <rect x={-100} y={1190} width={100} height={230} rx={40} fill="#2c4a3a" stroke="#0e1a14" strokeWidth={5} />
      <rect x={700} y={1190} width={100} height={230} rx={40} fill="#2c4a3a" stroke="#0e1a14" strokeWidth={5} />
      <rect x={60} y={1170} width={150} height={110} rx={20} fill={C.cream} stroke="#0e1a14" strokeWidth={4} transform="rotate(-6 135 1225)" />
      <rect x={430} y={1170} width={150} height={110} rx={20} fill={C.terra} stroke="#0e1a14" strokeWidth={4} transform="rotate(5 505 1225)" />
      <rect x={-40} y={1200} width={780} height={180} rx={36} filter="url(#b-fabric)" />
      {/* side table with cup and photos */}
      <rect x={760} y={1300} width={260} height={24} rx={4} fill="#4a3424" stroke="#1d130d" strokeWidth={4} />
      <rect x={780} y={1324} width={14} height={260} fill="#3a2a1e" />
      <rect x={990} y={1324} width={14} height={260} fill="#3a2a1e" />
      <rect x={820} y={1210} width={90} height={90} fill="#e8d7b8" stroke="#2a1c12" strokeWidth={5} />
      <rect x={910} y={1240} width={56} height={60} rx={6} fill="#f1f1f1" stroke="#2a1c12" strokeWidth={3} />
      <path d="M 800 1300 q -12 -36 0 -48 h 40 q 12 12 0 48 z" fill="#f2efe8" stroke="#2a1c12" strokeWidth={3} />
      {/* switched-off floor lamp */}
      <rect x={1020} y={860} width={10} height={560} fill="#1d1a18" />
      <path d="M 980 840 L 1080 840 L 1060 790 L 1000 790 Z" fill="#2a2420" stroke="#0e1a14" strokeWidth={3} />
      <WoodFloor y0={1480} y1={2100} vx={540} vy={900} color="#2a2420" line="#120e0b" />
      {/* soft cool light from the window onto the floor */}
      <polygon points="250,1020 810,1020 1060,1700 -20,1700" fill="#9db6dd" opacity={0.08} />
    </Layer>
    <Layer depth={1.5}>
      {/* door frame in the foreground, out of focus */}
      <g filter="url(#b-blur)">
        <rect x={-240} y={-100} width={330} height={2300} fill="#120e0b" />
        <rect x={-210} y={-100} width={24} height={2300} fill="#2a2018" />
      </g>
    </Layer>
    <RainStreaks t={t} x={-200} y={-100} w={1400} h={2200} n={22} seed={9} opacity={0.2} />
  </>
);

/* ---------- 04 Salón de salsa vintage ---------- */
export const Scene04Salon: React.FC<{t: number; empty?: boolean}> = ({t, empty}) => {
  const dim = empty ? 0.35 : 1;
  const glow = empty ? 0.25 : 0.85;
  const r = rng(12);
  const silhouettes = [0, 1, 2].map((i) => ({x: 430 + i * 85, h: 220 + r() * 40}));
  return (
    <>
      <Layer depth={0.2}>
        <Plaster x={-400} y={-300} w={1900} h={1900} base={empty ? '#182638' : C.greenDark} seed={51} peel={0.3} />
        {/* arched windows with night outside */}
        {[120, 720].map((x) => (
          <g key={x}>
            <path d={`M ${x} 900 L ${x} 420 Q ${x + 120} 260 ${x + 240} 420 L ${x + 240} 900 Z`} fill={empty ? '#0c1a2c' : '#0f2030'} />
            <path d={`M ${x + 10} 880 L ${x + 10} 420 Q ${x + 120} 290 ${x + 230} 420 L ${x + 230} 880 Z`} fill="#1a2d44" opacity={0.6} />
            <path d={`M ${x} 900 L ${x} 420 Q ${x + 120} 260 ${x + 240} 420 L ${x + 240} 900 Z`} fill="none" stroke="#5a4a2e" strokeWidth={14} />
            {Array.from({length: 4}, (_, i) => (
              <rect key={i} x={x + 8} y={470 + i * 110} width={224} height={6} fill="#5a4a2e" opacity={0.6} />
            ))}
          </g>
        ))}
        {/* ceiling fan */}
        <circle cx={540} cy={160} r={30} fill="#2a2420" />
        <g transform={`translate(540 170) rotate(${t * 40})`}>
          {[0, 90, 180, 270].map((a) => (
            <ellipse key={a} cx={0} cy={-100} rx={26} ry={92} fill="#3a2e24" transform={`rotate(${a})`} />
          ))}
        </g>
        {/* garlands: warm bulbs along two catenaries */}
        {[0, 1].map((g) =>
          Array.from({length: 16}, (_, i) => {
            const x = -100 + i * 80;
            const y = 300 + g * 40 + 60 * Math.sin((i / 15) * Math.PI) * 0.9;
            return <circle key={`${g}${i}`} cx={x} cy={y} r={9} fill={i % 2 ? C.gold : C.terra} opacity={empty ? 0.35 : 0.95} />;
          }),
        )}
      </Layer>
      <Layer depth={0.6}>
        {/* distant silhouettes (very discreet) */}
        <g opacity={0.22 * dim} filter="url(#b-blur)">
          {silhouettes.map((s, i) => (
            <g key={i}>
              <ellipse cx={s.x} cy={1110} rx={22} ry={28} fill="#0a0f0c" />
              <rect x={s.x - 26} y={1138} width={52} height={s.h - 60} rx={18} fill="#0a0f0c" />
            </g>
          ))}
        </g>
        {/* chairs and a table with cloth at the sides */}
        <rect x={20} y={1270} width={260} height={24} rx={6} fill={C.terra} stroke="#1a0e08" strokeWidth={4} />
        <rect x={140} y={1294} width={18} height={220} fill="#3a2418" />
        <rect x={60} y={1200} width={60} height={70} rx={12} fill="#3f2a1e" stroke="#1a0e08" strokeWidth={4} />
        <rect x={820} y={1270} width={260} height={24} rx={6} fill={C.terra} stroke="#1a0e08" strokeWidth={4} />
        <rect x={920} y={1294} width={18} height={220} fill="#3a2418" />
        <rect x={960} y={1200} width={60} height={70} rx={12} fill="#3f2a1e" stroke="#1a0e08" strokeWidth={4} />
        {/* curtains */}
        <path d="M -100 280 Q -40 700 -90 1200 L 60 1200 Q 10 700 80 280 Z" fill={C.green} opacity={0.95} />
        <path d="M 1180 280 Q 1120 700 1190 1200 L 1040 1200 Q 1090 700 1000 280 Z" fill={C.green} opacity={0.95} />
      </Layer>
      <Layer depth={1}>
        {/* dance floor with reflections of the garlands */}
        <WoodFloor y0={1300} y1={2100} vx={540} vy={900} color={empty ? '#2a2018' : '#4a2f1f'} line="#170d07" planks={22} />
        <g opacity={empty ? 0.12 : 0.22}>
          {Array.from({length: 8}, (_, i) => (
            <ellipse key={i} cx={-100 + i * 150} cy={1600 + (i % 3) * 120} rx={60} ry={10} fill={C.gold} filter="url(#b-blur)" />
          ))}
        </g>
        {empty && (
          // stacked chairs and a folded table, lights off
          <g>
            <rect x={840} y={1300} width={150} height={20} rx={4} fill="#3a2418" />
            <rect x={860} y={1230} width={110} height={70} rx={10} fill="#2a1a10" />
            <rect x={850} y={1180} width={120} height={50} rx={10} fill="#2a1a10" />
          </g>
        )}
        {/* the warm lamp (only light in the empty room) */}
        <LampLight x={240} y={1040} r={560} color="#f5c77a" strength={glow} poolY={1560} poolW={520} />
        {!empty && <LampLight x={540} y={170} r={760} color="#f5c77a" strength={0.5} poolY={1500} poolW={620} />}
      </Layer>
      {empty && (
        <Particles t={t} cx={240} cy={1100} w={520} h={700} n={34} spread={0} seed={9} color="#f5d08a" opacity={0.5} />
      )}
    </>
  );
};

/* ---------- 05 Balcón caribeño, atardecer ---------- */
export const Scene05Balcony: React.FC<{t: number; empty?: boolean}> = ({t, empty}) => {
  const waves = Array.from({length: 9}, (_, i) => i);
  return (
    <>
      <Layer depth={0.1}>
        <rect x={-600} y={-300} width={2300} height={2400} fill="url(#b-dusk)" />
        <circle cx={700} cy={1010} r={96} fill="#fff1cc" />
        <circle cx={700} cy={1010} r={380} fill="url(#b-warm)" opacity={0.7} />
      </Layer>
      <Layer depth={0.4}>
        <rect x={-600} y={1040} width={2300} height={300} fill="url(#b-sea)" />
        {waves.map((i) => (
          <path key={i} d={`M ${-500 + i * 200} ${1080 + (i % 3) * 40} q 40 -10 80 0 t 80 0`} stroke="#f1d9af" strokeWidth={3} fill="none" opacity={0.4} />
        ))}
        <path d="M -600 1320 Q 200 1270 540 1320 Q 900 1370 1700 1300 L 1700 1340 L -600 1340 Z" fill="#2c5450" />
      </Layer>
      <Layer depth={0.9}>
        {/* balcony floor with tiles */}
        <rect x={-600} y={1340} width={2300} height={600} fill={C.terra} />
        {Array.from({length: 12}, (_, i) => (
          <line key={i} x1={-600 + i * 180} y1={1340} x2={-600 + i * 180 - 200} y2={1940} stroke="#5a2e1e" strokeWidth={3} opacity={0.5} />
        ))}
        {/* railing with turned balusters */}
        <rect x={-600} y={1260} width={2300} height={30} rx={6} fill={C.cream} stroke="#5a4a3e" strokeWidth={4} />
        {Array.from({length: 26}, (_, i) => (
          <g key={i}>
            <rect x={-560 + i * 90} y={1290} width={10} height={60} fill={C.cream} />
            <ellipse cx={-555 + i * 90} cy={1292} rx={9} ry={5} fill={C.gold} />
          </g>
        ))}
        {/* planters with tropical plants */}
        {[120, 900].map((x) => (
          <g key={x}>
            <rect x={x} y={1310} width={120} height={70} rx={8} fill="#5a3418" stroke="#2a1608" strokeWidth={4} />
            {Array.from({length: 7}, (_, i) => (
              <path key={i} d={`M ${x + 60} 1310 Q ${x + 60 + (i - 3) * 30} 1180 ${x + 60 + (i - 3) * 60} 1140`} stroke="#2f6b3c" strokeWidth={12} fill="none" strokeLinecap="round" />
            ))}
          </g>
        ))}
        {!empty && <rect x={20} y={1390} width={280} height={160} fill="none" opacity={0} />}
        {/* light from the sun falling across the tiles */}
        <polygon points="520,1340 720,1340 1000,1940 380,1940" fill="#ffd98c" opacity={0.12} />
      </Layer>
      {/* the edge of the balcony cropped by the camera */}
      <Layer depth={1.5}>
        <g filter="url(#b-blur)">
          <path d="M -300 1900 Q 200 1500 600 1700 L 600 2100 L -300 2100 Z" fill="#2f5a3a" />
          <path d="M 1000 2000 Q 1100 1600 1300 1700 L 1300 2100 L 1000 2100 Z" fill="#2f5a3a" />
        </g>
      </Layer>
      <Particles t={t} cx={700} cy={1050} w={700} h={260} n={24} spread={0} seed={13} color="#fff1cc" opacity={0.5} />
    </>
  );
};

/* ---------- 06 Salón vacío (misma geometría que la escena 04) ---------- */
export const Scene06Empty: React.FC<{t: number}> = ({t}) => <Scene04Salon t={t} empty />;

/* ---------- 07 Jardín con dos sillas, amanecer ---------- */
/** White plastic garden chair: curved backrest with slats, seat with slats, tubular legs, contact shadow. */
export const GardenChair: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <ellipse cx={x + 90} cy={y + 172} rx={130} ry={24} fill="#000" opacity={0.32} filter="url(#b-blur)" />
    <path d={`M ${x + 22} ${y + 40} L ${x + 16} ${y + 170}`} stroke="#9a9a94" strokeWidth={8} strokeLinecap="round" />
    <path d={`M ${x + 158} ${y + 40} L ${x + 164} ${y + 170}`} stroke="#9a9a94" strokeWidth={8} strokeLinecap="round" />
    <path d={`M ${x + 14} ${y - 120} Q ${x + 90} ${y - 150} ${x + 166} ${y - 120} L ${x + 160} ${y + 20} Q ${x + 90} ${y - 8} ${x + 20} ${y + 20} Z`} fill="#f5f3ee" stroke="#8a8a84" strokeWidth={3} />
    {[-80, -50, -20].map((dy) => (
      <path key={dy} d={`M ${x + 22} ${y + dy} Q ${x + 90} ${y + dy - 8} ${x + 158} ${y + dy}`} stroke="#c9c7bf" strokeWidth={4} fill="none" />
    ))}
    <path d={`M ${x - 4} ${y + 20} Q ${x + 90} ${y + 6} ${x + 184} ${y + 20} L ${x + 178} ${y + 44} Q ${x + 90} ${y + 34} ${x + 2} ${y + 44} Z`} fill="#fbfaf6" stroke="#8a8a84" strokeWidth={3} />
    {[0, 1, 2, 3].map((k) => (
      <path key={k} d={`M ${x + 10 + k * 40} ${y + 24} L ${x + 8 + k * 40} ${y + 42}`} stroke="#d6d4cc" strokeWidth={3} />
    ))}
    <path d={`M ${x + 8} ${y + 44} L ${x + 2} ${y + 170}`} stroke="#8a8a84" strokeWidth={9} strokeLinecap="round" />
    <path d={`M ${x + 176} ${y + 44} L ${x + 182} ${y + 170}`} stroke="#8a8a84" strokeWidth={9} strokeLinecap="round" />
  </g>
);
export const Scene07Garden: React.FC<{t: number}> = ({t}) => {
  const r = rng(77);
  const blades = Array.from({length: 180}, () => ({x: r() * 2000 - 500, y: 1240 + Math.pow(r(), 1.3) * 680}));
  return (
    <>
      <Layer depth={0.1}>
        <rect x={-600} y={-300} width={2300} height={2400} fill="url(#b-dawn)" />
        <circle cx={540} cy={1200} r={80} fill="#fff1cc" opacity={0.9} />
      </Layer>
      <Layer depth={0.35}>
        {/* distant house */}
        <rect x={720} y={960} width={260} height={230} fill="#2a3a46" />
        <path d="M 700 960 L 850 860 L 1000 960 Z" fill="#3a2a22" />
        {[740, 880].map((x) => (
          <rect key={x} x={x} y={1010} width={60} height={70} fill="#f5c77a" opacity={0.7} />
        ))}
        {/* far hills of palms */}
        {Array.from({length: 9}, (_, i) => (
          <ellipse key={i} cx={-100 + i * 180} cy={1190} rx={120} ry={60} fill="#2c4a3a" opacity={0.85} />
        ))}
      </Layer>
      <Layer depth={0.7}>
        <rect x={-600} y={1200} width={2300} height={800} fill={C.green} />
        {blades.map((b, i) => (
          <path key={i} d={`M ${b.x} ${b.y} l ${-4} ${-14} M ${b.x} ${b.y} l ${3} ${-18}`} stroke={i % 2 ? '#5f7f48' : '#2f4a30'} strokeWidth={2} />
        ))}
        {/* banana plants */}
        {[[-40, 1260], [1040, 1280]].map(([x, y], k) => (
          <g key={k} transform={`translate(${x} ${y}) rotate(${Math.sin(t * 0.9 + k) * 2.5} 0 0)`}>
            <path d="M 0 0 Q 10 -200 2 -360" stroke="#3a4a2a" strokeWidth={18} fill="none" />
            {Array.from({length: 7}, (_, i) => (
              <path key={i} d={`M 0 -340 Q ${(i - 3) * 60} ${-420 + Math.abs(i - 3) * 10} ${(i - 3) * 110} ${-380 + Math.abs(i - 3) * 40}`} stroke={i % 2 ? '#3f7a3c' : '#2f5a2e'} strokeWidth={34} fill="none" strokeLinecap="round" />
            ))}
          </g>
        ))}
        {/* flowers */}
        {Array.from({length: 26}, (_, i) => (
          <circle key={i} cx={-300 + (i * 97) % 1500} cy={1350 + ((i * 53) % 400)} r={6} fill={i % 2 ? C.gold : '#f2e9d8'} />
        ))}
      </Layer>
      <Layer depth={1}>
        {/* two white plastic chairs with shadows on the grass */}
        {[[360, 1360], [640, 1360]].map(([x, y], i) => (
          <GardenChair key={i} x={x} y={y} />
        ))}
      </Layer>
      <Layer depth={1.5}>
        <g filter="url(#b-blur)" opacity={0.8}>
          {[[-160, 1600], [1160, 1560]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx={200} ry={140} fill="#274232" />
          ))}
        </g>
      </Layer>
    </>
  );
};
