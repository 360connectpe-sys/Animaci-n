import React from 'react';
import {Layer} from '../../por-esos-ojos/core/camera';
import {INK} from '../../colapso/components/Stickman';
import {mix} from '../../colapso/components/ParkBackground';
import {Glow} from '../../aquelnap/env/World';
import {Skyline} from '../../lacancion/env/Places';
import {DREAM, REAL} from '../data/timeline';

/* ================================================================== city bus at sunrise: seats, poles, a big window with the city sliding by */
export const BUS = {feetY: 1840, seatH: 210, winTop: 420, winBottom: 1120};
export const Bus: React.FC<{t: number; speed?: number}> = ({t, speed = 1}) => {
  const off = t * 260 * speed;
  return (
    <g>
      <rect x={-1300} y={-900} width={3700} height={3600} fill="#C9C2B4" />
      {/* the window: city outside at sunrise */}
      <svg x={-300} y={BUS.winTop} width={1700} height={BUS.winBottom - BUS.winTop} viewBox={`0 0 1700 ${BUS.winBottom - BUS.winTop}`} overflow="hidden">
        <defs>
          <linearGradient id="bus-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8FB8E8" />
            <stop offset="1" stopColor={REAL.orange} />
          </linearGradient>
        </defs>
        <rect width={1700} height={700} fill="url(#bus-sky)" />
        <circle cx={1300} cy={520} r={90} fill="#FFE6A8" opacity={0.9} />
        <g transform={`translate(${-(off * 0.25) % 1200} 0)`}>
          <Skyline t={t} base={640} seed={701} n={40} w={110} x0={-200} hMin={200} hMax={480} fill="#7A8AB0" win="#FFE6A8" winK={0.3} />
        </g>
        <g transform={`translate(${-(off * 0.7) % 1400} 0)`}>
          {Array.from({length: 12}).map((_, i) => {
            const x = i * 320;
            return (
              <g key={i}>
                <rect x={x} y={330} width={300} height={370} fill={['#E8A36A', '#5A7AA0', '#D8C0A0', '#7A5A8A'][i % 4]} stroke={INK} strokeWidth={5} />
                <rect x={x + 30} y={520} width={240} height={160} fill="#FFF1D0" opacity={0.6} stroke={INK} strokeWidth={4} />
                <path d={`M ${x + 20} 520 L ${x + 280} 520 L ${x + 260} 480 L ${x + 40} 480 Z`} fill={['#E84E9D', '#45DCE5', '#FFC76B', '#58BFA1'][i % 4]} stroke={INK} strokeWidth={4} />
                <path d={`M ${x + 310} 700 L ${x + 310} 380`} stroke="#3A3A4A" strokeWidth={8} />
                <circle cx={x + 310} cy={370} r={20} fill="#FFE6A8" opacity={0.6} />
              </g>
            );
          })}
        </g>
        <rect width={1700} height={700} fill="#ffffff" opacity={0.07} />
      </svg>
      <rect x={-300} y={BUS.winTop} width={1700} height={BUS.winBottom - BUS.winTop} fill="none" stroke="#5A5A64" strokeWidth={26} />
      {[250, 820].map((x) => <rect key={x} x={x - 12} y={BUS.winTop} width={24} height={BUS.winBottom - BUS.winTop} fill="#5A5A64" />)}
      {/* sunbeams through the windows */}
      <g style={{mixBlendMode: 'screen'}}>
        {[0, 1, 2].map((i) => <path key={i} d={`M ${-100 + i * 500} ${BUS.winTop} L ${200 + i * 500} ${BUS.winTop} L ${500 + i * 500} 1900 L ${200 + i * 500} 1900 Z`} fill="#FFD9A0" opacity={0.13} />)}
      </g>
      {/* poles and straps */}
      {[-120, 1180].map((x) => <rect key={x} x={x - 12} y={0} width={24} height={1900} fill="#D8D4C8" stroke={INK} strokeWidth={5} />)}
      <path d="M -300 240 L 1500 240" stroke="#D8D4C8" strokeWidth={20} />
      {[100, 400, 700, 1000].map((x, i) => (
        <g key={x} transform={`rotate(${Math.sin(t * 2 + i) * 5} ${x} 240)`}>
          <path d={`M ${x} 240 L ${x} 330`} stroke="#4A4A54" strokeWidth={6} />
          <ellipse cx={x} cy={352} rx={24} ry={28} fill="none" stroke="#4A4A54" strokeWidth={8} />
        </g>
      ))}
      {/* seats */}
      <rect x={-1300} y={1380} width={3700} height={1600} fill="#8A8478" />
      {[-60, 300, 660, 1020].map((x) => (
        <g key={x}>
          <rect x={x - 150} y={BUS.feetY - BUS.seatH - 380} width={300} height={400} rx={40} fill="#3A5A8A" stroke={INK} strokeWidth={7} />
          <rect x={x - 160} y={BUS.feetY - BUS.seatH - 20} width={320} height={60} rx={20} fill="#2E4A74" stroke={INK} strokeWidth={7} />
        </g>
      ))}
    </g>
  );
};

/* ================================================================== the dream world: mountains, clouds, lake, flower field, one tree */
export const DREAM_Y = 1640;
export const DreamLand: React.FC<{t: number; dawn?: number; paths?: number}> = ({t, dawn = 0, paths = 0}) => {
  const sky0 = mix(DREAM.sky, '#9AB8F0', dawn);
  const sky1 = mix(DREAM.white, DREAM.gold, dawn);
  return (
    <g>
      <defs>
        <linearGradient id="dl-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky0} />
          <stop offset="0.7" stopColor={mix(DREAM.pink, '#FFC8A0', dawn)} />
          <stop offset="1" stopColor={sky1} />
        </linearGradient>
        <linearGradient id="dl-lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mix('#BFEAF6', '#FFE0B0', dawn)} />
          <stop offset="1" stopColor={mix(DREAM.sky, '#E8A080', dawn)} />
        </linearGradient>
      </defs>
      <rect x={-1300} y={-900} width={3700} height={3600} fill="url(#dl-sky)" />
      <Layer depth={0.04}>
        <Glow x={860} y={720 + 120 * dawn} r={480} c={DREAM.gold} o={0.6} />
        <circle cx={860} cy={720 + 120 * dawn} r={120} fill="#FFF4D8" />
        {[[-300, 300, 360], [500, 220, 300], [1300, 360, 340], [200, 520, 260]].map(([x, y, w], i) => (
          <g key={i} transform={`translate(${(t * (10 + i * 3)) % 400 - 200} 0)`}>
            <ellipse cx={x} cy={y} rx={w} ry={70} fill="#FFFFFF" opacity={0.85} />
            <ellipse cx={x + w * 0.3} cy={y - 50} rx={w * 0.5} ry={70} fill="#FFFFFF" opacity={0.85} />
            <ellipse cx={x - w * 0.35} cy={y - 26} rx={w * 0.4} ry={56} fill="#FFFFFF" opacity={0.85} />
          </g>
        ))}
        {[0, 1, 2].map((i) => {
          const x = ((t * 60 + i * 300) % 2000) - 500;
          const f = Math.sin(t * 8 + i) * 8;
          return <path key={i} d={`M ${x} ${420 + i * 50} q 14 ${-10 - f} 28 0 q 14 ${-10 - f} 28 0`} stroke="#3A4A6A" strokeWidth={4} fill="none" />;
        })}
      </Layer>
      <Layer depth={0.1}>
        <path d="M -1300 1080 L -800 600 L -500 820 L -100 480 L 300 860 L 700 540 L 1100 840 L 1500 560 L 2400 1080 Z" fill={mix(DREAM.lavender, '#C8A0C0', dawn)} stroke={INK} strokeWidth={5} />
        <path d="M -100 480 L -30 560 L -150 590 Z M 700 540 L 780 630 L 640 640 Z M 1500 560 L 1570 650 L 1430 650 Z" fill="#fff" />
      </Layer>
      <Layer depth={0.2}>
        <path d="M -1300 1180 Q -700 900 -200 1060 Q 300 1200 800 980 Q 1300 840 2400 1160 L 2400 1300 L -1300 1300 Z" fill={DREAM.emerald} stroke={INK} strokeWidth={5} />
        {Array.from({length: 16}).map((_, i) => <path key={i} d={`M ${-1000 + i * 230} ${1180 - (i % 3) * 30} l 30 -100 l 30 100 Z`} fill="#3A8A6A" stroke={INK} strokeWidth={4} />)}
      </Layer>
      {/* the lake with reflections */}
      <rect x={-1300} y={1260} width={3700} height={200} fill="url(#dl-lake)" />
      <ellipse cx={860} cy={1300} rx={60} ry={14} fill="#FFF4D8" opacity={0.8} />
      {Array.from({length: 10}).map((_, i) => <rect key={i} x={-800 + i * 300 + Math.sin(t + i) * 20} y={1290 + (i % 4) * 36} width={120} height={5} rx={3} fill="#fff" opacity={0.5} />)}
      {/* meadow */}
      <rect x={-1300} y={1440} width={3700} height={1500} fill="#7ACB8E" />
      <rect x={-1300} y={1440} width={3700} height={30} fill="#5AB074" />
      {/* paths to possibilities */}
      {paths > 0 && [-500, 120, 760, 1400].map((x, i) => (
        <path key={i} d={`M 540 2200 Q ${(540 + x) / 2} 1700 ${x} 1450`} stroke="#F3E5CD" strokeWidth={60 * paths} fill="none" opacity={0.85} strokeLinecap="round" />
      ))}
      {/* flowers + grass moving in the same wind (blowing right) */}
      {Array.from({length: 60}).map((_, i) => {
        const x = -1200 + ((i * 113) % 3500);
        const y = 1480 + ((i * 71) % 500);
        const sw = Math.sin(t * 1.8 + x * 0.01) * 8 + 4;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${sw})`}>
            <path d="M 0 0 L 0 -40" stroke="#3A8A5A" strokeWidth={4} />
            <circle cx={0} cy={-46} r={9} fill={[DREAM.pink, '#FFFFFF', DREAM.gold, DREAM.lavender][i % 4]} stroke={INK} strokeWidth={2.5} />
          </g>
        );
      })}
      {/* butterflies */}
      {[0, 1].map((i) => {
        const x = 200 + i * 500 + Math.sin(t * 0.7 + i) * 200;
        const y = 1350 + Math.cos(t * 0.9 + i) * 80;
        const w = Math.abs(Math.sin(t * 12 + i)) * 16 + 4;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <ellipse cx={-w / 2} cy={0} rx={w} ry={12} fill={DREAM.pink} />
            <ellipse cx={w / 2} cy={0} rx={w} ry={12} fill={DREAM.lavender} />
          </g>
        );
      })}
      {/* drifting light particles */}
      {Array.from({length: 26}).map((_, i) => <circle key={i} cx={-200 + ((i * 157 + t * 20) % 1500)} cy={500 + ((i * 263 + t * 12) % 1300)} r={3 + (i % 3)} fill="#FFF8DC" opacity={0.7} />)}
    </g>
  );
};

/** A single tree that casts its shadow to the right (sun on the left). */
export const DreamTree: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={180} cy={14} rx={330} ry={44} fill="#2A6A4A" opacity={0.35} />
    <path d="M -24 0 L -14 -420 L 14 -420 L 24 0 Z" fill="#6A4A30" stroke={INK} strokeWidth={6} />
    <g transform={`rotate(${Math.sin(t * 1.2) * 2} 0 -420)`}>
      {[[-150, -480, 150], [130, -500, 160], [0, -640, 170], [-80, -580, 130], [90, -620, 120]].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? '#4AAE7A' : '#5AC08A'} stroke={INK} strokeWidth={6} />
      ))}
      <circle cx={-170} cy={-560} r={60} fill="#FFF4D8" opacity={0.18} />
    </g>
  </g>
);
