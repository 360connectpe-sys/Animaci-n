import React from 'react';
import {Layer, rng} from '../../por-esos-ojos/core/camera';
import {INK} from '../../colapso/components/Stickman';
import {mix} from '../../colapso/components/ParkBackground';

/** Present = cold blues, memories = warm golds (brief palette). */
export const COLD = {night: '#10182C', deep: '#233554', steel: '#405574', grey: '#65788F', light: '#9BA8BA'};
export const WARM = {gold: '#E9B872', orange: '#D68C65', rose: '#B97070', cream: '#F4D8AC', brown: '#825B50'};

/* ------------------------------------------------------------------ shared bits */
export const Skyline: React.FC<{t: number; base: number; seed: number; n: number; w: number; x0: number; hMin: number; hMax: number; fill: string; win: string; winK: number}> = ({t, base, seed, n, w, x0, hMin, hMax, fill, win, winK}) => {
  const r = rng(seed);
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const bx = x0 + i * w;
        const bh = hMin + r() * (hMax - hMin);
        const ww = w - 6 - r() * 10;
        const rows = Math.floor(bh / 38);
        const cols = Math.max(1, Math.floor(ww / 26));
        return (
          <g key={i}>
            <rect x={bx} y={base - bh} width={ww} height={bh + 400} fill={fill} />
            {i % 5 === 2 && <path d={`M ${bx + ww / 2} ${base - bh} l 0 -40`} stroke={fill} strokeWidth={5} />}
            {i % 5 === 2 && <circle cx={bx + ww / 2} cy={base - bh - 42} r={4} fill="#FF7070" opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))} />}
            {Array.from({length: rows * cols}).map((__, j) => {
              const on = r() > 0.5;
              if (!on) return null;
              const cx = bx + 8 + (j % cols) * 26;
              const cy = base - bh + 14 + Math.floor(j / cols) * 38;
              return <rect key={j} x={cx} y={cy} width={12} height={16} fill={win} opacity={winK * (0.45 + 0.4 * Math.sin(t * 0.6 + i * 1.7 + j))} />;
            })}
          </g>
        );
      })}
    </g>
  );
};

export const Stars: React.FC<{t: number; n?: number; k?: number}> = ({t, n = 90, k = 1}) => {
  const r = rng(11);
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const x = -500 + r() * 2100;
        const y = -500 + r() * 1300;
        return <circle key={i} cx={x} cy={y} r={1 + r() * 2.2} fill="#fff" opacity={k * (0.3 + 0.6 * Math.abs(Math.sin(t * (0.6 + r()) + i)))} />;
      })}
    </g>
  );
};

/** Warm string lights hanging in catenaries between x0..x1. */
export const StringLights: React.FC<{t: number; x0: number; x1: number; y: number; sag: number; n: number; color?: string; k?: number}> = ({t, x0, x1, y, sag, n, color = WARM.gold, k = 1}) => (
  <g>
    <path d={`M ${x0} ${y} Q ${(x0 + x1) / 2} ${y + sag * 2} ${x1} ${y}`} stroke="#0A0F1C" strokeWidth={4} fill="none" />
    {Array.from({length: n}).map((_, i) => {
      const u = (i + 0.5) / n;
      const x = x0 + (x1 - x0) * u;
      const yy = y + sag * 4 * u * (1 - u);
      const a = k * (0.75 + 0.25 * Math.sin(t * 2.2 + i * 1.3));
      return (
        <g key={i}>
          <circle cx={x} cy={yy + 14} r={34} fill={color} opacity={0.16 * a} filter="url(#blur8)" />
          <path d={`M ${x} ${yy} l 0 6`} stroke="#0A0F1C" strokeWidth={3} />
          <ellipse cx={x} cy={yy + 15} rx={8} ry={10} fill={color} opacity={a} stroke={INK} strokeWidth={2.5} />
        </g>
      );
    })}
  </g>
);

export const LampPost: React.FC<{x: number; base: number; h: number; on: number; glow: string; t: number; i: number}> = ({x, base, h, on, glow, t, i}) => {
  const top = base - h;
  const a = on * (0.92 + 0.08 * Math.sin(t * 3 + i));
  return (
    <g>
      <circle cx={x} cy={top} r={h * 0.55} fill={glow} opacity={0.18 * a} filter="url(#blur24)" />
      <ellipse cx={x} cy={base + 6} rx={h * 0.34} ry={h * 0.06} fill={glow} opacity={0.22 * a} filter="url(#blur14)" />
      <rect x={x - 7} y={top} width={14} height={h} fill="#0D1220" stroke={INK} strokeWidth={4} />
      <path d={`M ${x - 36} ${top + 4} L ${x + 36} ${top + 4} L ${x + 22} ${top - 42} L ${x - 22} ${top - 42} Z`} fill="#141A2A" stroke={INK} strokeWidth={5} />
      <rect x={x - 20} y={top - 36} width={40} height={38} fill={glow} opacity={0.35 + 0.65 * a} />
      <circle cx={x} cy={top - 18} r={46} fill={glow} opacity={0.45 * a} filter="url(#blur14)" />
    </g>
  );
};

export const Tree: React.FC<{x: number; base: number; s: number; c: string; d: string; t: number}> = ({x, base, s, c, d, t}) => {
  const sw = Math.sin(t * 0.9 + x) * 4;
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      <path d="M -16 0 L -10 -260 L 10 -260 L 16 0 Z" fill={d} stroke={INK} strokeWidth={5} />
      <path d="M -6 -190 L -60 -260 M 6 -160 L 64 -236" stroke={d} strokeWidth={14} strokeLinecap="round" />
      <g transform={`translate(${sw} 0)`}>
        {[[-84, -300, 108], [74, -318, 118], [0, -404, 138], [-34, -250, 88], [60, -246, 90]].map(([cx, cy, r], k) => (
          <circle key={k} cx={cx} cy={cy} r={r} fill={c} stroke={INK} strokeWidth={6} />
        ))}
        {[[-56, -336, 52], [22, -440, 64], [84, -350, 40]].map(([cx, cy, r], k) => <circle key={k} cx={cx} cy={cy} r={r} fill="#ffffff" opacity={0.07} />)}
      </g>
    </g>
  );
};

/** Leaves drifting on the wind (world space). */
export const Leaves: React.FC<{t: number; n?: number; colors: string[]; area?: [number, number, number, number]; wind?: number}> = ({t, n = 18, colors, area = [-200, 300, 1500, 1700], wind = 1}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const k = (t * (0.07 + (i % 4) * 0.02) * wind + i * 0.173) % 1;
      const x = area[0] + ((i * 337) % area[2]) + k * 420 * wind + Math.sin(t * 2 + i) * 30;
      const y = area[1] + k * area[3] + Math.sin(t * 3 + i * 2) * 20;
      const rot = (t * 160 + i * 47) % 360;
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`} opacity={Math.sin(k * Math.PI)}>
          <path d="M -12 0 Q 0 -10 12 0 Q 0 10 -12 0 Z" fill={colors[i % colors.length]} stroke={INK} strokeWidth={2.5} />
        </g>
      );
    })}
  </g>
);

/* ------------------------------------------------------------------ apartment (present, night) */
export const SOFA = {feetY: 1780, seatH: 150};
export const ApartmentBack: React.FC<{t: number}> = ({t}) => {
  const curtain = (x0: number, w: number, seed: number) => {
    const sw = (k: number) => Math.sin(t * 0.8 + seed + k) * 8 * k;
    return (
      <g>
        <path d={`M ${x0} 220 L ${x0 + w} 220 Q ${x0 + w + sw(1)} 800 ${x0 + w + sw(1.6) + 12} 1400 Q ${x0 + w / 2 + sw(1.5)} 1420 ${x0 + sw(1.3)} 1400 Q ${x0 - 6 + sw(0.7)} 800 ${x0} 220 Z`} fill={COLD.steel} stroke={INK} strokeWidth={6} />
        {[0.28, 0.55, 0.8].map((k, i) => (
          <path key={i} d={`M ${x0 + w * k} 232 Q ${x0 + w * k + sw(0.8)} 800 ${x0 + w * k + sw(1.4)} 1396`} stroke={COLD.deep} strokeWidth={6} fill="none" opacity={0.6} />
        ))}
      </g>
    );
  };
  return (
    <g>
      <defs>
        <linearGradient id="ap-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#16223A" />
          <stop offset="1" stopColor={COLD.deep} />
        </linearGradient>
        <linearGradient id="ap-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A1022" />
          <stop offset="0.7" stopColor={COLD.deep} />
          <stop offset="1" stopColor={COLD.grey} />
        </linearGradient>
        <radialGradient id="ap-lamp">
          <stop offset="0" stopColor="#FFD9A0" stopOpacity={0.45} />
          <stop offset="1" stopColor="#FFD9A0" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-700} y={-500} width={2500} height={2500} fill="url(#ap-wall)" />
      {/* big window onto the city */}
      <rect x={130} y={260} width={820} height={960} fill="url(#ap-sky)" />
      <g>
        <svg x={130} y={260} width={820} height={960} viewBox="130 260 820 960" overflow="hidden">
          <Layer depth={0.25}>
            <Stars t={t} n={60} k={0.7} />
            <circle cx={780} cy={420} r={110} fill="#E8EEFF" opacity={0.12} filter="url(#blur24)" />
            <circle cx={780} cy={420} r={38} fill="#E8EEFF" />
            <Skyline t={t} base={1240} seed={4} n={16} w={70} x0={0} hMin={160} hMax={420} fill="#1A2744" win="#9BB8E0" winK={0.6} />
          </Layer>
          <Layer depth={0.45}>
            <Skyline t={t} base={1260} seed={9} n={11} w={100} x0={20} hMin={90} hMax={300} fill="#0F1830" win={WARM.gold} winK={0.75} />
          </Layer>
        </svg>
        {/* glass reflections */}
        {[[220, 0.1], [520, 0.06], [760, 0.08]].map(([x, o], i) => (
          <path key={i} d={`M ${x} 260 L ${x + 120} 260 L ${x - 160} 1220 L ${x - 280} 1220 Z`} fill="#CFE0FF" opacity={o} />
        ))}
        <rect x={130} y={260} width={820} height={960} fill="none" stroke="#0A0F1C" strokeWidth={26} />
        <rect x={130} y={260} width={820} height={960} fill="none" stroke={INK} strokeWidth={6} />
        <path d="M 540 260 L 540 1220 M 130 740 L 950 740" stroke="#0A0F1C" strokeWidth={16} />
        <rect x={100} y={1210} width={880} height={34} fill="#2C3D5C" stroke={INK} strokeWidth={6} />
      </g>
      {curtain(30, 150, 0)}
      {curtain(900, 150, 2)}
      <rect x={0} y={206} width={1080} height={18} rx={9} fill="#0A0F1C" />
      {/* shelf with their framed photo (left) + plant, floor lamp (right) */}
      <g transform="translate(-170 980)">
        <rect x={-110} y={0} width={220} height={18} fill="#2C3D5C" stroke={INK} strokeWidth={5} />
        <g transform="translate(-40 -70) rotate(-4)">
          <rect x={-42} y={-50} width={84} height={104} fill={WARM.brown} stroke={INK} strokeWidth={5} />
          <rect x={-32} y={-40} width={64} height={84} fill={WARM.orange} />
          <circle cx={-12} cy={-6} r={13} fill="#FFF8EF" stroke={INK} strokeWidth={3} />
          <circle cx={14} cy={-6} r={13} fill="#FFF8EF" stroke={INK} strokeWidth={3} />
          <path d="M 2 -8 Q 14 -26 28 -8 L 28 18 L 2 18 Z" fill="#6A4330" />
          <rect x={-24} y={8} width={22} height={34} rx={8} fill="#1C1E26" />
          <rect x={4} y={8} width={22} height={34} rx={8} fill="#F1E2C6" />
        </g>
        <path d="M 50 0 L 44 -40 L 86 -40 L 80 0 Z" fill="#405574" stroke={INK} strokeWidth={4} />
        <path d="M 64 -40 Q 40 -100 30 -90 M 66 -40 Q 70 -110 90 -106 M 66 -40 Q 100 -80 110 -70" stroke="#3E6B5A" strokeWidth={10} fill="none" strokeLinecap="round" />
      </g>
      <g transform="translate(1180 1780)">
        <circle cx={0} cy={-720} r={260} fill="url(#ap-lamp)" />
        <path d="M 0 0 L 0 -660" stroke="#0A0F1C" strokeWidth={10} />
        <path d="M -60 -650 L 60 -650 L 40 -740 L -40 -740 Z" fill="#E7C98F" stroke={INK} strokeWidth={6} opacity={0.95} />
        <ellipse cx={0} cy={0} rx={60} ry={12} fill="#0A0F1C" />
      </g>
      {/* floor + rug */}
      <rect x={-700} y={1560} width={2500} height={900} fill="#18233A" />
      {Array.from({length: 22}).map((_, i) => (
        <path key={i} d={`M ${-700 + i * 120} 1560 L ${-900 + i * 140} 2400`} stroke="#121B2E" strokeWidth={4} />
      ))}
      <ellipse cx={540} cy={1830} rx={620} ry={110} fill="#2A3A5A" stroke={INK} strokeWidth={5} opacity={0.9} />
      <ellipse cx={540} cy={1830} rx={540} ry={80} fill="none" stroke="#405574" strokeWidth={5} strokeDasharray="18 14" />
      {/* window light spilling on the floor */}
      <path d="M 200 1560 L 880 1560 L 1060 1900 L 40 1900 Z" fill="#9BB8E0" opacity={0.06} />
      {/* sofa */}
      <g>
        <rect x={150} y={1330} width={780} height={300} rx={60} fill="#34486A" stroke={INK} strokeWidth={8} />
        {[0, 1, 2].map((i) => <rect key={i} x={186 + i * 240} y={1360} width={226} height={200} rx={40} fill={COLD.steel} stroke={INK} strokeWidth={6} />)}
        <rect x={150} y={1590} width={780} height={120} rx={30} fill="#2C3D5C" stroke={INK} strokeWidth={8} />
        <rect x={100} y={1440} width={120} height={300} rx={50} fill="#34486A" stroke={INK} strokeWidth={8} />
        <rect x={860} y={1440} width={120} height={300} rx={50} fill="#34486A" stroke={INK} strokeWidth={8} />
        <rect x={210} y={1400} width={150} height={130} rx={34} fill="#5A6E8E" stroke={INK} strokeWidth={6} transform="rotate(-8 285 1465)" />
        <path d="M 150 1700 l 0 40 M 930 1700 l 0 40" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      </g>
    </g>
  );
};
/** Coffee table in front of the sofa: headphones, a mug with steam, keys, a notebook. */
export const ApartmentFront: React.FC<{t: number; phoneOnTable?: number}> = ({t, phoneOnTable = 0}) => (
  <g>
    <rect x={250} y={1740} width={580} height={40} rx={12} fill="#2A2F3E" stroke={INK} strokeWidth={7} />
    <rect x={250} y={1740} width={580} height={12} rx={6} fill="#9BA8BA" opacity={0.25} />
    <path d="M 290 1780 L 290 1900 M 790 1780 L 790 1900" stroke={INK} strokeWidth={16} strokeLinecap="round" />
    {/* headphones */}
    <g transform="translate(370 1728)">
      <path d="M -50 0 Q -50 -70 0 -70 Q 50 -70 50 0" stroke="#1C1E26" strokeWidth={12} fill="none" />
      <path d="M -50 0 Q -50 -70 0 -70 Q 50 -70 50 0" stroke={INK} strokeWidth={3} fill="none" />
      <rect x={-68} y={-24} width={34} height={40} rx={12} fill="#1C1E26" stroke={INK} strokeWidth={5} />
      <rect x={34} y={-24} width={34} height={40} rx={12} fill="#1C1E26" stroke={INK} strokeWidth={5} />
    </g>
    {/* mug + steam */}
    <g transform="translate(690 1740)">
      <rect x={-30} y={-62} width={60} height={62} rx={10} fill="#E7DED0" stroke={INK} strokeWidth={6} />
      <path d="M 30 -48 Q 54 -40 30 -16" stroke={INK} strokeWidth={6} fill="none" />
      {[0, 1].map((i) => {
        const k = (t * 0.35 + i * 0.5) % 1;
        return <path key={i} d={`M ${-8 + i * 14} ${-70 - k * 80} q 12 -20 0 -40 q -12 -20 0 -40`} stroke="#ffffff" strokeWidth={5} fill="none" opacity={0.3 * Math.sin(k * Math.PI)} strokeLinecap="round" />;
      })}
    </g>
    <rect x={500} y={1712} width={110} height={28} rx={4} fill="#65788F" stroke={INK} strokeWidth={5} transform="rotate(-6 555 1726)" />
    {phoneOnTable > 0 && (
      <g transform="translate(560 1732) skewX(-30)" opacity={phoneOnTable}>
        <rect x={-46} y={-12} width={92} height={22} rx={6} fill="#0B0D14" stroke={INK} strokeWidth={4} />
        <rect x={-38} y={-8} width={76} height={14} rx={3} fill="#9EC5FF" opacity={0.85} />
      </g>
    )}
  </g>
);

/* ------------------------------------------------------------------ rooftop terrace (present, party) */
export const DECK_Y = 1250;
export const Terrace: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="tr-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0A1022" />
        <stop offset="0.6" stopColor={COLD.deep} />
        <stop offset="1" stopColor={COLD.grey} />
      </linearGradient>
    </defs>
    <rect x={-800} y={-600} width={2800} height={2000} fill="url(#tr-sky)" />
    <Layer depth={0.2}>
      <Stars t={t} n={80} />
      <circle cx={880} cy={300} r={120} fill="#E8EEFF" opacity={0.12} filter="url(#blur24)" />
      <circle cx={880} cy={300} r={40} fill="#E8EEFF" />
      <Skyline t={t} base={1180} seed={21} n={30} w={80} x0={-600} hMin={200} hMax={560} fill="#1A2744" win="#9BB8E0" winK={0.55} />
    </Layer>
    <Layer depth={0.45}>
      <Skyline t={t} base={1200} seed={5} n={22} w={110} x0={-700} hMin={80} hMax={300} fill="#111A30" win={WARM.gold} winK={0.65} />
    </Layer>
    {/* glass railing */}
    <rect x={-800} y={1060} width={2800} height={190} fill="#9BB8E0" opacity={0.1} />
    <path d="M -800 1060 L 2000 1060" stroke="#405574" strokeWidth={12} />
    {Array.from({length: 18}).map((_, i) => <path key={i} d={`M ${-800 + i * 170} 1060 L ${-800 + i * 170} 1250`} stroke="#2C3D5C" strokeWidth={10} />)}
    {/* posts for the string lights */}
    {[-260, 1340].map((x) => <rect key={x} x={x - 10} y={420} width={20} height={830} fill="#0D1220" stroke={INK} strokeWidth={4} />)}
    <StringLights t={t} x0={-260} x1={540} y={440} sag={70} n={9} />
    <StringLights t={t} x0={540} x1={1340} y={440} sag={70} n={9} />
    <rect x={530} y={430} width={20} height={20} fill="#0D1220" />
    {/* deck */}
    <rect x={-800} y={DECK_Y} width={2800} height={1000} fill="#1E2A44" />
    {Array.from({length: 16}).map((_, i) => <path key={i} d={`M -800 ${DECK_Y + 30 + i * i * 6} L 2000 ${DECK_Y + 30 + i * i * 6}`} stroke="#16203A" strokeWidth={5} />)}
    <ellipse cx={540} cy={DECK_Y + 260} rx={900} ry={200} fill={WARM.gold} opacity={0.05} />
    {/* planters with plants */}
    {[-180, 1260].map((x, i) => (
      <g key={x} transform={`translate(${x} ${DECK_Y + 40})`}>
        <path d={`M -10 -160 Q -80 -280 -60 -330 M 0 -160 Q 10 -300 30 -340 M 10 -160 Q 80 -260 100 -290`} stroke="#3E6B5A" strokeWidth={16} fill="none" strokeLinecap="round" transform={`rotate(${Math.sin(t + i) * 2})`} />
        <rect x={-80} y={-160} width={160} height={170} rx={12} fill="#405574" stroke={INK} strokeWidth={6} />
      </g>
    ))}
  </g>
);

/* ------------------------------------------------------------------ street (memory night / sunset) */
export const WALK_Y = 1770;
export const Street: React.FC<{t: number; sky: 'night' | 'sunset'; cold?: number; car?: boolean}> = ({t, sky, cold = 0, car = true}) => {
  const s = sky === 'night' ? ['#2A1E2E', '#5A3A44', '#8A5A52'] : [WARM.rose, WARM.orange, WARM.cream];
  const c = [COLD.night, COLD.deep, COLD.steel];
  const k = cold;
  const top = mix(s[0], c[0], k);
  const mid = mix(s[1], c[1], k);
  const low = mix(s[2], c[2], k);
  const build1 = mix(sky === 'night' ? '#3A2A34' : '#8A5A50', '#1A2744', k);
  const build2 = mix(sky === 'night' ? '#2C2030' : '#6E4844', '#131D34', k);
  const win = mix(WARM.gold, '#9BB8E0', k);
  const lampOn = sky === 'night' ? 1 : 0.35 + 0.65 * k;
  return (
    <g>
      <defs>
        <linearGradient id={`st-sky-${sky}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="0.6" stopColor={mid} />
          <stop offset="1" stopColor={low} />
        </linearGradient>
      </defs>
      <rect x={-900} y={-600} width={2900} height={2000} fill={`url(#st-sky-${sky})`} />
      <Layer depth={0.15}>
        {sky === 'sunset' && (
          <g opacity={1 - k}>
            <circle cx={540} cy={1020} r={260} fill={WARM.cream} opacity={0.35} filter="url(#blur24)" />
            <circle cx={540} cy={1020} r={110} fill="#FFE9C2" />
          </g>
        )}
        <Stars t={t} n={50} k={sky === 'night' ? 0.6 : k * 0.8} />
        <Skyline t={t} base={1150} seed={33} n={30} w={80} x0={-700} hMin={180} hMax={460} fill={build1} win={win} winK={sky === 'night' ? 0.6 : 0.25 + 0.4 * k} />
      </Layer>
      <Layer depth={0.5}>
        {/* row houses */}
        {Array.from({length: 9}).map((_, i) => {
          const x = -700 + i * 330;
          const h = 330 + ((i * 97) % 140);
          return (
            <g key={i}>
              <rect x={x} y={1260 - h} width={320} height={h} fill={build2} stroke={INK} strokeWidth={6} />
              <path d={`M ${x - 14} ${1260 - h} L ${x + 334} ${1260 - h}`} stroke={INK} strokeWidth={12} />
              {[0, 1].map((r) => [0, 1, 2].map((cc) => <rect key={`${r}${cc}`} x={x + 30 + cc * 96} y={1260 - h + 40 + r * 130} width={62} height={84} fill={win} opacity={(i + r + cc) % 3 === 0 ? 0.15 : 0.7} stroke={INK} strokeWidth={4} />))}
            </g>
          );
        })}
      </Layer>
      {/* far sidewalk, road, near sidewalk */}
      <rect x={-900} y={1260} width={2900} height={60} fill={mix('#5A4040', COLD.deep, k)} />
      <rect x={-900} y={1320} width={2900} height={260} fill={mix('#3A2C30', '#151F33', k)} />
      {Array.from({length: 12}).map((_, i) => <rect key={i} x={-860 + i * 260} y={1446} width={130} height={10} fill={mix(WARM.cream, COLD.light, k)} opacity={0.5} />)}
      <rect x={-900} y={1580} width={2900} height={24} fill={mix('#7A5A52', COLD.grey, k)} stroke={INK} strokeWidth={5} />
      <rect x={-900} y={1604} width={2900} height={900} fill={mix('#5A4446', '#1E2A44', k)} />
      {Array.from({length: 14}).map((_, i) => <path key={i} d={`M ${-900 + i * 220} 1604 L ${-1000 + i * 240} 2400`} stroke={mix('#4A3638', '#18223A', k)} strokeWidth={5} />)}
      {/* parked car */}
      {car && (
        <g transform="translate(860 1540)">
          <ellipse cx={0} cy={24} rx={290} ry={22} fill="#000" opacity={0.35} />
          <path d="M -280 0 L -280 -90 Q -270 -120 -220 -126 L -150 -130 Q -110 -210 -20 -214 L 90 -214 Q 160 -210 200 -134 L 250 -126 Q 286 -116 286 -80 L 286 0 Z" fill={mix(WARM.rose, '#3E4E6E', k)} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <path d="M -130 -130 Q -96 -192 -24 -196 L 40 -196 L 40 -130 Z" fill={mix('#F4D8AC', '#9BB8E0', k)} opacity={0.7} stroke={INK} strokeWidth={6} />
          <path d="M 60 -196 L 92 -196 Q 150 -192 180 -130 L 60 -130 Z" fill={mix('#F4D8AC', '#9BB8E0', k)} opacity={0.7} stroke={INK} strokeWidth={6} />
          <path d="M -270 -60 L 280 -60" stroke={INK} strokeWidth={4} opacity={0.5} />
          <rect x={270} y={-104} width={18} height={26} rx={6} fill="#FFE9B0" />
          <rect x={-286} y={-100} width={14} height={24} rx={6} fill="#E05A5A" />
          {[-170, 170].map((wx) => (
            <g key={wx}>
              <circle cx={wx} cy={0} r={50} fill="#14161E" stroke={INK} strokeWidth={6} />
              <circle cx={wx} cy={0} r={22} fill="#9BA8BA" stroke={INK} strokeWidth={4} />
            </g>
          ))}
        </g>
      )}
      {[-260, 340, 1180].map((x, i) => (
        <LampPost key={x} x={x} base={1600} h={640} on={lampOn} glow={mix(WARM.gold, '#BFD4FF', k)} t={t} i={i} />
      ))}
      <Tree x={-60} base={1595} s={1.1} c={mix('#5A6A3E', '#1E3340', k)} d={mix('#4A3428', '#121826', k)} t={t} />
      <Tree x={1260} base={1595} s={1.2} c={mix('#6A6A3E', '#1E3340', k)} d={mix('#4A3428', '#121826', k)} t={t} />
    </g>
  );
};

/* ------------------------------------------------------------------ park (sunset memory ↔ cold night) */
export const BENCH = {feetY: 1770, seatH: 150, x: 540, half: 330};
export const Park: React.FC<{t: number; cold: number}> = ({t, cold}) => {
  const k = cold;
  const top = mix(WARM.brown, COLD.night, k);
  const mid = mix(WARM.rose, COLD.deep, k);
  const low = mix(WARM.cream, COLD.steel, k);
  const hill = mix('#8A6A4E', '#1A2744', k);
  const grass = mix('#7A7A46', '#1D2E3A', k);
  const grass2 = mix('#6A6A3C', '#172634', k);
  const path = mix('#C9A27A', '#3A4A64', k);
  return (
    <g>
      <defs>
        <linearGradient id="pk2-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="0.55" stopColor={mid} />
          <stop offset="1" stopColor={low} />
        </linearGradient>
      </defs>
      <rect x={-900} y={-600} width={2900} height={2000} fill="url(#pk2-sky)" />
      <Layer depth={0.1}>
        <g opacity={1 - k}>
          <circle cx={700} cy={1030} r={300} fill={WARM.cream} opacity={0.4} filter="url(#blur24)" />
          <circle cx={700} cy={1030} r={120} fill="#FFE9C2" />
        </g>
        <g opacity={k}>
          <Stars t={t} n={100} />
          <circle cx={300} cy={330} r={110} fill="#E8EEFF" opacity={0.14} filter="url(#blur24)" />
          <circle cx={300} cy={330} r={40} fill="#E8EEFF" />
        </g>
        <Skyline t={t} base={1120} seed={41} n={30} w={78} x0={-700} hMin={120} hMax={380} fill={mix('#8A5A56', '#14203A', k)} win={mix(WARM.gold, '#9BB8E0', k)} winK={0.2 + 0.5 * k} />
        {/* sunset clouds */}
        {[[-100, 620, 260], [520, 520, 200], [1000, 700, 240]].map(([x, y, w], i) => (
          <ellipse key={i} cx={x + ((t * 6 + i * 40) % 80)} cy={y} rx={w} ry={34} fill={mix(WARM.cream, '#2C3D5C', k)} opacity={0.5} />
        ))}
      </Layer>
      <Layer depth={0.35}>
        <path d="M -900 1180 Q -300 1060 300 1150 Q 800 1080 1300 1140 Q 1700 1100 2100 1160 L 2100 1500 L -900 1500 Z" fill={hill} />
        {[-500, -150, 950, 1400].map((x, i) => <Tree key={x} x={x} base={1190} s={0.7} c={mix('#7A6A40', '#18283A', k)} d={mix('#4A3428', '#101624', k)} t={t + i} />)}
      </Layer>
      <rect x={-900} y={1230} width={2900} height={1200} fill={grass} />
      {Array.from({length: 40}).map((_, i) => {
        const x = -800 + ((i * 173) % 2600);
        const y = 1260 + ((i * 89) % 600);
        return <path key={i} d={`M ${x} ${y} l -6 -18 M ${x} ${y} l 2 -22 M ${x} ${y} l 9 -16`} stroke={grass2} strokeWidth={4} strokeLinecap="round" />;
      })}
      <path d="M 340 1230 L 740 1230 L 1500 2400 L -420 2400 Z" fill={path} opacity={0.9} />
      <path d="M 340 1230 L -420 2400 M 740 1230 L 1500 2400" stroke={INK} strokeWidth={5} opacity={0.4} />
      <Tree x={-140} base={1450} s={1.35} c={mix('#86733E', '#1E3340', k)} d={mix('#4A3428', '#121826', k)} t={t} />
      <Tree x={1240} base={1420} s={1.25} c={mix('#8A7040', '#1E3340', k)} d={mix('#4A3428', '#121826', k)} t={t + 2} />
      <LampPost x={-20} base={1560} h={700} on={0.2 + 0.8 * k} glow={mix(WARM.gold, '#BFD4FF', k * 0.6)} t={t} i={0} />
      <LampPost x={1110} base={1560} h={700} on={0.2 + 0.8 * k} glow={mix(WARM.gold, '#BFD4FF', k * 0.6)} t={t} i={1} />
      {/* bench (back + seat) */}
      <g>
        <ellipse cx={BENCH.x} cy={BENCH.feetY + 6} rx={380} ry={26} fill="#000" opacity={0.3} />
        {[-290, 290].map((dx) => <path key={dx} d={`M ${BENCH.x + dx} ${BENCH.feetY} L ${BENCH.x + dx} ${BENCH.feetY - 330}`} stroke="#1A1D26" strokeWidth={18} strokeLinecap="round" />)}
        {[0, 1, 2].map((i) => <rect key={i} x={BENCH.x - BENCH.half} y={BENCH.feetY - 330 + i * 52} width={BENCH.half * 2} height={36} rx={8} fill={mix('#8A5A3A', '#3A4A64', k)} stroke={INK} strokeWidth={6} />)}
        <rect x={BENCH.x - BENCH.half - 20} y={BENCH.feetY - BENCH.seatH - 14} width={BENCH.half * 2 + 40} height={34} rx={8} fill={mix('#9A6A46', '#45577A', k)} stroke={INK} strokeWidth={6} />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ car interior (memory) */
/** Warm out-of-focus street lights seen through the windshield. */
export const Bokeh: React.FC<{t: number; warm?: boolean}> = ({t, warm = true}) => {
  const r = rng(7);
  return (
    <g>
      <rect x={-900} y={-600} width={2900} height={3000} fill={warm ? '#2A1A22' : COLD.night} />
      <ellipse cx={540} cy={1100} rx={900} ry={500} fill={warm ? WARM.brown : COLD.deep} opacity={0.5} filter="url(#blur24)" />
      {Array.from({length: 34}).map((_, i) => {
        const x = -200 + r() * 1500 + Math.sin(t * 0.3 + i) * 10;
        const y = 300 + r() * 1300;
        const rad = 30 + r() * 70;
        const c = warm ? [WARM.gold, WARM.orange, WARM.cream, WARM.rose][i % 4] : ['#9BB8E0', COLD.light][i % 2];
        return <circle key={i} cx={x} cy={y} r={rad} fill={c} opacity={0.18 + 0.2 * Math.abs(Math.sin(t * 0.8 + i))} />;
      })}
    </g>
  );
};
export const CAR_SEAT = {feetY: 1980, seatH: 150};
export const CarFrame: React.FC<{t: number}> = ({t}) => {
  const sw = Math.sin(t * 2.2) * 9;
  return (
    <g>
      {/* windshield glare */}
      <path d="M 120 380 L 360 380 L 140 1340 L -80 1340 Z" fill="#FFE9C2" opacity={0.06} />
      {/* roof, pillars */}
      <path d="M -900 -600 L 2000 -600 L 2000 360 Q 540 290 -900 360 Z" fill="#14101A" />
      <path d="M -900 360 Q 540 290 2000 360" stroke={INK} strokeWidth={10} fill="none" />
      <path d="M -900 340 L 40 360 L -160 1720 L -900 1720 Z" fill="#1A141E" stroke={INK} strokeWidth={8} />
      <path d="M 2000 340 L 1040 360 L 1240 1720 L 2000 1720 Z" fill="#1A141E" stroke={INK} strokeWidth={8} />
      {/* rear-view mirror + swinging air freshener */}
      <path d="M 540 330 L 540 380" stroke="#0A0A10" strokeWidth={12} />
      <rect x={440} y={370} width={200} height={60} rx={20} fill="#1E1A24" stroke={INK} strokeWidth={6} />
      <g transform={`rotate(${sw} 540 430)`}>
        <path d="M 540 430 L 540 520" stroke="#EADBC0" strokeWidth={3} />
        <path d="M 540 520 L 570 560 L 556 610 L 524 610 L 510 560 Z" fill={WARM.rose} stroke={INK} strokeWidth={4} />
      </g>
      {/* dashboard + steering wheel */}
      <path d="M -900 1720 Q 540 1630 2000 1720 L 2000 2500 L -900 2500 Z" fill="#1E1822" stroke={INK} strokeWidth={10} />
      <path d="M -900 1780 Q 540 1690 2000 1780" stroke="#2C2430" strokeWidth={20} fill="none" />
      <rect x={480} y={1740} width={120} height={60} rx={10} fill="#0F0C14" stroke={INK} strokeWidth={5} />
      <rect x={494} y={1752} width={92} height={36} rx={6} fill={WARM.gold} opacity={0.5} />
      <g transform="translate(190 1820)">
        <ellipse cx={0} cy={0} rx={190} ry={150} fill="none" stroke="#0F0C14" strokeWidth={34} />
        <ellipse cx={0} cy={0} rx={190} ry={150} fill="none" stroke={INK} strokeWidth={6} />
        <path d="M -170 10 L 170 10 M 0 10 L 0 140" stroke="#0F0C14" strokeWidth={26} />
      </g>
    </g>
  );
};
