import React from 'react';
import {Layer, rng} from '../../por-esos-ojos/core/camera';
import {City, RainStreaks} from '../../por-esos-ojos/environments/kit';
import {PAL} from '../core/timeline';

const OL = '#0b0d18';

export const NeoDefs: React.FC = () => (
  <defs>
    <linearGradient id="n-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={PAL.night} />
      <stop offset="0.6" stopColor={PAL.deep} />
      <stop offset="1" stopColor={PAL.muted} />
    </linearGradient>
    <linearGradient id="n-wet" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#2a3050" />
      <stop offset="1" stopColor="#0d1020" />
    </linearGradient>
    <linearGradient id="n-dawn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#252B45" />
      <stop offset="0.45" stopColor="#9385A6" />
      <stop offset="0.8" stopColor="#D5A38B" />
      <stop offset="1" stopColor="#F1D5B5" />
    </linearGradient>
    <radialGradient id="n-glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#ffd9a0" stopOpacity={0.85} />
      <stop offset="1" stopColor="#ffd9a0" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="n-cool" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#9fb4ff" stopOpacity={0.6} />
      <stop offset="1" stopColor="#9fb4ff" stopOpacity={0} />
    </radialGradient>
    <filter id="n-blur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation={14} />
    </filter>
    <filter id="n-blurS" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation={5} />
    </filter>
  </defs>
);

/** A faceless passer-by silhouette (for crowds). */
const Person: React.FC<{x: number; y: number; s: number; c: string; step: number}> = ({x, y, s, c, step}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-232} rx={22} ry={26} fill={c} />
    <rect x={-26} y={-208} width={52} height={104} rx={20} fill={c} />
    <path d={`M -10 -104 L ${-14 + step} 0 M 10 -104 L ${14 - step} 0`} stroke={c} strokeWidth={14} strokeLinecap="round" />
  </g>
);

/* ---------------- Scene 3: train station on a rainy afternoon ---------------- */
export const StationV: React.FC<{t: number; warm: number}> = ({t, warm}) => {
  const r = rng(14);
  const crowd = Array.from({length: 9}, (_, i) => ({x: -200 + i * 170 + r() * 60, s: 0.5 + r() * 0.25, c: i % 2 ? '#1b2036' : '#232a46', v: 12 + r() * 14, ph: r() * 6}));
  return (
    <>
      <Layer depth={0.15}>
        <rect x={-700} y={-300} width={2500} height={2800} fill="url(#n-sky)" />
        <City t={t} y={1000} seed={26} scale={0.7} color="#3a3f5e" hazeAmt={0.35} haze={PAL.muted} lit={0.4} />
        <rect x={-700} y={820} width={2500} height={400} fill={PAL.muted} opacity={0.35} />
      </Layer>
      <Layer depth={0.45}>
        {/* tracks converge toward the vanishing point */}
        <rect x={-700} y={1150} width={2500} height={420} fill="#171a2c" />
        {[-1, 0, 1].map((k) => (
          <g key={k}>
            <path d={`M ${540 + k * 40} 1150 L ${540 + k * 520} 1580`} stroke="#6a6f95" strokeWidth={6} />
            <path d={`M ${540 + k * 40 + 36} 1150 L ${540 + k * 520 + 160} 1580`} stroke="#6a6f95" strokeWidth={6} />
          </g>
        ))}
        {Array.from({length: 12}, (_, i) => {
          const k = Math.pow((i + 1) / 12, 1.7);
          return <line key={i} x1={-700} y1={1150 + k * 420} x2={1800} y2={1150 + k * 420} stroke="#2c3050" strokeWidth={2 + k * 6} opacity={0.7} />;
        })}
        {/* waiting train on the far track, lit windows */}
        <rect x={-100} y={880} width={1400} height={210} rx={14} fill="#2c3252" stroke={OL} strokeWidth={5} />
        {Array.from({length: 10}, (_, i) => (
          <rect key={i} x={-60 + i * 138} y={920} width={96} height={86} rx={8} fill="#e9c27a" opacity={0.75} />
        ))}
        <rect x={-100} y={1040} width={1400} height={22} fill="#d5a38b" opacity={0.55} />
        {/* canopy with columns */}
        <path d="M -700 360 L 1800 360 L 1800 440 L -700 470 Z" fill="#1a1f36" stroke={OL} strokeWidth={5} />
        {[60, 360, 660, 960].map((x) => (
          <g key={x}>
            <rect x={x} y={440} width={30} height={1000} fill="#232845" stroke={OL} strokeWidth={4} />
            <rect x={x - 12} y={1400} width={54} height={24} fill="#2d3354" />
          </g>
        ))}
        {/* station clock and sign */}
        <circle cx={540} cy={560} r={60} fill="#e9dfc9" stroke={OL} strokeWidth={8} />
        <path d={`M 540 560 L 540 515 M 540 560 L ${540 + 30 * Math.sin(t * 0.05)} ${560 - 30 * Math.cos(t * 0.05)}`} stroke={OL} strokeWidth={5} />
        <rect x={380} y={450} width={320} height={52} rx={8} fill="#2c3252" stroke="#d5a38b" strokeWidth={3} />
        <rect x={400} y={466} width={150} height={10} fill="#d5a38b" opacity={0.8} />
        {/* hanging lamps: warm light that cools with `warm` */}
        {[210, 520, 830].map((x) => (
          <g key={x}>
            <line x1={x} y1={440} x2={x} y2={520} stroke="#0b0d18" strokeWidth={4} />
            <ellipse cx={x} cy={528} rx={26} ry={12} fill="#ffe0a8" />
            <circle cx={x} cy={528} r={230} fill="url(#n-glow)" opacity={0.55 * warm} style={{mixBlendMode: 'screen'}} />
            <circle cx={x} cy={528} r={230} fill="url(#n-cool)" opacity={0.5 * (1 - warm)} style={{mixBlendMode: 'screen'}} />
          </g>
        ))}
      </Layer>
      <Layer depth={0.8}>
        {/* distant crowd walking along the platform */}
        <g opacity={0.8} filter="url(#n-blurS)">
          {crowd.map((p, i) => (
            <Person key={i} x={((p.x + t * p.v + 400) % 1600) - 300} y={1250} s={p.s} c={p.c} step={10 * Math.sin(t * 3 + p.ph)} />
          ))}
        </g>
        {/* platform floor in perspective with the yellow safety line */}
        <path d="M -700 1260 L 1800 1260 L 1800 2500 L -700 2500 Z" fill="url(#n-wet)" />
        <rect x={-700} y={1262} width={2500} height={14} fill="#d9b25a" opacity={0.85} />
        {Array.from({length: 14}, (_, i) => (
          <line key={i} x1={540 + (i - 7) * 110} y1={1280} x2={540 + (i - 7) * 420} y2={2500} stroke="#0b0d18" strokeWidth={3} opacity={0.5} />
        ))}
        {/* puddle reflections of the lamps */}
        {[210, 520, 830].map((x) => (
          <ellipse key={x} cx={x} cy={1760} rx={90} ry={160} fill="#ffe0a8" opacity={0.12 * warm} filter="url(#n-blur)" />
        ))}
        {/* bench and bin */}
        <rect x={720} y={1330} width={260} height={18} rx={5} fill="#3a2f2a" />
        <rect x={730} y={1348} width={12} height={90} fill="#2a211d" />
        <rect x={960} y={1348} width={12} height={90} fill="#2a211d" />
      </Layer>
      <RainStreaks t={t} x={-200} y={-100} w={1500} h={2200} n={110} seed={4} opacity={0.4} />
      <Layer depth={1.6}>
        <g filter="url(#n-blur)" opacity={0.9}>
          <rect x={-130} y={-200} width={190} height={2400} fill="#171b30" />
          <ellipse cx={1180} cy={1800} rx={160} ry={380} fill="#1c2240" />
        </g>
      </Layer>
    </>
  );
};

/* ---------------- Scene 5: rainy night street with lit shops ---------------- */
export const StreetV: React.FC<{t: number}> = ({t}) => {
  const r = rng(33);
  const bokeh = Array.from({length: 22}, () => ({x: r() * 1500 - 200, y: 900 + r() * 700, rr: 20 + r() * 46, c: r() > 0.5 ? '#ffd9a0' : '#9fb4ff', ph: r() * 6}));
  const shops = [
    {x: -120, w: 360, c: '#252B45', sign: PAL.rose},
    {x: 250, w: 330, c: '#2c2540', sign: PAL.lavender},
    {x: 590, w: 360, c: '#1f2740', sign: PAL.cream},
    {x: 960, w: 340, c: '#2b2a48', sign: PAL.rose},
  ];
  return (
    <>
      <Layer depth={0.12}>
        <rect x={-700} y={-300} width={2500} height={2800} fill="url(#n-sky)" />
        <City t={t} y={760} seed={61} scale={0.55} color="#1a1f3a" hazeAmt={0.3} haze={PAL.deep} lit={0.7} />
      </Layer>
      <Layer depth={0.5}>
        {/* buildings with shopfronts: awning, display window, door, sign and warm interior */}
        {shops.map((s, i) => (
          <g key={i}>
            <rect x={s.x} y={420} width={s.w} height={1000} fill={s.c} />
            <rect x={s.x} y={420} width={s.w} height={1000} filter="url(#plasterTex)" opacity={0.35} />
            {[0, 1].map((r2) =>
              [0, 1, 2].map((c2) => (
                <rect key={`${r2}${c2}`} x={s.x + 28 + c2 * 100} y={470 + r2 * 150} width={64} height={96} fill="#e9c27a" opacity={(i + r2 + c2) % 3 === 0 ? 0.6 : 0.1} />
              )),
            )}
            <rect x={s.x - 6} y={1050} width={s.w + 12} height={44} fill={s.sign} opacity={0.9} />
            <rect x={s.x + 20} y={1100} width={s.w - 40} height={270} fill="#f5d9a0" opacity={0.5} />
            <rect x={s.x + 20} y={1100} width={s.w - 40} height={270} fill="none" stroke={OL} strokeWidth={6} />
            <path d={`M ${s.x - 10} 1094 L ${s.x + s.w + 10} 1094 L ${s.x + s.w - 14} 1140 L ${s.x + 4} 1140 Z`} fill={s.sign} opacity={0.75} />
            {/* silhouettes inside the warm window */}
            <g opacity={0.55} filter="url(#n-blurS)">
              <ellipse cx={s.x + 110} cy={1230} rx={22} ry={26} fill="#2a1d1a" />
              <rect x={s.x + 86} y={1250} width={48} height={110} rx={18} fill="#2a1d1a" />
            </g>
            <circle cx={s.x + s.w / 2} cy={1220} r={300} fill="url(#n-glow)" opacity={0.4} style={{mixBlendMode: 'screen'}} />
          </g>
        ))}
        {/* street lamps */}
        {[170, 800].map((x) => (
          <g key={x}>
            <rect x={x} y={560} width={12} height={860} fill="#0e1122" />
            <ellipse cx={x + 6} cy={560} rx={24} ry={10} fill="#ffe0a8" />
            <circle cx={x + 6} cy={560} r={260} fill="url(#n-glow)" opacity={0.6} style={{mixBlendMode: 'screen'}} />
          </g>
        ))}
      </Layer>
      <Layer depth={0.85}>
        {/* wet road and sidewalk in perspective */}
        <rect x={-700} y={1400} width={2500} height={1200} fill="url(#n-wet)" />
        <rect x={-700} y={1392} width={2500} height={22} fill="#3a3f66" />
        {Array.from({length: 14}, (_, i) => (
          <line key={i} x1={540 + (i - 7) * 90} y1={1420} x2={540 + (i - 7) * 380} y2={2600} stroke="#0b0d18" strokeWidth={3} opacity={0.5} />
        ))}
        {/* reflections of the lights on the pavement */}
        {shops.map((s, i) => (
          <rect key={i} x={s.x + s.w / 2 - 40} y={1460} width={80} height={520} fill="#ffd9a0" opacity={0.14} filter="url(#n-blur)" />
        ))}
        {[176, 806].map((x) => (
          <rect key={x} x={x - 20} y={1450} width={40} height={600} fill="#ffe0a8" opacity={0.13} filter="url(#n-blur)" />
        ))}
        {/* far passers-by */}
        <g opacity={0.6} filter="url(#n-blurS)">
          {[0, 1, 2].map((i) => (
            <Person key={i} x={((i * 520 + t * (16 + i * 6)) % 1700) - 300} y={1430} s={0.42} c="#161a30" step={8 * Math.sin(t * 3 + i)} />
          ))}
        </g>
      </Layer>
      <RainStreaks t={t} x={-200} y={-100} w={1500} h={2200} n={120} seed={8} opacity={0.38} />
      <Layer depth={1.7}>
        {/* defocused bokeh in the foreground */}
        <g filter="url(#n-blur)" style={{mixBlendMode: 'screen'}}>
          {bokeh.map((b, i) => (
            <circle key={i} cx={b.x} cy={b.y} r={b.rr} fill={b.c} opacity={0.18 + 0.08 * Math.sin(t * 1.3 + b.ph)} />
          ))}
        </g>
      </Layer>
    </>
  );
};
