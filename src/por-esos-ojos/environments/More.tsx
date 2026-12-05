import React from 'react';
import {Layer, rng} from '../core/camera';
import {PAL} from '../core/theme';
import {Skyline} from './Environments';

/** Scene 3A: elegant dressing room with a mirror, rack of dark clothes and warm spots. */
export const DressingRoom: React.FC<{t: number}> = ({t}) => (
  <>
    <Layer depth={0.5}>
      <rect x={-400} y={-200} width={1900} height={2400} fill="#2a2118" />
      <rect x={-400} y={-200} width={1900} height={2400} fill="url(#goldWash)" />
      {[-40, 180, 400, 620, 840, 1060].map((x) => (
        <rect key={x} x={x} y={-200} width={6} height={1700} fill="#3a2d20" />
      ))}
      {/* rack of clothes */}
      <rect x={60} y={620} width={460} height={10} rx={5} fill={PAL.gold} />
      {Array.from({length: 7}, (_, i) => (
        <g key={i}>
          <path d={`M ${90 + i * 60} 630 q 10 -16 20 0`} stroke="#9a8a6a" strokeWidth={3} fill="none" />
          <path d={`M ${70 + i * 60} 640 L ${130 + i * 60} 640 L ${126 + i * 60} 900 L ${74 + i * 60} 900 Z`} fill={i % 2 ? '#15161b' : '#202128'} />
        </g>
      ))}
      <rect x={-400} y={1400} width={1900} height={900} fill="#1c1510" />
    </Layer>
    <Layer depth={0.85}>
      {/* tall mirror with reflection sheen */}
      <rect x={640} y={420} width={330} height={980} rx={14} fill="#33404f" stroke="#c9a45c" strokeWidth={10} />
      <path d={`M ${680 + ((t * 40) % 200)} 440 l 80 0 l -160 940 l -80 0 Z`} fill="#fff" opacity={0.08} />
      {[200, 560, 900].map((x) => (
        <circle key={x} cx={x} cy={-40} r={260} fill="url(#lampGlow)" style={{mixBlendMode: 'screen'}} />
      ))}
    </Layer>
  </>
);

/** Luxury car (unbranded) seen from the side; `x` is the front bumper. */
export const LuxuryCar: React.FC<{x: number; y: number; scale?: number; shine?: number; door?: number}> = ({x, y, scale = 1, shine = 0, door = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx={420} cy={4} rx={430} ry={18} fill="#000" opacity={0.5} />
    <path d="M 0 -60 Q 0 -120 70 -130 L 230 -150 Q 300 -230 430 -236 L 560 -236 Q 640 -232 700 -160 L 800 -146 Q 850 -140 850 -90 L 850 -40 Q 850 -14 820 -14 L 20 -14 Q 0 -14 0 -40 Z" fill="#0d0e12" stroke={PAL.outline} strokeWidth={8} strokeLinejoin="round" />
    <path d="M 250 -150 Q 310 -218 430 -222 L 480 -222 L 480 -150 Z" fill="#1d2a3a" />
    <path d="M 500 -222 L 560 -222 Q 630 -218 680 -158 L 500 -150 Z" fill="#1d2a3a" />
    <path d={`M ${120 + shine * 600} -120 l 120 0 l -60 100 l -120 0 Z`} fill="#fff" opacity={0.08} />
    <path d="M 40 -96 Q 400 -112 820 -100" stroke="#3a3f4c" strokeWidth={4} fill="none" />
    <rect x={10} y={-88} width={46} height={14} rx={6} fill="#f6efd8" />
    <rect x={812} y={-92} width={36} height={14} rx={6} fill="#c0392b" />
    {/* door panel (opens toward the camera as a wipe) */}
    <path d="M 490 -150 L 490 -20" stroke="#2b2f3a" strokeWidth={4} />
    {[180, 660].map((cx) => (
      <g key={cx} transform={`translate(${cx} -24)`}>
        <circle r={64} fill="#0b0c0f" stroke={PAL.outline} strokeWidth={8} />
        <circle r={40} fill="#555a66" />
        <circle r={12} fill="#c8ccd6" />
      </g>
    ))}
    {door > 0 && <rect x={260} y={-260} width={480 * door} height={300} fill="#0d0e12" stroke={PAL.outline} strokeWidth={8} opacity={0.95} />}
  </g>
);

/** Scene 3B: private parking garage with concrete pillars and ceiling lights. */
export const Parking: React.FC<{t: number}> = ({t}) => (
  <>
    <Layer depth={0.4}>
      <rect x={-1400} y={-200} width={4000} height={2400} fill="#1a1c22" />
      {Array.from({length: 14}, (_, i) => (
        <g key={i}>
          <rect x={-1300 + i * 300} y={300} width={70} height={1200} fill="#2b2e36" />
          <rect x={-1300 + i * 300} y={300} width={70} height={60} fill="#e7a35c" opacity={0.15} />
          <rect x={-1340 + i * 300} y={260} width={150} height={14} rx={6} fill="#f5e6c8" />
          <ellipse cx={-1265 + i * 300} cy={300} rx={140} ry={40} fill="#f5d9a0" opacity={0.18} />
        </g>
      ))}
    </Layer>
    <Layer depth={1}>
      <rect x={-1400} y={1440} width={4000} height={800} fill="#22252c" />
      {Array.from({length: 20}, (_, i) => (
        <rect key={i} x={-1300 + i * 220} y={1560} width={120} height={8} fill="#d8c27a" opacity={0.5} />
      ))}
      <rect x={-1400} y={1440} width={4000} height={60} fill="#e7a35c" opacity={0.06} />
    </Layer>
  </>
);

/** Scene 6: symbolic night path: dark trees with volume, soft fog, a warm light source at the end of the path. */
export const NightPath: React.FC<{t: number}> = ({t}) => {
  const r = rng(11);
  const trees = Array.from({length: 13}, (_, i) => ({x: -400 + i * 170 + r() * 60, h: 620 + r() * 460, w: 26 + r() * 26, k: r()}));
  return (
    <>
      <Layer depth={0.15}>
        <rect x={-900} y={-300} width={3000} height={2600} fill="#0a1124" />
        <circle cx={1250} cy={1180} r={900} fill="url(#pathLight)" />
        <circle cx={1250} cy={1240} r={70} fill="#fff1cf" />
      </Layer>
      <Layer depth={0.4}>
        {trees.map((tr, i) => (
          <g key={i}>
            <path d={`M ${tr.x} 1420 L ${tr.x + 8} ${1420 - tr.h} L ${tr.x + tr.w} ${1420 - tr.h} L ${tr.x + tr.w + 8} 1420 Z`} fill="#121a30" />
            <path d={`M ${tr.x + tr.w / 2} ${1420 - tr.h * 0.7} q -60 -60 -120 -70 M ${tr.x + tr.w / 2} ${1420 - tr.h * 0.8} q 60 -50 110 -60`} stroke="#121a30" strokeWidth={10} fill="none" />
            {[0, 1, 2, 3].map((j) => (
              <circle key={j} cx={tr.x + tr.w / 2 + (j - 1.5) * 70} cy={1420 - tr.h - 40 + (j % 2) * 50} r={110 + tr.k * 40} fill={j % 2 ? '#131c33' : '#17213c'} />
            ))}
            {/* light from the path end catches the right edge of each crown */}
            <circle cx={tr.x + tr.w / 2 + 90} cy={1420 - tr.h} r={60} fill="#d4a45b" opacity={0.1 + 0.1 * (i / 13)} />
          </g>
        ))}
      </Layer>
      <Layer depth={0.8}>
        <rect x={-900} y={1400} width={3000} height={1000} fill="#0d1322" />
        <path d="M -900 1520 Q 400 1420 1700 1400 L 1700 1460 Q 400 1500 -900 1620 Z" fill="#2a2f42" />
        <path d="M -900 1520 Q 400 1420 1700 1400" stroke="#d4a45b" strokeWidth={4} opacity={0.35} fill="none" />
        {Array.from({length: 26}, (_, i) => (
          <ellipse key={i} cx={-800 + i * 100} cy={1500 - i * 3.6} rx={30} ry={8} fill="#3a4058" opacity={0.7} />
        ))}
        {[0, 1, 2].map((i) => (
          <ellipse key={`f${i}`} cx={((i * 700 + t * 30) % 2600) - 600} cy={1400 + i * 40} rx={700} ry={90} fill="#8fa3c8" opacity={0.07} filter="url(#blur24)" />
        ))}
      </Layer>
    </>
  );
};

/** Scene 7/8: rooftop with railing, city skyline in several depths, night sky. */
export const Rooftop: React.FC<{t: number; calm?: number}> = ({t, calm = 0}) => {
  const motion = 1 - 0.7 * calm;
  return (
    <>
      <Layer depth={0.1}>
        <rect x={-800} y={-600} width={2800} height={3200} fill="url(#nightSky)" />
        {Array.from({length: 60}, (_, i) => {
          const r = rng(i + 3);
          return <circle key={i} cx={r() * 1800 - 400} cy={r() * 900 - 200} r={1 + r() * 2} fill="#fff" opacity={0.3 + 0.3 * Math.sin(t * motion + i)} />;
        })}
      </Layer>
      <Layer depth={0.25}>
        <Skyline t={t * motion} y={1180} seed={71} color="#1a2440" scale={0.55} lit={0.6} />
      </Layer>
      <Layer depth={0.45}>
        <Skyline t={t * motion} y={1240} seed={83} color="#121a30" scale={0.85} lit={0.5} />
      </Layer>
      <Layer depth={0.7}>
        <Skyline t={t * motion} y={1320} seed={97} color="#0c1222" scale={1.2} lit={0.35} />
      </Layer>
      <Layer depth={1}>
        <rect x={-800} y={1440} width={2800} height={900} fill="#151a26" />
        <rect x={-800} y={1440} width={2800} height={10} fill="#2a3246" />
      </Layer>
    </>
  );
};

export const RooftopRailing: React.FC = () => (
  <Layer depth={1.25}>
    <rect x={-800} y={1330} width={2800} height={16} rx={8} fill="#3a4152" stroke={PAL.outline} strokeWidth={5} />
    {Array.from({length: 30}, (_, i) => (
      <rect key={i} x={-760 + i * 100} y={1346} width={10} height={200} fill="#2a3040" />
    ))}
    <rect x={-800} y={1540} width={2800} height={14} fill="#3a4152" />
  </Layer>
);

/** Floating light particles. `origin` spawn area; `spread` 0..1 dispersion progress. */
export const Particles: React.FC<{t: number; cx: number; cy: number; w: number; h: number; n?: number; spread?: number; seed?: number; color?: string; opacity?: number}> = ({
  t,
  cx,
  cy,
  w,
  h,
  n = 60,
  spread = 0,
  seed = 1,
  color = '#ffd98c',
  opacity = 1,
}) => {
  const r = rng(seed);
  return (
    <g style={{mixBlendMode: 'screen'}}>
      {Array.from({length: n}, (_, i) => {
        const px = cx + (r() - 0.5) * w;
        const py = cy + (r() - 0.5) * h;
        const vx = (r() - 0.3) * 520;
        const vy = -(r() * 380 + 60);
        const ph = r() * 6;
        const x = px + vx * spread + Math.sin(t * 1.3 + ph) * 12;
        const y = py + vy * spread + Math.cos(t * 1.1 + ph) * 10;
        const s = 2 + r() * 5;
        return <circle key={i} cx={x} cy={y} r={s} fill={color} opacity={opacity * (0.4 + 0.6 * Math.abs(Math.sin(t * 2 + ph)))} />;
      })}
    </g>
  );
};

export const MoreDefs: React.FC = () => (
  <defs>
    <linearGradient id="goldWash" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#e7a35c" stopOpacity={0.25} />
      <stop offset="1" stopColor="#e7a35c" stopOpacity={0} />
    </linearGradient>
    <radialGradient id="pathLight" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#ffe2a8" stopOpacity={0.9} />
      <stop offset="0.4" stopColor="#d4a45b" stopOpacity={0.35} />
      <stop offset="1" stopColor="#d4a45b" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#060a14" />
      <stop offset="0.7" stopColor="#101827" />
      <stop offset="1" stopColor="#24304a" />
    </linearGradient>
    <filter id="rimLight" x="-20%" y="-20%" width="140%" height="140%">
      <feMorphology in="SourceAlpha" operator="dilate" radius={4} result="fat" />
      <feFlood floodColor="#7fa6e8" floodOpacity={0.55} />
      <feComposite in2="fat" operator="in" result="rim" />
      <feGaussianBlur in="rim" stdDeviation={3} result="rimSoft" />
      <feMerge>
        <feMergeNode in="rimSoft" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id="silhouette">
      <feFlood floodColor="#06080d" />
      <feComposite in2="SourceAlpha" operator="in" />
    </filter>
  </defs>
);
