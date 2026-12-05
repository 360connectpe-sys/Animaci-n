import React from 'react';
import {Layer, rng} from '../core/camera';
import {City, LampLight, Plaster, RainStreaks, WoodFloor} from './kit';

const OL = '#11131c';

/* ------------------------------------------------------------------ 1. NIGHT BEDROOM (ref: cozy room, rain, city) */
export const BedroomV2: React.FC<{t: number}> = ({t}) => {
  const sway = Math.sin(t * 0.7) * 5;
  return (
    <>
      {/* far: city through the window, with water and rain */}
      <Layer depth={0.15}>
        <rect x={-600} y={-300} width={2300} height={2600} fill="url(#nightSkyV2)" />
        <City t={t} y={1010} seed={5} scale={0.55} color="#1b2950" hazeAmt={0.25} lit={0.7} />
        <City t={t} y={1040} seed={9} scale={0.8} color="#121d3c" lit={0.55} />
        <rect x={-600} y={1040} width={2300} height={300} fill="url(#waterV2)" />
        {Array.from({length: 24}, (_, i) => (
          <rect key={i} x={120 + ((i * 97) % 820)} y={1050 + (i % 5) * 14} width={20 + (i % 4) * 16} height={3} fill="#f3c983" opacity={0.35 + 0.25 * Math.sin(t * 2 + i)} />
        ))}
        <RainStreaks t={t} x={130} y={330} w={820} h={760} />
      </Layer>
      {/* back wall with window frame, curtains, shelves and posters */}
      <Layer depth={0.55}>
        <path d="M -600 -300 H 1700 V 2300 H -600 Z M 170 340 V 1080 H 910 V 340 Z" fill="#14203a" fillRule="evenodd" />
        <path d="M -600 -300 H 1700 V 2300 H -600 Z M 170 340 V 1080 H 910 V 340 Z" fill="url(#shadeDown)" fillRule="evenodd" opacity={0.4} />
        <rect x={170} y={340} width={740} height={740} fill="none" stroke="#2a3550" strokeWidth={26} />
        <rect x={528} y={340} width={22} height={740} fill="#2a3550" />
        <rect x={140} y={1070} width={800} height={34} rx={6} fill="#33405c" />
        <rect x={140} y={1100} width={800} height={10} fill="#000" opacity={0.3} />
        {/* curtain rod and curtains (red left, dark right) with folds */}
        <rect x={60} y={290} width={960} height={14} rx={7} fill="#3f4a62" />
        <path d={`M 70 300 Q ${120 + sway} 700 ${96 + sway * 1.4} 1180 L 220 1180 Q ${230 + sway} 700 205 300 Z`} fill="#7a2230" />
        {[100, 140, 180].map((x) => (
          <path key={x} d={`M ${x} 304 Q ${x + 8 + sway} 700 ${x + sway * 1.4} 1170`} stroke="#4e1420" strokeWidth={6} fill="none" opacity={0.8} />
        ))}
        <path d={`M 880 300 Q ${900 + sway} 700 ${880 + sway * 1.4} 1180 L 1010 1180 Q ${1000 + sway} 700 1010 300 Z`} fill="#272c3e" />
        {/* shelves with books on the left wall */}
        <rect x={-260} y={520} width={280} height={14} fill="#3a2e28" />
        <rect x={-260} y={700} width={280} height={14} fill="#3a2e28" />
        {[520, 700].map((y, k) =>
          Array.from({length: 9}, (_, i) => {
            const r = rng(k * 20 + i);
            const h = 70 + r() * 60;
            return <rect key={`${y}${i}`} x={-250 + i * 30} y={y - h} width={24} height={h} fill={['#7a3b3b', '#2f5170', '#8a7a3a', '#4b3a6a', '#2d4a3a'][i % 5]} stroke="#0c0f18" strokeWidth={2} />;
          }),
        )}
        <rect x={1010} y={470} width={180} height={240} fill="#c7b38a" opacity={0.85} transform="rotate(3 1100 590)" />
        <rect x={1030} y={490} width={140} height={150} fill="#3b2a4a" transform="rotate(3 1100 590)" />
      </Layer>
      {/* furniture: bed (left), desk with lamp/monitor/plants (right), floor */}
      <Layer depth={0.85}>
        <WoodFloor y0={1470} y1={2300} vx={540} vy={900} color="#1a1f2e" line="#0d1018" />
        {/* bed */}
        <path d="M -400 1260 L 260 1260 L 300 1330 L 300 1470 L -400 1470 Z" fill="#2a3552" stroke={OL} strokeWidth={5} />
        <path d="M -400 1250 Q -80 1200 270 1262 L 300 1340 Q -60 1300 -400 1330 Z" fill="#4b3f8a" stroke={OL} strokeWidth={5} />
        <path d="M -300 1270 q 80 30 150 0 M -120 1290 q 70 26 140 -4" stroke="#352d66" strokeWidth={5} fill="none" />
        <ellipse cx={-200} cy={1222} rx={110} ry={34} fill="#5f7ba8" stroke={OL} strokeWidth={5} />
        {/* desk */}
        <path d="M 570 1250 L 1120 1250 L 1120 1276 L 570 1276 Z" fill="#6b4a33" stroke={OL} strokeWidth={5} />
        <path d="M 570 1276 L 1120 1276 L 1120 1480 L 960 1480 L 960 1300 L 590 1300 L 590 1480 L 570 1480 Z" fill="#3c2a1e" stroke={OL} strokeWidth={4} />
        {[1320, 1390].map((y) => (
          <g key={y}>
            <rect x={975} y={y} width={130} height={58} fill="#4a3426" stroke={OL} strokeWidth={3} />
            <circle cx={1040} cy={y + 29} r={5} fill="#c8a36a" />
          </g>
        ))}
        {/* monitor */}
        <rect x={830} y={1110} width={190} height={130} rx={8} fill="#11141b" stroke={OL} strokeWidth={5} />
        <rect x={842} y={1122} width={166} height={106} rx={4} fill="#2f6b9c" />
        <path d="M 850 1200 q 40 -40 80 -10 q 40 30 70 -20 L 1000 1222 L 850 1222 Z" fill="#3e8f6c" opacity={0.8} />
        <rect x={912} y={1238} width={26} height={14} fill="#11141b" />
        {/* lamp: arm, shade, bulb */}
        <path d="M 640 1250 L 660 1160 L 720 1110" stroke="#2a2d36" strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d="M 700 1080 L 770 1110 L 752 1150 L 690 1128 Z" fill="#33384a" stroke={OL} strokeWidth={4} />
        <ellipse cx={728} cy={1138} rx={18} ry={6} fill="#ffe6b0" />
        {/* small props */}
        <rect x={600} y={1206} width={38} height={44} rx={6} fill="#c9a24e" stroke={OL} strokeWidth={3} />
        <rect x={1050} y={1200} width={30} height={50} rx={4} fill="#5d3a6a" stroke={OL} strokeWidth={3} />
        <path d="M 1060 1200 q -10 -40 10 -50 q 10 20 0 50" fill="#3f7a4a" />
        {/* chair */}
        <rect x={330} y={1346} width={230} height={22} rx={10} fill="#222634" stroke={OL} strokeWidth={4} />
        <rect x={438} y={1368} width={14} height={80} fill="#1a1d27" />
        <path d="M 380 1448 L 510 1448 M 445 1448 L 445 1480" stroke="#1a1d27" strokeWidth={10} strokeLinecap="round" />
        <rect x={300} y={1150} width={40} height={200} rx={12} fill="#222634" stroke={OL} strokeWidth={4} />
      </Layer>
      {/* real light: the lamp washes the desk, wall and floor; the window throws cold light */}
      <LampLight x={728} y={1140} r={420} color="#ffcf8a" poolY={1262} poolW={330} />
      <polygon points="170,1080 910,1080 1120,1700 -40,1700" fill="#8fb0ff" opacity={0.06} style={{mixBlendMode: 'screen'}} />
    </>
  );
};

export const BedroomFrontV2: React.FC = () => (
  <Layer depth={1.6} blur={14}>
    <ellipse cx={540} cy={1780} rx={600} ry={120} fill="#2f2a4a" />
    <path d="M -200 1700 q 120 -80 260 -30 q 80 60 -20 140 L -200 1880 Z" fill="#2f4f6a" />
    <rect x={880} y={1600} width={110} height={130} rx={14} fill="#d8d2c4" />
  </Layer>
);

/* ------------------------------------------------------------------ 2. HUMBLE ROOM (ref: grungy room, peeling walls) */
export const HumbleV2: React.FC<{t: number}> = ({t}) => {
  const swing = Math.sin(t * 0.9) * 1.5;
  return (
    <>
      <Layer depth={0.2}>
        <rect x={-600} y={-300} width={2300} height={2600} fill="#141820" />
        {/* rainy night outside the small window */}
        <rect x={700} y={500} width={240} height={300} fill="#1a2436" />
        <City t={t} y={800} seed={41} scale={0.35} color="#0f1626" lit={0.3} />
        <RainStreaks t={t} x={700} y={500} w={240} h={300} n={30} />
      </Layer>
      <Layer depth={0.55}>
        {/* corner: back wall + right wall in perspective, ceiling */}
        <path d="M -600 -300 H 1700 V 2300 H -600 Z M 700 500 V 800 H 940 V 500 Z" fill="#6f665a" fillRule="evenodd" />
        <Plaster x={-600} y={-300} w={1320} h={1800} base="#6f665a" seed={3} peel={1} />
        <path d="M 720 -300 L 720 1500 L 1700 1700 L 1700 -300 Z" fill="#5d554b" />
        <Plaster x={720} y={-300} w={980} h={1800} base="#5d554b" seed={8} peel={0.6} />
        <path d="M 720 -300 L 720 1500" stroke="#3a342c" strokeWidth={6} />
        {/* window with frame on the right wall */}
        <path d="M 760 470 L 960 500 L 960 820 L 760 800 Z" fill="#1a2436" opacity={0} />
        <rect x={700} y={500} width={240} height={300} fill="none" stroke="#3b3128" strokeWidth={16} />
        <rect x={812} y={500} width={14} height={300} fill="#3b3128" />
        <rect x={680} y={796} width={280} height={18} fill="#4a3d30" />
        {/* posters pinned to the wall */}
        {[[-40, 460, -4, '#d9cfb8'], [160, 520, 3, '#cbbf9f'], [30, 700, 2, '#bfb391'], [430, 560, -2, '#d6caa8']].map(([x, y, r, c], i) => (
          <g key={i} transform={`rotate(${r} ${x} ${y})`}>
            <rect x={x as number} y={y as number} width={130} height={170} fill={c as string} stroke="#3a332a" strokeWidth={3} />
            <path d={`M ${(x as number) + 20} ${(y as number) + 40} q 40 -30 80 10 M ${(x as number) + 20} ${(y as number) + 90} l 90 0 M ${(x as number) + 20} ${(y as number) + 120} l 60 0`} stroke="#3a332a" strokeWidth={4} fill="none" />
            <circle cx={(x as number) + 65} cy={(y as number) + 6} r={5} fill="#a33" />
          </g>
        ))}
        <rect x={-600} y={1480} width={2300} height={40} fill="#3a342c" />
      </Layer>
      <Layer depth={0.85}>
        <WoodFloor y0={1490} y1={2300} vx={600} vy={800} color="#3b3128" line="#1f1a14" />
        {/* messy bed on the left */}
        <path d="M -420 1240 L 300 1240 L 330 1300 L 330 1480 L -420 1480 Z" fill="#4a3d30" stroke={OL} strokeWidth={5} />
        <path d="M -420 1236 Q -60 1196 310 1246 L 340 1330 Q 0 1380 -420 1330 Z" fill="#8a8379" stroke={OL} strokeWidth={5} />
        <path d="M -100 1250 q 120 60 300 10 l 40 60 q -200 60 -360 10 z" fill="#4c5566" stroke={OL} strokeWidth={4} />
        <path d="M -300 1262 q 60 30 120 0 M 60 1270 q 50 30 120 4" stroke="#6b645a" strokeWidth={5} fill="none" />
        <ellipse cx={-280} cy={1218} rx={110} ry={32} fill="#c9c1b2" stroke={OL} strokeWidth={5} />
        {/* old table with coins, mug, bottle, folded clothes */}
        <rect x={430} y={1220} width={520} height={26} rx={3} fill="#6b4c33" stroke={OL} strokeWidth={5} />
        <path d="M 450 1246 L 462 1490 M 930 1246 L 918 1490" stroke="#4b3424" strokeWidth={16} />
        <path d="M 446 1360 L 934 1360" stroke="#4b3424" strokeWidth={8} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <ellipse key={i} cx={584 + i * 22} cy={1215 - (i % 2) * 3} rx={12} ry={4.5} fill="#d4a45b" stroke="#6b5326" strokeWidth={2} />
        ))}
        <rect x={760} y={1176} width={34} height={44} rx={5} fill="#d9d2c4" stroke={OL} strokeWidth={3} />
        <rect x={870} y={1150} width={22} height={70} rx={6} fill="#2f5a3a" stroke={OL} strokeWidth={3} opacity={0.9} />
        <rect x={800} y={1188} width={60} height={30} rx={4} fill="#7a7f88" stroke={OL} strokeWidth={3} />
        {/* clutter on the floor */}
        <path d="M 560 1560 q 30 -20 70 0 q 20 20 -10 30 q -40 6 -60 -30 z" fill="#5a6270" stroke={OL} strokeWidth={3} />
        <rect x={980} y={1520} width={40} height={14} rx={7} fill="#2f5a3a" stroke={OL} strokeWidth={3} transform="rotate(-20 1000 1527)" />
        <path d="M 300 1590 l 120 -10 l 10 40 l -120 12 z" fill="#d8d0bd" stroke={OL} strokeWidth={3} />
        {/* used backpack */}
        <path d="M 1000 1480 q 10 -130 100 -130 q 90 0 100 130 z" fill="#3c4a3a" stroke={OL} strokeWidth={5} />
        <path d="M 1040 1420 h 120" stroke="#2a3428" strokeWidth={5} />
      </Layer>
      {/* bare bulb: hanging, lighting wall, table and floor */}
      <Layer depth={0.95}>
        <g transform={`rotate(${swing} 560 -300)`}>
          <line x1={560} y1={-300} x2={560} y2={330} stroke="#1e1b18" strokeWidth={4} />
          <rect x={548} y={322} width={24} height={20} rx={4} fill="#3a3632" />
          <ellipse cx={560} cy={366} rx={20} ry={26} fill="#fff0c8" stroke={OL} strokeWidth={3} />
        </g>
      </Layer>
      <LampLight x={560 + swing * 6} y={366} r={560} color="#ffd890" strength={0.9} poolY={1500} poolW={520} />
      <polygon points="700,800 940,800 1100,1700 520,1700" fill="#bcd4ff" opacity={0.05} style={{mixBlendMode: 'screen'}} />
    </>
  );
};

export const HumbleFrontV2: React.FC = () => (
  <Layer depth={1.6} blur={14}>
    <rect x={1000} y={-300} width={200} height={2600} fill="#2a2420" />
    <path d="M -200 1680 h 380 v 60 h -380 z" fill="#5a3f2b" />
    <rect x={120} y={1600} width={60} height={110} rx={10} fill="#2d4a33" />
  </Layer>
);

/* ------------------------------------------------------------------ 3A. WALK-IN CLOSET (ref: warm LED shelves, suits) */
const Suit: React.FC<{x: number; y: number; w: number; h: number; c: string}> = ({x, y, w, h, c}) => (
  <g>
    <path d={`M ${x + w / 2} ${y - 10} q 8 -14 16 0`} stroke="#b9a27a" strokeWidth={2.5} fill="none" />
    <path d={`M ${x} ${y} L ${x + w} ${y} L ${x + w - 2} ${y + h} L ${x + 2} ${y + h} Z`} fill={c} stroke="#0c0d10" strokeWidth={2} />
    <path d={`M ${x + w / 2} ${y} L ${x + w / 2} ${y + h * 0.6}`} stroke="#000" strokeWidth={1.5} opacity={0.4} />
    <path d={`M ${x + w * 0.2} ${y} L ${x + w / 2} ${y + h * 0.35} L ${x + w * 0.8} ${y}`} stroke="#fff" strokeWidth={1.2} opacity={0.18} fill="none" />
  </g>
);
export const ClosetV2: React.FC<{t: number}> = ({t}) => {
  const colors = ['#1c1f2a', '#2b3446', '#5a3a2a', '#d8d2c4', '#3a3f4b', '#7a4a32', '#22262f', '#8a8f99'];
  return (
    <>
      <Layer depth={0.3}>
        <rect x={-600} y={-300} width={2300} height={2600} fill="#2a1c12" />
        {/* back wall with cove-lit ceiling */}
        <rect x={250} y={300} width={580} height={1000} fill="#3a2818" />
        <rect x={250} y={300} width={580} height={30} fill="url(#ledStrip)" />
        {[0, 1, 2].map((row) => (
          <g key={row}>
            <rect x={260} y={420 + row * 300} width={560} height={10} fill="#5a3f25" />
            <rect x={260} y={430 + row * 300} width={560} height={24} fill="url(#ledStrip)" opacity={0.7} />
            {Array.from({length: 11}, (_, i) => (
              <Suit key={i} x={272 + i * 50} y={460 + row * 300} w={44} h={200} c={colors[(i + row * 3) % colors.length]} />
            ))}
          </g>
        ))}
      </Layer>
      <Layer depth={0.6}>
        {/* side walls in one-point perspective with shelves of suits */}
        <path d="M -600 -300 L 250 300 L 250 1300 L -600 2100 Z" fill="#4a3220" />
        <path d="M 1680 -300 L 830 300 L 830 1300 L 1680 2100 Z" fill="#4a3220" />
        {[0, 1, 2, 3].map((row) => {
          const yL = 360 + row * 260;
          return (
            <g key={row}>
              <path d={`M -600 ${yL - 300 + row * 60} L 250 ${yL}`} stroke="#ffd79a" strokeWidth={6} opacity={0.6} />
              <path d={`M 1680 ${yL - 300 + row * 60} L 830 ${yL}`} stroke="#ffd79a" strokeWidth={6} opacity={0.6} />
              {Array.from({length: 7}, (_, i) => {
                const k = i / 7;
                const xl = 250 - k * 850;
                const xr = 830 + k * 850;
                const s = 1 + k * 1.6;
                return (
                  <g key={i}>
                    <Suit x={xl - 30 * s} y={yL + 20 - k * (300 - row * 60)} w={34 * s} h={150 * s} c={colors[(i + row) % colors.length]} />
                    <Suit x={xr - 4 * s} y={yL + 20 - k * (300 - row * 60)} w={34 * s} h={150 * s} c={colors[(i + row + 3) % colors.length]} />
                  </g>
                );
              })}
            </g>
          );
        })}
      </Layer>
      <Layer depth={0.85}>
        <WoodFloor y0={1300} y1={2300} vx={540} vy={900} color="#15100c" line="#2a1f16" />
        <path d="M 160 1560 L 920 1560 L 1060 1880 L 20 1880 Z" fill="#d8d0c0" opacity={0.85} />
        {/* tufted leather ottoman */}
        <rect x={360} y={1430} width={360} height={110} rx={20} fill="#9a5a2e" stroke={OL} strokeWidth={5} />
        {[400, 470, 540, 610, 680].map((x) => (
          <circle key={x} cx={x} cy={1470} r={4} fill="#5a2f16" />
        ))}
        <rect x={360} y={1430} width={360} height={30} rx={14} fill="#b66d3a" />
      </Layer>
      <LampLight x={540} y={300} r={700} color="#ffd79a" strength={0.7} poolY={1560} poolW={520} />
    </>
  );
};

/* ------------------------------------------------------------------ 3C/4. PENTHOUSE (ref: double-height glass, skyline, river) */
export const PenthouseV2: React.FC<{t: number; warmth: number}> = ({t, warmth}) => (
  <>
    <Layer depth={0.12}>
      <rect x={-800} y={-400} width={2700} height={2800} fill="url(#nightSkyV2)" />
      {Array.from({length: 50}, (_, i) => {
        const r = rng(i + 60);
        return <circle key={i} cx={r() * 2200 - 600} cy={r() * 700 - 200} r={1 + r() * 1.8} fill="#fff" opacity={0.25 + 0.3 * Math.sin(t + i)} />;
      })}
      <City t={t} y={1010} seed={17} scale={0.5} color="#22305a" hazeAmt={0.3} lit={0.8} warm={0.5} />
      {/* landmark towers */}
      <path d="M 520 1010 L 520 640 L 540 600 L 560 640 L 560 1010 Z" fill="#c9d8ff" opacity={0.8} />
      <path d="M 640 1010 L 640 720 L 652 690 L 664 720 L 664 1010 Z" fill="#9fb4e8" opacity={0.7} />
      <rect x={-800} y={1010} width={2700} height={120} fill="url(#waterV2)" />
      {Array.from({length: 30}, (_, i) => (
        <rect key={i} x={((i * 151) % 1700) - 300} y={1020 + (i % 6) * 14} width={30 + (i % 5) * 20} height={3} fill={i % 3 ? '#f3c983' : '#cfe0ff'} opacity={0.4} />
      ))}
      <City t={t} y={1150} seed={23} scale={0.7} color="#0e1630" lit={0.5} />
    </Layer>
    <Layer depth={0.5}>
      {/* double-height glass wall: mullions, mezzanine slab and glass railing */}
      <rect x={-800} y={180} width={2700} height={46} fill="#1a2030" />
      <rect x={-800} y={226} width={2700} height={60} fill="#9fb4e8" opacity={0.08} />
      <rect x={-800} y={226} width={2700} height={6} fill="#c9d8ff" opacity={0.4} />
      {[-400, -60, 280, 620, 960, 1300].map((x) => (
        <g key={x}>
          <rect x={x} y={-400} width={18} height={1700} fill="#121722" />
          <rect x={x + 18} y={-400} width={4} height={1700} fill="#6b7da8" opacity={0.25} />
        </g>
      ))}
      <rect x={-800} y={700} width={2700} height={10} fill="#121722" />
      {/* reflections on the glass */}
      <path d="M 100 300 L 180 300 L -60 1200 L -140 1200 Z" fill="#fff" opacity={0.03} />
      <path d="M 760 300 L 800 300 L 600 1200 L 560 1200 Z" fill="#fff" opacity={0.03} />
      <rect x={-800} y={1290} width={2700} height={1100} fill={warmth > 0.5 ? '#2a2118' : '#121722'} />
    </Layer>
    <Layer depth={0.8}>
      <WoodFloor y0={1290} y1={2400} vx={540} vy={900} color={warmth > 0.5 ? '#3a2a1e' : '#1a1e28'} line="#0b0d12" />
      {/* rug */}
      <path d="M 40 1440 L 1040 1440 L 1200 1760 L -120 1760 Z" fill="#3a4258" opacity={0.85} />
      <path d="M 40 1440 L 1040 1440 L 1200 1760 L -120 1760 Z" filter="url(#fabric)" />
      {/* floor lamp + plant on the left */}
      <rect x={30} y={900} width={10} height={420} fill="#2a2d36" />
      <path d="M -20 900 L 90 900 L 76 840 L -6 840 Z" fill="#efe1c4" stroke={OL} strokeWidth={3} />
      <rect x={-140} y={1180} width={90} height={110} rx={10} fill="#3a3530" stroke={OL} strokeWidth={4} />
      {Array.from({length: 9}, (_, i) => (
        <ellipse key={i} cx={-95 + Math.cos(i) * 60} cy={1080 + Math.sin(i * 1.7) * 60 - i * 6} rx={40} ry={24} fill={i % 2 ? '#2f4a33' : '#3b5a3c'} transform={`rotate(${i * 40} ${-95 + Math.cos(i) * 60} ${1080 - i * 6})`} />
      ))}
      {/* main sofa with cushions and seams */}
      <path d="M 120 1150 Q 120 1120 160 1120 L 920 1120 Q 960 1120 960 1150 L 960 1290 L 120 1290 Z" fill={warmth > 0.5 ? '#3c3a40' : '#262a36'} stroke={OL} strokeWidth={5} />
      <rect x={100} y={1250} width={880} height={150} rx={30} fill={warmth > 0.5 ? '#45434a' : '#2c303d'} stroke={OL} strokeWidth={5} />
      <path d="M 390 1260 L 390 1390 M 690 1260 L 690 1390" stroke="#000" strokeWidth={3} opacity={0.35} />
      {[200, 300, 800].map((x, i) => (
        <rect key={x} x={x} y={1160} width={110} height={90} rx={24} fill={['#d8d0bd', '#b9b2a2', '#cfc6b2'][i]} stroke={OL} strokeWidth={4} transform={`rotate(${i === 2 ? 8 : -6} ${x + 55} 1205)`} />
      ))}
      <rect x={70} y={1200} width={80} height={200} rx={34} fill={warmth > 0.5 ? '#3c3a40' : '#262a36'} stroke={OL} strokeWidth={5} />
      <rect x={930} y={1200} width={80} height={200} rx={34} fill={warmth > 0.5 ? '#3c3a40' : '#262a36'} stroke={OL} strokeWidth={5} />
      {/* coffee table with candles, tray, car keys and watch */}
      <path d="M 280 1500 L 800 1500 L 830 1530 L 250 1530 Z" fill="#2a2520" stroke={OL} strokeWidth={4} />
      <rect x={270} y={1530} width={550} height={40} fill="#1c1814" stroke={OL} strokeWidth={4} />
      {[420, 452, 700].map((x, i) => (
        <g key={x}>
          <rect x={x} y={1460 - i * 6} width={18} height={40 + i * 6} rx={3} fill="#efe6d4" />
          <ellipse cx={x + 9} cy={1452 - i * 6} rx={4} ry={8} fill="#ffcf7a" opacity={0.6 + 0.4 * Math.sin(t * 9 + i)} />
        </g>
      ))}
      <rect x={520} y={1488} width={44} height={14} rx={4} fill="#14161c" />
      <circle cx={620} cy={1494} r={12} fill="none" stroke="#d4a45b" strokeWidth={4} />
    </Layer>
    {/* lights: floor lamp + candles (warm), city (cold). warmth dims the interior lights */}
    <LampLight x={35} y={870} r={520} color="#ffcf8a" strength={0.35 + 0.65 * warmth} poolY={1300} poolW={360} />
    <LampLight x={480} y={1450} r={220} color="#ffcf8a" strength={0.6} />
    <rect x={-800} y={-400} width={2700} height={2800} fill="#e7a35c" opacity={0.12 * warmth} style={{mixBlendMode: 'soft-light'}} />
    <rect x={-800} y={-400} width={2700} height={2800} fill="#0a1a3a" opacity={0.25 * (1 - warmth)} style={{mixBlendMode: 'multiply'}} />
  </>
);

export const PenthouseFrontV2: React.FC<{warmth: number}> = ({warmth}) => (
  <Layer depth={1.6} blur={14}>
    <path d="M 760 1650 Q 760 1600 820 1600 L 1500 1600 L 1500 1900 L 760 1900 Z" fill={warmth > 0.5 ? '#3c3a40' : '#20242f'} />
    <rect x={880} y={1560} width={140} height={90} rx={30} fill="#cfc6b2" opacity={0.8} />
  </Layer>
);

/* ------------------------------------------------------------------ 5. PARK AT SUNSET */
const Tree: React.FC<{x: number; y: number; s: number; seed: number; dark?: boolean}> = ({x, y, s, seed, dark}) => {
  const r = rng(seed);
  const leaves = Array.from({length: 22}, () => ({dx: (r() - 0.5) * 300, dy: -r() * 260, rr: 50 + r() * 60, k: r()}));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -16 0 Q -10 -120 -24 -260 L 10 -260 Q 4 -140 16 0 Z" fill={dark ? '#2a1e1a' : '#4a3226'} stroke={OL} strokeWidth={4} />
      <path d="M -6 -180 Q -60 -230 -110 -250 M 4 -200 Q 60 -250 100 -260" stroke={dark ? '#2a1e1a' : '#4a3226'} strokeWidth={10} fill="none" strokeLinecap="round" />
      {leaves.map((l, i) => (
        <circle key={i} cx={l.dx} cy={-300 + l.dy} r={l.rr} fill={dark ? '#2b3a26' : l.k > 0.6 ? '#7a8a3a' : l.k > 0.3 ? '#5f7a34' : '#4a6430'} />
      ))}
      {/* sun-lit edge of the crown */}
      {leaves.slice(0, 8).map((l, i) => (
        <circle key={`h${i}`} cx={l.dx + 20} cy={-310 + l.dy} r={l.rr * 0.5} fill="#e8b35a" opacity={dark ? 0.1 : 0.35} />
      ))}
    </g>
  );
};
export const ParkV2: React.FC<{t: number}> = ({t}) => {
  const r = rng(5);
  const leaves = Array.from({length: 30}, () => ({x: r() * 1300 - 100, y: r() * 1700, s: 0.6 + r() * 0.8, p: r() * 6}));
  return (
    <>
      <Layer depth={0.12}>
        <rect x={-600} y={-300} width={2300} height={2600} fill="url(#sunsetSky)" />
        <circle cx={620} cy={930} r={130} fill="#ffe6b0" />
        <circle cx={620} cy={930} r={520} fill="url(#sunGlow)" style={{mixBlendMode: 'screen'}} />
        <City t={t} y={1060} seed={63} scale={0.5} color="#8a5c62" hazeAmt={0.15} haze="#e08a56" lit={0.15} />
      </Layer>
      <Layer depth={0.35}>
        {Array.from({length: 7}, (_, i) => (
          <Tree key={i} x={-260 + i * 260} y={1110} s={0.55} seed={i + 10} dark />
        ))}
        <rect x={-600} y={1060} width={2300} height={80} fill="#e08a56" opacity={0.18} />
      </Layer>
      <Layer depth={0.7}>
        <rect x={-600} y={1080} width={2300} height={1300} fill="#5b6b38" />
        {/* grass tufts in perspective */}
        {Array.from({length: 120}, (_, i) => {
          const rr = rng(i + 300);
          const gx = rr() * 2000 - 400;
          const gy = 1100 + Math.pow(rr(), 1.5) * 900;
          const s = 0.4 + ((gy - 1100) / 900) * 1.4;
          return <path key={i} d={`M ${gx} ${gy} l ${-4 * s} ${-16 * s} M ${gx} ${gy} l ${2 * s} ${-20 * s} M ${gx} ${gy} l ${7 * s} ${-14 * s}`} stroke={rr() > 0.5 ? '#7a8a42' : '#46562a'} strokeWidth={2.5 * s} />;
        })}
        {/* stone path converging to the horizon */}
        <path d="M 300 2300 Q 500 1500 575 1090 L 650 1090 Q 780 1500 1060 2300 Z" fill="#c2a27a" />
        {Array.from({length: 14}, (_, i) => {
          const k = i / 14;
          const yy = 1100 + Math.pow(k, 1.6) * 1200;
          const half = 40 + k * 380;
          return <path key={i} d={`M ${612 - half} ${yy} Q 612 ${yy + 6 + k * 10} ${612 + half} ${yy}`} stroke="#8c7356" strokeWidth={2 + k * 4} fill="none" opacity={0.8} />;
        })}
        <Tree x={-60} y={1300} s={1.25} seed={3} />
        <Tree x={1120} y={1320} s={1.3} seed={4} />
        {/* lamps */}
        {[90, 990].map((x) => (
          <g key={x}>
            <rect x={x} y={760} width={12} height={540} fill="#2c2a2a" stroke={OL} strokeWidth={2} />
            <path d={`M ${x - 20} 760 L ${x + 32} 760 L ${x + 22} 724 L ${x - 10} 724 Z`} fill="#2c2a2a" />
            <circle cx={x + 6} cy={770} r={12} fill="#ffe2a8" />
          </g>
        ))}
      </Layer>
      <Layer depth={1}>
        {/* bench with its long sunset shadow (sun behind, shadow toward camera) */}
        <path d="M 200 1490 L 900 1490 L 1060 1700 L 60 1700 Z" fill="#1d2410" opacity={0.35} />
        <rect x={180} y={1190} width={720} height={22} rx={8} fill="#8a5a3a" stroke={OL} strokeWidth={4} />
        <rect x={180} y={1240} width={720} height={22} rx={8} fill="#8a5a3a" stroke={OL} strokeWidth={4} />
        <rect x={170} y={1330} width={740} height={28} rx={8} fill="#7b5236" stroke={OL} strokeWidth={4} />
        <rect x={170} y={1330} width={740} height={8} rx={4} fill="#e8b35a" opacity={0.4} />
        {[220, 860].map((x) => (
          <path key={x} d={`M ${x} 1358 L ${x} 1490 M ${x - 20} 1490 L ${x + 20} 1490`} stroke="#2e2a28" strokeWidth={14} />
        ))}
      </Layer>
      <Layer depth={1.1}>
        {leaves.map((l, i) => {
          const x = ((l.x + t * 50 * l.s + 100) % 1400) - 100;
          const y = (l.y + Math.sin(t * 1.5 + l.p) * 30 + t * 26) % 1900;
          return <ellipse key={i} cx={x} cy={y} rx={10 * l.s} ry={5 * l.s} fill={i % 3 ? '#d98a3a' : '#e7b65c'} opacity={0.85} transform={`rotate(${t * 60 + i * 30} ${x} ${y})`} />;
        })}
      </Layer>
      {/* golden backlight wash from the sun position, not a global filter */}
      <circle cx={620} cy={930} r={900} fill="url(#warmFall)" opacity={0.35} style={{mixBlendMode: 'screen'}} />
    </>
  );
};

export const ParkFrontV2: React.FC = () => (
  <Layer depth={1.7} blur={14}>
    {[0, 1, 2, 3, 4].map((i) => (
      <ellipse key={i} cx={-60 + i * 80} cy={1800 - i * 26} rx={130} ry={60} fill={i % 2 ? '#5f6a2a' : '#7a5a2e'} opacity={0.95} />
    ))}
    <ellipse cx={1080} cy={260} rx={180} ry={100} fill="#6a5a2a" opacity={0.85} />
  </Layer>
);

/* ------------------------------------------------------------------ 7/8. ROOFTOP over a deep city */
export const RooftopV2: React.FC<{t: number; calm?: number}> = ({t, calm = 0}) => {
  const m = 1 - 0.7 * calm;
  return (
    <>
      <Layer depth={0.08}>
        <rect x={-900} y={-700} width={2900} height={3300} fill="url(#nightSkyV2)" />
        {Array.from({length: 70}, (_, i) => {
          const r = rng(i + 3);
          return <circle key={i} cx={r() * 2000 - 500} cy={r() * 1000 - 300} r={1 + r() * 1.8} fill="#fff" opacity={0.25 + 0.3 * Math.sin(t * m + i)} />;
        })}
      </Layer>
      <Layer depth={0.2}>
        <City t={t * m} y={1120} seed={71} scale={0.45} color="#26365e" hazeAmt={0.35} lit={0.8} />
      </Layer>
      <Layer depth={0.35}>
        <City t={t * m} y={1180} seed={83} scale={0.7} color="#16203e" hazeAmt={0.15} lit={0.6} />
        <rect x={-900} y={1180} width={2900} height={90} fill="url(#waterV2)" />
      </Layer>
      <Layer depth={0.6}>
        <City t={t * m} y={1360} seed={97} scale={1.1} color="#0c1326" lit={0.4} />
      </Layer>
      <Layer depth={1}>
        <rect x={-900} y={1440} width={2900} height={1000} fill="#141925" />
        <rect x={-900} y={1440} width={2900} height={8} fill="#2a3246" />
        {/* rooftop details: vents and a light that casts the character's shadow */}
        <rect x={-300} y={1360} width={160} height={90} fill="#1e2433" stroke={OL} strokeWidth={4} />
        <rect x={1060} y={1340} width={120} height={110} fill="#1e2433" stroke={OL} strokeWidth={4} />
      </Layer>
    </>
  );
};

export const RailingV2: React.FC<{depth?: number}> = ({depth = 0.95}) => (
  <Layer depth={depth}>
    <rect x={-900} y={1330} width={2900} height={14} rx={7} fill="#3a4152" stroke={OL} strokeWidth={4} />
    <rect x={-900} y={1330} width={2900} height={4} fill="#8fa6d8" opacity={0.35} />
    {Array.from({length: 32}, (_, i) => (
      <rect key={i} x={-860 + i * 92} y={1344} width={8} height={104} fill="#2a3040" />
    ))}
    <rect x={-900} y={1440} width={2900} height={10} fill="#3a4152" />
  </Layer>
);
