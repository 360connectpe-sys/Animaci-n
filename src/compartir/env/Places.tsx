import React from 'react';
import {Bush, Leaves, TreePal, blob, mixC, rng} from '../../neo2/env/kit';
import {INK} from '../components/Toon';

export type Mood = 'evening' | 'morning' | 'sunset' | 'night';
const MOODS: Record<Mood, {wall: string; wall2: string; sky: [string, string, string]; floor: string; floor2: string; lit: number; sun?: string; moon?: boolean; lamp: number; tint: string}> = {
  evening: {wall: '#4b3f5f', wall2: '#433757', sky: ['#2c3360', '#c9787a', '#f3b57a'], floor: '#5a3f3a', floor2: '#4a3230', lit: 0.6, sun: '#ffd9a0', lamp: 0.6, tint: '#ffb45e'},
  morning: {wall: '#e2d6c0', wall2: '#d8cbb2', sky: ['#8fc3e6', '#cfe6f2', '#f8f0df'], floor: '#b98d62', floor2: '#a77d55', lit: 0, sun: '#fff7e0', lamp: 0, tint: '#fff2d6'},
  sunset: {wall: '#7a4a55', wall2: '#6d414c', sky: ['#4a3f74', '#e07a5f', '#ffd08a'], floor: '#6a4436', floor2: '#5a392e', lit: 0.3, sun: '#ffcf7a', lamp: 0.2, tint: '#ff9a5e'},
  night: {wall: '#242b4c', wall2: '#1f2543', sky: ['#070b22', '#1a2148', '#2e3765'], floor: '#2c2433', floor2: '#251e2c', lit: 0.9, moon: true, lamp: 1, tint: '#ffcf8a'},
};

/** Cosy room with a big window, curtains, plants, shelf, frames and lamp. Furniture by scene. */
export const Room: React.FC<{t: number; mood: Mood; furniture?: 'none' | 'table' | 'sofa'}> = ({t, mood, furniture = 'none'}) => {
  const m = MOODS[mood];
  const r = rng(mood.length * 7 + 3);
  const plantPal: TreePal = {dark: '#2f5a44', mid: '#4f8a5e', light: '#a9c98a', trunk: '#5a3a2a', trunkD: '#3a2418'};
  const curtain = (x0: number, w: number, seed: number) => {
    const sw = (k: number) => Math.sin(t * 0.7 + seed + k) * 7 * k;
    return (
      <g>
        <path d={`M ${x0} 250 L ${x0 + w} 250 Q ${x0 + w + sw(1)} 900 ${x0 + w + sw(1.5) + 10} 1440 Q ${x0 + w / 2 + sw(1.5)} 1460 ${x0 + sw(1.4)} 1440 Q ${x0 - 6 + sw(0.7)} 900 ${x0} 250 Z`} fill={mixC(m.wall, '#e9d8c0', 0.45)} stroke={INK} strokeWidth={6} />
        {[0.25, 0.5, 0.75].map((k, i) => (
          <path key={i} d={`M ${x0 + w * k} 262 Q ${x0 + w * k + sw(0.8)} 900 ${x0 + w * k + sw(1.4)} 1436`} stroke={mixC(m.wall, '#000', 0.25)} strokeWidth={5} fill="none" opacity={0.5} />
        ))}
      </g>
    );
  };
  return (
    <g>
      <defs>
        <linearGradient id={`rm-sky-${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={m.sky[0]} />
          <stop offset="0.6" stopColor={m.sky[1]} />
          <stop offset="1" stopColor={m.sky[2]} />
        </linearGradient>
        <pattern id={`rm-wall-${mood}`} width="70" height="70" patternUnits="userSpaceOnUse">
          <rect width="70" height="70" fill={m.wall} />
          <path d="M 35 14 Q 44 35 35 56 Q 26 35 35 14 Z" fill={m.wall2} />
        </pattern>
        <radialGradient id={`rm-lamp-${mood}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffcf8a" stopOpacity={0.55} />
          <stop offset="1" stopColor="#ffcf8a" stopOpacity={0} />
        </radialGradient>
        <clipPath id={`rm-win-${mood}`}>
          <rect x={200} y={320} width={680} height={900} />
        </clipPath>
      </defs>
      <rect x={-600} y={-400} width={2300} height={1900} fill={`url(#rm-wall-${mood})`} />
      {/* window view */}
      <rect x={176} y={296} width={728} height={948} fill="#3a2c28" stroke={INK} strokeWidth={8} />
      <g clipPath={`url(#rm-win-${mood})`}>
        <rect x={200} y={320} width={680} height={900} fill={`url(#rm-sky-${mood})`} />
        {m.sun && <circle cx={mood === 'morning' ? 700 : 640} cy={mood === 'morning' ? 470 : 1040} r={mood === 'morning' ? 70 : 90} fill={m.sun} opacity={0.9} />}
        {m.sun && <circle cx={mood === 'morning' ? 700 : 640} cy={mood === 'morning' ? 470 : 1040} r={200} fill={m.sun} opacity={0.18} />}
        {m.moon && <circle cx={720} cy={460} r={44} fill="#eef2ff" />}
        {m.moon && <circle cx={720} cy={460} r={120} fill="#c9d6ff" opacity={0.12} />}
        {m.moon && Array.from({length: 30}).map((_, i) => <circle key={i} cx={210 + ((i * 197) % 660)} cy={340 + ((i * 89) % 360)} r={1.5 + (i % 3)} fill="#fff" opacity={0.4 + 0.4 * Math.sin(t * 2 + i)} />)}
        {[0, 1, 2].map((i) => (
          <path key={i} d={blob(260 + i * 260 + Math.sin(t * 0.05 + i) * 30, 420 + i * 60, 120, 22, 40 + i, 10, 0.4)} fill={mood === 'night' ? '#2b3358' : '#ffffff'} opacity={mood === 'morning' ? 0.8 : 0.35} />
        ))}
        {/* distant skyline */}
        {Array.from({length: 13}).map((_, i) => {
          const bx = 190 + i * 54;
          const bh = 140 + r() * 300;
          const col = mood === 'morning' ? '#9fb4c8' : mood === 'night' ? '#141a38' : mixC(m.sky[0], '#000', 0.25);
          return (
            <g key={i}>
              <rect x={bx} y={1220 - bh} width={52} height={bh} fill={col} />
              {Array.from({length: Math.floor(bh / 40)}).map((__, j) => (r() < m.lit * 0.7 ? <rect key={j} x={bx + 10 + (j % 2) * 20} y={1220 - bh + 14 + Math.floor(j / 1) * 40} width={10} height={14} fill="#ffd28a" opacity={0.55 + 0.4 * Math.sin(t * 1.3 + i * 3 + j)} /> : null))}
            </g>
          );
        })}
        {mood === 'morning' && Array.from({length: 4}).map((_, i) => <path key={i} d={blob(240 + i * 190, 1200, 120, 70, 60 + i, 10, 0.3)} fill="#6f9a6a" />)}
      </g>
      <rect x={526} y={320} width={28} height={900} fill="#3a2c28" stroke={INK} strokeWidth={4} />
      <rect x={200} y={752} width={680} height={24} fill="#3a2c28" stroke={INK} strokeWidth={4} />
      <rect x={150} y={1238} width={780} height={34} rx={6} fill="#4e3a33" stroke={INK} strokeWidth={6} />
      {/* curtains and rod */}
      <rect x={90} y={238} width={900} height={16} rx={8} fill="#2a1f1c" stroke={INK} strokeWidth={4} />
      {curtain(96, 150, 0)}
      {curtain(834, 150, 2)}
      {/* frames on the left wall */}
      {[[-40, 520, 140, 180, '#d5a38b'], [-60, 760, 180, 130, '#9385a6']].map(([x, y, w, h, c], i) => (
        <g key={i}>
          <rect x={(x as number) - (w as number) / 2} y={(y as number) - (h as number) / 2} width={w as number} height={h as number} fill="#f1e6d2" stroke={INK} strokeWidth={6} />
          <rect x={(x as number) - (w as number) / 2 + 14} y={(y as number) - (h as number) / 2 + 14} width={(w as number) - 28} height={(h as number) - 28} fill={c as string} />
          <path d={`M ${(x as number) - (w as number) / 2 + 14} ${(y as number) + (h as number) / 2 - 14} L ${(x as number) - 10} ${(y as number) - 10} L ${(x as number) + 20} ${(y as number) + 14} L ${(x as number) + (w as number) / 2 - 14} ${(y as number) - 4} L ${(x as number) + (w as number) / 2 - 14} ${(y as number) + (h as number) / 2 - 14} Z`} fill={mixC(c as string, '#000', 0.25)} />
        </g>
      ))}
      {/* shelf with books and a plant on the right wall */}
      <g>
        <rect x={960} y={820} width={360} height={20} fill="#5a3f30" stroke={INK} strokeWidth={5} />
        {['#b85d4b', '#3a5e8a', '#e5d3b3', '#6b5a7a', '#c79a6b', '#2f5a44'].map((c, i) => (
          <rect key={i} x={980 + i * 34} y={820 - (90 + ((i * 17) % 40))} width={28} height={90 + ((i * 17) % 40)} fill={c} stroke={INK} strokeWidth={4} />
        ))}
        <rect x={1200} y={770} width={46} height={50} rx={6} fill="#c79a6b" stroke={INK} strokeWidth={4} />
        {Array.from({length: 6}).map((_, i) => (
          <path key={i} d={`M 1223 770 Q ${1190 + i * 14} ${730 + (i % 2) * 10} ${1170 + i * 22} ${860 + (i % 3) * 40}`} stroke="#4f8a5e" strokeWidth={7} fill="none" strokeLinecap="round" />
        ))}
      </g>
      {/* floor */}
      <rect x={-600} y={1470} width={2300} height={900} fill={m.floor} />
      <rect x={-600} y={1460} width={2300} height={20} fill={mixC(m.floor, '#000', 0.35)} />
      {Array.from({length: 22}).map((_, i) => {
        const xb = -1000 + i * 150;
        return <path key={i} d={`M ${540 + (xb - 540) * 0.3} 1480 L ${xb} 2400`} stroke={m.floor2} strokeWidth={4} />;
      })}
      <path d="M -40 1700 L 1120 1700 L 1300 2100 L -220 2100 Z" fill={mixC(m.wall, '#e9d8c0', 0.3)} stroke={INK} strokeWidth={6} opacity={0.9} />
      <path d="M 10 1730 L 1070 1730 L 1230 2060 L -150 2060 Z" fill="none" stroke={mixC(m.wall, '#fff', 0.5)} strokeWidth={5} strokeDasharray="20 12" opacity={0.6} />
      {/* window light on the floor */}
      {mood !== 'night' && <path d="M 200 1480 L 880 1480 L 1060 1900 L 280 1900 Z" fill={m.tint} opacity={0.12} />}
      {/* big plant left */}
      <g>
        <path d="M -120 1470 L -10 1470 L -26 1580 L -104 1580 Z" fill="#b85d4b" stroke={INK} strokeWidth={6} />
        <Bush x={-64} y={1470} w={300} h={420} seed={11} t={t} pal={plantPal} lit={1} />
      </g>
      {/* floor lamp right */}
      <g>
        <circle cx={1020} cy={1060} r={260} fill={`url(#rm-lamp-${mood})`} opacity={m.lamp} />
        <path d="M 1020 1140 L 1020 1600" stroke={INK} strokeWidth={10} />
        <ellipse cx={1020} cy={1604} rx={60} ry={14} fill={INK} />
        <path d="M 950 1140 L 1090 1140 L 1060 1030 L 980 1030 Z" fill={mixC('#efd9b8', '#ffcf8a', m.lamp)} stroke={INK} strokeWidth={6} />
      </g>
      {furniture === 'table' && <Table t={t} />}
      {furniture === 'sofa' && (
        <g>
          <ellipse cx={540} cy={1790} rx={520} ry={30} fill="#000" opacity={0.25} />
          <rect x={90} y={1340} width={900} height={300} rx={60} fill={mood === 'night' ? '#4a4f7a' : '#8a5a5e'} stroke={INK} strokeWidth={8} />
          <rect x={150} y={1380} width={380} height={150} rx={40} fill={mood === 'night' ? '#565c8a' : '#9a6a6c'} stroke={INK} strokeWidth={5} />
          <rect x={550} y={1380} width={380} height={150} rx={40} fill={mood === 'night' ? '#565c8a' : '#9a6a6c'} stroke={INK} strokeWidth={5} />
          <rect x={60} y={1500} width={130} height={260} rx={50} fill={mood === 'night' ? '#3e4370' : '#7a4c50'} stroke={INK} strokeWidth={8} />
          <rect x={890} y={1500} width={130} height={260} rx={50} fill={mood === 'night' ? '#3e4370' : '#7a4c50'} stroke={INK} strokeWidth={8} />
          <path d="M 220 1420 Q 260 1380 320 1420 Q 300 1480 240 1470 Z" fill="#e5d3b3" stroke={INK} strokeWidth={5} />
          <path d="M 120 1760 L 120 1800 M 960 1760 L 960 1800" stroke={INK} strokeWidth={14} />
        </g>
      )}
      {mood === 'night' && <rect x={-600} y={-400} width={2300} height={2800} fill="#060818" opacity={0.25} />}
    </g>
  );
};

/** Breakfast table with two steaming mugs (drawn in front of seated characters). */
export const Table: React.FC<{t: number}> = ({t}) => (
        <g>
          <ellipse cx={540} cy={1850} rx={420} ry={30} fill="#000" opacity={0.22} />
          <path d="M 300 1600 L 280 1840 M 780 1600 L 800 1840" stroke="#5a3f30" strokeWidth={22} />
          <rect x={150} y={1560} width={780} height={56} rx={14} fill="#9a6a48" stroke={INK} strokeWidth={8} />
          <rect x={160} y={1566} width={760} height={14} rx={7} fill="#c08a60" />
          <path d="M 520 1540 Q 540 1520 560 1540 L 556 1552 L 524 1552 Z" fill="#e5a35a" stroke={INK} strokeWidth={4} />
        </g>
      );

/** Seat geometry for the sofa (front edge of the cushions, feet on the floor). */
export const SOFA = {seatY: 1640, feetY: 1780, seatH: 140};
export const TABLE = {feetY: 1780, seatH: 150};

/** Night rooftop facing the skyline: stars, warm horizon, string lights, water tank. */
export const Rooftop: React.FC<{t: number}> = ({t}) => {
  const r = rng(77);
  return (
    <g>
      <defs>
        <linearGradient id="rt-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#060a1e" />
          <stop offset="0.55" stopColor="#1c2350" />
          <stop offset="0.85" stopColor="#5a4a7a" />
          <stop offset="1" stopColor="#e89a6a" />
        </linearGradient>
        <radialGradient id="rt-moon" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#eef2ff" stopOpacity={0.5} />
          <stop offset="1" stopColor="#eef2ff" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-600} y={-600} width={2300} height={2200} fill="url(#rt-sky)" />
      {Array.from({length: 140}).map((_, i) => {
        const x = -300 + r() * 1700;
        const y = -400 + r() * 1300;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (0.8 + r() * 1.6) + i));
        return <circle key={i} cx={x} cy={y} r={0.8 + r() * 2.4} fill="#fff" opacity={tw * (1 - (y + 400) / 1600)} />;
      })}
      <circle cx={820} cy={260} r={180} fill="url(#rt-moon)" />
      <circle cx={820} cy={260} r={46} fill="#f3f5ff" />
      {/* skyline with lit windows and warm horizon glow */}
      <ellipse cx={540} cy={1180} rx={1100} ry={160} fill="#ffb07a" opacity={0.22} />
      {Array.from({length: 30}).map((_, i) => {
        const bx = -400 + i * 64;
        const bh = 120 + r() * 360;
        return (
          <g key={i}>
            <rect x={bx} y={1220 - bh} width={60} height={bh + 200} fill={i % 2 ? '#141a36' : '#1a2042'} />
            {Array.from({length: Math.floor(bh / 36)}).map((__, j) => (r() > 0.55 ? <rect key={j} x={bx + 12 + (j % 2) * 22} y={1220 - bh + 12 + j * 36} width={10} height={14} fill="#ffd28a" opacity={0.5 + 0.4 * Math.sin(t * 1.1 + i + j)} /> : null))}
            {i % 7 === 3 && <circle cx={bx + 30} cy={1220 - bh - 30} r={4} fill="#ff6a6a" opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} />}
            {i % 7 === 3 && <path d={`M ${bx + 30} ${1220 - bh} L ${bx + 30} ${1220 - bh - 30}`} stroke="#141a36" strokeWidth={4} />}
          </g>
        );
      })}
      {/* rooftop: water tank, antenna, string lights, ledge */}
      <g>
        <path d="M 860 1350 L 860 1090 M 1000 1350 L 1000 1090" stroke="#0d1024" strokeWidth={12} />
        <rect x={830} y={940} width={200} height={170} rx={20} fill="#1d2140" stroke={INK} strokeWidth={6} />
        <path d="M 820 950 Q 930 880 1040 950 Z" fill="#232848" stroke={INK} strokeWidth={6} />
        <path d="M 60 1400 L 60 1000 M 30 1060 L 90 1060 M 40 1120 L 80 1120" stroke="#0d1024" strokeWidth={8} />
        <path d="M -100 1050 Q 300 1160 700 1060 Q 900 1020 1180 1090" stroke="#0d1024" strokeWidth={3} fill="none" />
        {Array.from({length: 14}).map((_, i) => {
          const k = i / 13;
          const x = -100 + k * 1280;
          const y = k < 0.62 ? 1050 + Math.sin(k / 0.62 * Math.PI) * 70 : 1060 + Math.sin(((k - 0.62) / 0.38) * Math.PI) * 30 - (k - 0.62) * 40;
          return <circle key={i} cx={x} cy={y + 10} r={9} fill="#ffd28a" opacity={0.75 + 0.25 * Math.sin(t * 2 + i)} />;
        })}
      </g>
      <rect x={-600} y={1350} width={2300} height={1100} fill="#151933" />
      <rect x={-600} y={1350} width={2300} height={40} fill="#2a2f52" stroke={INK} strokeWidth={6} />
      {Array.from({length: 26}).map((_, i) => (
        <path key={i} d={`M ${-600 + i * 100} 1390 L ${-600 + i * 100} 2400`} stroke="#10142a" strokeWidth={4} />
      ))}
      <ellipse cx={540} cy={1500} rx={600} ry={120} fill="#ffd28a" opacity={0.05} />
    </g>
  );
};

/** Warm out-of-focus bokeh background for the intimate close-up. */
export const Bokeh: React.FC<{t: number}> = ({t}) => {
  const r = rng(5);
  return (
    <g>
      <defs>
        <radialGradient id="bk-bg" cx="0.5" cy="0.45" r="0.8">
          <stop offset="0" stopColor="#6a3f3a" />
          <stop offset="0.6" stopColor="#3a2433" />
          <stop offset="1" stopColor="#1a1222" />
        </radialGradient>
        <filter id="bk-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={10} /></filter>
      </defs>
      <rect x={-600} y={-600} width={2300} height={3200} fill="url(#bk-bg)" />
      <g filter="url(#bk-blur)">
        {Array.from({length: 34}).map((_, i) => {
          const x = -200 + r() * 1500 + Math.sin(t * 0.2 + i) * 30;
          const y = 200 + r() * 1600 + Math.cos(t * 0.15 + i) * 20;
          const rr = 30 + r() * 90;
          return <circle key={i} cx={x} cy={y} r={rr} fill={['#ffcf8a', '#ff9a6a', '#ffe2b0', '#d98a7a'][i % 4]} opacity={0.12 + 0.18 * Math.abs(Math.sin(t * 0.5 + i))} />;
        })}
      </g>
    </g>
  );
};

export const WarmLeaves: React.FC<{t: number}> = ({t}) => <Leaves t={t} n={16} x={-100} y={200} w={1300} h={1700} seed={4} colors={['#e0a45a', '#c97a46', '#f0c26a']} size={11} />;
