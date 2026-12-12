import React from 'react';
import {Layer, rng} from '../../por-esos-ojos/core/camera';
import {INK} from '../../colapso/components/Stickman';
import {mix} from '../../colapso/components/ParkBackground';
import {Glow} from '../../aquelnap/env/World';
import {Skyline, Stars, StringLights} from '../../lacancion/env/Places';
import {PARTY} from '../data/timeline';

const P = PARTY;
const HUES = [P.fuchsia, P.cyan, P.violet, P.gold, P.neon, P.red];
/** Colour of the club lights at time t (they rotate through the party palette). */
export const clubHue = (t: number, i = 0) => HUES[(Math.floor(t * 1.6) + i) % HUES.length];

/* ================================================================== club */
export const CLUB = {feetY: 1780, boothY: 1180};

const Beam: React.FC<{x: number; y: number; a: number; c: string; len?: number; w?: number; o?: number}> = ({x, y, a, c, len = 1900, w = 260, o = 0.22}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} style={{mixBlendMode: 'screen'}}>
    <path d={`M -14 0 L 14 0 L ${w / 2} ${len} L ${-w / 2} ${len} Z`} fill={c} opacity={o} filter="url(#blur8)" />
    <path d={`M -4 0 L 4 0 L ${w / 6} ${len} L ${-w / 6} ${len} Z`} fill="#ffffff" opacity={o * 0.6} filter="url(#blur4)" />
  </g>
);

const DiscoBall: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M 0 -400 L 0 -90" stroke="#0A0816" strokeWidth={8} />
    <Glow x={0} y={0} r={190} c="#ffffff" o={0.25} />
    <circle r={90} fill="#B9B6D6" stroke={INK} strokeWidth={7} />
    {Array.from({length: 7}).map((_, r) =>
      Array.from({length: 9}).map((__, c) => {
        const ang = ((c / 9) * Math.PI * 2 + t * 1.3) % (Math.PI * 2);
        const vis = Math.cos(ang);
        if (vis < 0) return null;
        const lat = (r - 3) / 3.6;
        const rr = 90 * Math.sqrt(1 - lat * lat);
        const px = Math.sin(ang) * rr;
        const py = lat * 86;
        const on = (r * 9 + c + Math.floor(t * 8)) % 7 === 0;
        return <rect key={`${r}-${c}`} x={px - 9 * vis} y={py - 7} width={18 * vis} height={14} fill={on ? '#ffffff' : HUES[(r + c) % HUES.length]} opacity={on ? 1 : 0.55} />;
      }),
    )}
    <circle r={90} fill="none" stroke={INK} strokeWidth={7} />
    {[0, 1, 2].map((i) => {
      const k = (t * 1.7 + i * 0.33) % 1;
      return <path key={i} d="M 0 -24 L 6 -6 L 24 0 L 6 6 L 0 24 L -6 6 L -24 0 L -6 -6 Z" fill="#fff" transform={`translate(${Math.sin(i * 2.4) * 70} ${Math.cos(i * 1.9) * 60}) scale(${Math.sin(k * Math.PI)})`} />;
    })}
  </g>
);

/** LED wall behind the DJ: pixels pulse in waves with the beat. */
const LedWall: React.FC<{t: number; x: number; y: number; w: number; h: number}> = ({t, x, y, w, h}) => {
  const cols = 22;
  const rows = 9;
  const cw = w / cols;
  const ch = h / rows;
  return (
    <g>
      <rect x={x - 12} y={y - 12} width={w + 24} height={h + 24} rx={10} fill="#07051A" stroke={INK} strokeWidth={8} />
      {Array.from({length: rows}).map((_, r) =>
        Array.from({length: cols}).map((__, c) => {
          const wave = Math.sin(c * 0.5 - t * 4 + Math.sin(r * 0.7 + t) * 1.4);
          const hue = HUES[(c + r + Math.floor(t * 2)) % HUES.length];
          return <rect key={`${r}-${c}`} x={x + c * cw + 2} y={y + r * ch + 2} width={cw - 4} height={ch - 4} rx={3} fill={hue} opacity={0.15 + 0.55 * Math.max(0, wave)} />;
        }),
      )}
      <rect x={x} y={y} width={w} height={h} fill="url(#club-ledsheen)" opacity={0.4} />
    </g>
  );
};

const Speaker: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => {
  const pump = 1 + Math.max(0, Math.sin(t * 3.4 * Math.PI)) * 0.05;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-110} y={-520} width={220} height={520} rx={14} fill="#100C22" stroke={INK} strokeWidth={8} />
      {[-390, -170].map((cy) => (
        <g key={cy} transform={`translate(0 ${cy}) scale(${pump})`}>
          <circle r={84} fill="#1C1736" stroke={INK} strokeWidth={6} />
          <circle r={50} fill="#0A0816" stroke="#2E2856" strokeWidth={6} />
          <circle r={16} fill="#3A3270" />
        </g>
      ))}
      <rect x={-80} y={-70} width={160} height={30} rx={8} fill="#1C1736" />
    </g>
  );
};

export const Club: React.FC<{t: number; dim?: number; warm?: number; sign?: boolean}> = ({t, dim = 0, warm = 0, sign = true}) => {
  const R = rng(17);
  const beat = Math.max(0, Math.sin(t * 3.4 * Math.PI)) ** 3;
  return (
    <g>
      <defs>
        <linearGradient id="club-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#05031A" />
          <stop offset="0.55" stopColor={mix('#1A0A4A', '#3A1A2A', warm)} />
          <stop offset="1" stopColor={mix('#3A0E5A', '#5A2A2A', warm)} />
        </linearGradient>
        <linearGradient id="club-ledsheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity={0.5} />
          <stop offset="0.4" stopColor="#ffffff" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="club-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1A0E44" />
          <stop offset="1" stopColor="#090620" />
        </linearGradient>
      </defs>
      <rect x={-1300} y={-900} width={3700} height={3600} fill="url(#club-bg)" />
      {/* far: truss, LED wall, DJ booth */}
      <Layer depth={0.25}>
        <path d="M -1300 60 L 2400 60" stroke="#1E1840" strokeWidth={30} />
        {Array.from({length: 40}).map((_, i) => <path key={i} d={`M ${-1300 + i * 95} 45 L ${-1250 + i * 95} 75`} stroke="#2E2860" strokeWidth={6} />)}
        <LedWall t={t} x={60} y={330} w={960} h={430} />
        {sign && <text x={540} y={590} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={900} fontSize={120} fill="#ffffff" opacity={0.85} style={{filter: `drop-shadow(0 0 22px ${clubHue(t)})`}} letterSpacing={6}>
          NOCHE
        </text>}
        <Speaker x={-200} y={1200} s={0.9} t={t} />
        <Speaker x={1280} y={1200} s={0.9} t={t} />
        {/* side neon columns */}
        {[-560, 1640].map((x, i) => (
          <g key={x}>
            <rect x={x - 14} y={150} width={28} height={1050} rx={14} fill={i ? P.cyan : P.fuchsia} opacity={0.9} />
            <rect x={x - 60} y={150} width={120} height={1050} fill={i ? P.cyan : P.fuchsia} opacity={0.18} filter="url(#blur24)" />
          </g>
        ))}
      </Layer>
      {/* DJ booth (mid) */}
      <Layer depth={0.4}>
        <g transform={`translate(540 ${CLUB.boothY})`}>
          <rect x={-330} y={-40} width={660} height={240} rx={18} fill="#140E30" stroke={INK} strokeWidth={8} />
          <rect x={-330} y={-40} width={660} height={36} rx={10} fill={clubHue(t, 2)} opacity={0.75} />
          <rect x={-300} y={20} width={600} height={150} rx={10} fill="none" stroke={clubHue(t, 3)} strokeWidth={4} opacity={0.6} />
          {[-180, 180].map((x) => (
            <g key={x} transform={`translate(${x} -60)`}>
              <ellipse rx={90} ry={24} fill="#0A0816" stroke={INK} strokeWidth={5} />
              <path d={`M 0 0 L ${Math.cos(t * 7) * 80} ${Math.sin(t * 7) * 20}`} stroke={clubHue(t, 1)} strokeWidth={4} />
            </g>
          ))}
          <Glow x={0} y={-60} r={260} c={clubHue(t, 4)} o={0.3 + 0.25 * beat} />
        </g>
      </Layer>
      {/* disco ball, beams, lasers */}
      <DiscoBall x={540} y={250} t={t} />
      {[
        [-100, 0, 0],
        [280, 0, 1],
        [800, 0, 2],
        [1180, 0, 3],
      ].map(([x, , i]) => (
        <Beam key={i} x={x} y={70} a={Math.sin(t * (0.9 + i * 0.13) + i * 1.7) * 32} c={clubHue(t, i)} o={(0.16 + 0.14 * beat) * (1 - dim * 0.6)} />
      ))}
      <g style={{mixBlendMode: 'screen'}} opacity={(0.55 + 0.4 * beat) * (1 - dim)}>
        {Array.from({length: 9}).map((_, i) => {
          const a = -70 + i * 17.5 + Math.sin(t * 1.4 + i) * 6;
          const c = i % 2 ? P.cyan : P.fuchsia;
          return <path key={i} d={`M 540 ${CLUB.boothY - 60} L ${540 + Math.sin((a * Math.PI) / 180) * 2400} ${CLUB.boothY - 60 - Math.cos((a * Math.PI) / 180) * 2400}`} stroke={c} strokeWidth={3} opacity={0.6} />;
        })}
      </g>
      {/* dance floor: glossy tiles lit in a moving pattern + reflections */}
      <rect x={-1300} y={1380} width={3700} height={1500} fill="url(#club-floor)" />
      {Array.from({length: 7}).map((_, r) =>
        Array.from({length: 16}).map((__, c) => {
          const y0 = 1380 + r * r * 14 + r * 40;
          const y1 = 1380 + (r + 1) * (r + 1) * 14 + (r + 1) * 40;
          const spread = (y: number) => 1 + (y - 1380) / 700;
          const xa = 540 + (c - 8) * 190 * spread(y0);
          const xb = 540 + (c - 7) * 190 * spread(y0);
          const xc = 540 + (c - 7) * 190 * spread(y1);
          const xd = 540 + (c - 8) * 190 * spread(y1);
          const on = Math.sin(c * 0.9 + r * 1.3 - t * 3) > 0.55;
          return <path key={`${r}-${c}`} d={`M ${xa} ${y0} L ${xb} ${y0} L ${xc} ${y1} L ${xd} ${y1} Z`} fill={on ? HUES[(c + r) % HUES.length] : '#140C38'} opacity={on ? 0.35 : 0.6} stroke="#2A1E60" strokeWidth={3} />;
        }),
      )}
      {Array.from({length: 7}).map((_, i) => (
        <rect key={i} x={-300 + i * 260} y={1400} width={30} height={500} fill={clubHue(t, i)} opacity={0.08 + 0.06 * beat} filter="url(#blur8)" />
      ))}
      {/* haze */}
      {Array.from({length: 7}).map((_, i) => (
        <ellipse key={i} cx={-400 + ((t * (20 + i * 4) + R() * 2000) % 2200)} cy={1150 + R() * 300} rx={460} ry={90} fill={mix('#B98CFF', '#FFD6A0', warm)} opacity={0.09} filter="url(#blur24)" />
      ))}
      <rect x={-1300} y={-900} width={3700} height={3600} fill="#04020E" opacity={dim * 0.45} />
    </g>
  );
};

/** Confetti / sparkles in the light (foreground, screen space of the plane). */
export const Sparkles: React.FC<{t: number; n?: number; area?: [number, number, number, number]; colors?: string[]}> = ({t, n = 30, area = [-200, 0, 1480, 1900], colors = HUES}) => {
  const R = rng(5);
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const x = area[0] + R() * (area[2] - area[0]);
        const sp = 40 + R() * 80;
        const y = area[1] + ((R() * (area[3] - area[1]) + t * sp) % (area[3] - area[1]));
        const s = 4 + R() * 7;
        return <rect key={i} x={x + Math.sin(t * 2 + i) * 20} y={y} width={s} height={s * 1.6} rx={2} fill={colors[i % colors.length]} opacity={0.75} transform={`rotate(${(t * 120 + i * 40) % 360} ${x} ${y})`} />;
      })}
    </g>
  );
};

/* ================================================================== bar corner (meeting new people) */
export const BAR = {feetY: 1800, stool: 250};
export const ClubBar: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-1300} y={-900} width={3700} height={3600} fill="#0E0828" />
    <Layer depth={0.3}>
      {/* back shelves with backlit bottles */}
      <rect x={-500} y={360} width={2080} height={700} fill="#160E3A" stroke={INK} strokeWidth={8} />
      <rect x={-500} y={360} width={2080} height={700} fill={P.violet} opacity={0.18} />
      {[520, 760, 990].map((y, r) => (
        <g key={y}>
          <rect x={-500} y={y} width={2080} height={16} fill="#2E2266" stroke={INK} strokeWidth={4} />
          {Array.from({length: 22}).map((_, i) => {
            const x = -460 + i * 92 + (r % 2) * 40;
            const c = [P.gold, P.cyan, P.fuchsia, '#7CF29A', P.red][(i + r) % 5];
            const h = 110 + ((i * 37 + r * 13) % 60);
            return (
              <g key={i}>
                <rect x={x} y={y - h} width={40} height={h} rx={10} fill={c} opacity={0.55} stroke={INK} strokeWidth={4} />
                <rect x={x + 12} y={y - h - 30} width={16} height={34} fill="#1A1238" stroke={INK} strokeWidth={3} />
                <rect x={x + 8} y={y - h + 20} width={8} height={h - 40} rx={4} fill="#fff" opacity={0.25} />
              </g>
            );
          })}
        </g>
      ))}
      <g style={{filter: `drop-shadow(0 0 16px ${P.cyan})`}}>
        <text x={540} y={300} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={900} fontSize={110} fill="none" stroke={P.cyan} strokeWidth={7} opacity={Math.sin(t * 13) > 0.96 ? 0.4 : 1}>
          BAR
        </text>
      </g>
      <Glow x={540} y={280} r={300} c={P.cyan} o={0.18} />
    </Layer>
    {/* pendant lamps */}
    {[120, 540, 960].map((x, i) => (
      <g key={x} transform={`translate(${x} 0) rotate(${Math.sin(t * 0.8 + i) * 1.5} 0 -200)`}>
        <path d="M 0 -200 L 0 560" stroke="#0A0816" strokeWidth={5} />
        <path d="M -60 620 L 60 620 L 34 560 L -34 560 Z" fill={P.gold} stroke={INK} strokeWidth={5} />
        <Glow x={0} y={680} r={160} c={P.gold} o={0.4} />
        <path d="M -60 620 L 60 620 L 220 1300 L -220 1300 Z" fill={P.gold} opacity={0.06} />
      </g>
    ))}
    {/* counter */}
    <rect x={-1300} y={1290} width={3700} height={60} rx={10} fill="#3A2470" stroke={INK} strokeWidth={8} />
    <rect x={-1300} y={1300} width={3700} height={10} fill={P.fuchsia} opacity={0.8} />
    <rect x={-1300} y={1350} width={3700} height={600} fill="#1A1040" stroke={INK} strokeWidth={8} />
    {Array.from({length: 20}).map((_, i) => <rect key={i} x={-1300 + i * 190} y={1360} width={10} height={600} fill="#2A1E5A" />)}
    <rect x={-1300} y={1880} width={3700} height={1000} fill="#0C0820" />
    {/* glasses on the counter */}
    {[300, 380, 760].map((x, i) => (
      <g key={x} transform={`translate(${x} 1290)`}>
        <path d="M -24 -90 L 24 -90 L 18 0 L -18 0 Z" fill={[P.fuchsia, '#7CF29A', P.gold][i]} opacity={0.6} stroke={INK} strokeWidth={4} />
        <path d="M -24 -90 L 24 -90" stroke="#fff" strokeWidth={4} opacity={0.6} />
        <path d={`M 6 -90 L ${16 + i * 4} -130`} stroke="#fff" strokeWidth={4} />
      </g>
    ))}
  </g>
);

/* ================================================================== concert */
export const STAGE = {feetY: 1880};
export const Concert: React.FC<{t: number}> = ({t}) => {
  const beat = Math.max(0, Math.sin(t * 3.3 * Math.PI)) ** 3;
  return (
    <g>
      <rect x={-1300} y={-900} width={3700} height={3600} fill="#06041A" />
      <Layer depth={0.2}>
        {/* stage roof + screen */}
        <path d="M -700 120 L 1780 120 L 1680 260 L -600 260 Z" fill="#151030" stroke={INK} strokeWidth={8} />
        <rect x={40} y={320} width={1000} height={560} rx={16} fill="#0A0820" stroke={INK} strokeWidth={8} />
        <rect x={60} y={340} width={960} height={520} rx={10} fill={clubHue(t * 0.5, 1)} opacity={0.35} />
        {Array.from({length: 12}).map((_, i) => (
          <rect key={i} x={100 + i * 76} y={840 - (0.3 + 0.7 * Math.abs(Math.sin(t * 5 + i * 0.7))) * 220} width={50} height={(0.3 + 0.7 * Math.abs(Math.sin(t * 5 + i * 0.7))) * 220} rx={8} fill="#fff" opacity={0.75} />
        ))}
        <text x={540} y={440} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={900} fontSize={84} fill="#fff" opacity={0.9} letterSpacing={10}>
          EN VIVO
        </text>
        {/* stage deck with band silhouettes */}
        <rect x={-700} y={1000} width={2480} height={80} fill="#1A1438" stroke={INK} strokeWidth={8} />
        {[220, 540, 860].map((x, i) => (
          <g key={x} transform={`translate(${x} 1000)`}>
            <circle cx={0} cy={-260 - Math.abs(Math.sin(t * 6 + i)) * 10} r={60} fill="#05030F" />
            <rect x={-60} y={-200 - Math.abs(Math.sin(t * 6 + i)) * 10} width={120} height={200} rx={40} fill="#05030F" />
            {i === 0 && <path d="M -90 -120 L 110 -40" stroke="#05030F" strokeWidth={22} strokeLinecap="round" />}
            {i === 1 && <path d="M 0 -200 L 0 -300" stroke="#05030F" strokeWidth={10} />}
          </g>
        ))}
        {[-260, 1340].map((x) => (
          <g key={x}>
            <rect x={x - 120} y={420} width={240} height={580} fill="#0E0A24" stroke={INK} strokeWidth={8} />
            {[540, 760].map((y) => <circle key={y} cx={x} cy={y} r={80} fill="#1A1438" stroke={INK} strokeWidth={6} />)}
          </g>
        ))}
      </Layer>
      {/* beams from the roof */}
      {[-200, 200, 540, 880, 1280].map((x, i) => (
        <Beam key={i} x={x} y={260} a={Math.sin(t * 1.1 + i * 1.3) * 28} c={clubHue(t, i)} o={0.12 + 0.18 * beat} w={320} />
      ))}
      {/* phone lights in the crowd */}
      <Layer depth={0.5}>
        {Array.from({length: 40}).map((_, i) => {
          const x = -500 + ((i * 97) % 2100);
          const y = 1150 + ((i * 53) % 260);
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={30} fill="#FFF6D6" opacity={0.12} filter="url(#blur8)" />
              <rect x={x - 6} y={y - 10} width={12} height={20} rx={3} fill="#FFF6D6" opacity={0.75 * (0.6 + 0.4 * Math.sin(t * 2 + i))} />
            </g>
          );
        })}
      </Layer>
      <rect x={-1300} y={1500} width={3700} height={1400} fill="#0A0720" />
    </g>
  );
};

/* ================================================================== city street: night → dawn → day */
export const STREET_Y = 1780;
export const CityStreet: React.FC<{t: number; dawn: number; day?: number}> = ({t, dawn, day = 0}) => {
  const d = dawn;
  const top = mix(mix('#0C1240', '#5A6ACF', d), '#6EC4FF', day);
  const mid = mix(mix('#3A2A8A', '#FF9E7A', d), '#BFE8FF', day);
  const low = mix(mix('#7A3A9A', '#FFD08A', d), '#E8F7FF', day);
  const b1 = mix(mix('#1C1850', '#7A5A8A', d), '#7FA6C8', day);
  const b2 = mix(mix('#141040', '#5A3E6A', d), '#5E86AE', day);
  const winOn = Math.max(0, 1 - d * 0.8 - day);
  const sunUp = d * (1 - day);
  return (
    <g>
      <defs>
        <linearGradient id="cs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="0.6" stopColor={mid} />
          <stop offset="1" stopColor={low} />
        </linearGradient>
      </defs>
      <rect x={-1300} y={-900} width={3700} height={3600} fill="url(#cs-sky)" />
      <Layer depth={0.06}>
        <g opacity={Math.max(0, 1 - d * 1.4 - day)}>
          <Stars t={t} n={80} k={0.7} />
        </g>
        <g opacity={sunUp}>
          <Glow x={540} y={1020} r={520} c="#FFB25E" o={0.55} />
          <circle cx={540} cy={1060 - d * 80} r={130} fill="#FFE6A8" />
        </g>
        {[[-300, 420, 320], [700, 560, 260], [1300, 380, 300]].map(([x, y, w], i) => (
          <ellipse key={i} cx={x + ((t * 10 + i * 70) % 160)} cy={y} rx={w} ry={42} fill={mix(mix('#8A6ACF', '#FFC8B0', d), '#FFFFFF', day)} opacity={0.35} />
        ))}
        {day > 0.3 &&
          [0, 1, 2].map((i) => {
            const x = ((t * 60 + i * 300) % 1800) - 400;
            return <path key={i} d={`M ${x} ${300 + i * 40} q 12 -12 24 0 q 12 -12 24 0`} stroke="#2A3A5A" strokeWidth={4} fill="none" opacity={day} />;
          })}
      </Layer>
      <Layer depth={0.18}>
        <Skyline t={t} base={1220} seed={81} n={42} w={84} x0={-1300} hMin={260} hMax={720} fill={b1} win={mix('#FFD166', '#FFF2D8', d)} winK={0.7 * winOn} />
      </Layer>
      <Layer depth={0.36}>
        <Skyline t={t} base={1260} seed={82} n={30} w={124} x0={-1300} hMin={140} hMax={420} fill={b2} win={mix(P.cyan, '#FFE0B0', d)} winK={0.6 * winOn} />
      </Layer>
      {/* storefronts + trees */}
      <Layer depth={0.62}>
        {Array.from({length: 9}).map((_, i) => {
          const x = -1200 + i * 400;
          const c = [P.fuchsia, P.cyan, P.gold, P.violet][i % 4];
          return (
            <g key={i}>
              <rect x={x} y={900} width={390} height={420} fill={mix(mix('#221A58', '#8A6A7A', d), '#C8D8E8', day)} stroke={INK} strokeWidth={6} />
              <rect x={x + 28} y={1080} width={334} height={230} fill={mix(c, '#FFE6B8', Math.max(d, day))} opacity={0.25} stroke={INK} strokeWidth={5} />
              <path d={`M ${x + 10} 1080 L ${x + 380} 1080 L ${x + 362} 1030 L ${x + 28} 1030 Z`} fill={mix(c, ['#FF8A6A', '#5BD68A', '#FFD166', '#7FD4FF'][i % 4], Math.max(d, day))} stroke={INK} strokeWidth={5} />
              {[0, 1, 2].map((k) => <rect key={k} x={x + 40 + k * 116} y={930} width={80} height={70} fill={k === i % 3 ? '#FFD166' : mix('#2A2470', '#9AB0C8', Math.max(d, day))} opacity={0.8} stroke={INK} strokeWidth={4} />)}
            </g>
          );
        })}
      </Layer>
      {/* street trees */}
      {[-520, 160, 980, 1660].map((x, i) => (
        <g key={x} transform={`translate(${x} 1560) rotate(${Math.sin(t * 0.9 + i) * 1.2} 0 0)`}>
          <rect x={-14} y={-300} width={28} height={300} fill="#3A2A2A" stroke={INK} strokeWidth={5} />
          {[[-70, -360, 110], [60, -380, 120], [0, -460, 120]].map(([cx, cy, r], k) => (
            <circle key={k} cx={cx} cy={cy} r={r} fill={mix(mix('#1E3A5A', '#7A6A4A', d), '#4FB86A', day)} stroke={INK} strokeWidth={6} />
          ))}
          <Glow x={0} y={-400} r={160} c={mix('#21E4FF', '#FFD166', Math.max(d, day))} o={0.12} />
        </g>
      ))}
      {/* road */}
      <rect x={-1300} y={1330} width={3700} height={210} fill={mix(mix('#16123A', '#4A3A4A', d), '#6A7488', day)} />
      {Array.from({length: 14}).map((_, i) => <rect key={i} x={-1300 + i * 280 - ((t * 60) % 280)} y={1430} width={140} height={12} fill="#FFE8B0" opacity={0.5} />)}
      {/* sidewalk */}
      <rect x={-1300} y={1540} width={3700} height={1400} fill={mix(mix('#221C4A', '#B88A7A', d), '#C8CCD8', day)} />
      <rect x={-1300} y={1540} width={3700} height={14} fill={mix(mix('#3A2E7A', '#E8B89A', d), '#E8ECF4', day)} />
      {Array.from({length: 20}).map((_, i) => <path key={i} d={`M ${-1300 + i * 200} 1554 L ${-1400 + i * 240} 2900`} stroke="#000" strokeWidth={3} opacity={0.08} />)}
      <ellipse cx={540} cy={1700} rx={1100} ry={120} fill={mix(P.violet, '#FFB25E', Math.max(d, day))} opacity={0.12} />
    </g>
  );
};

/* ================================================================== gym (morning) */
export const GYM = {feetY: 1800};
export const Gym: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-1300} y={-900} width={3700} height={3600} fill="#E9EEF5" />
    <Layer depth={0.3}>
      {/* big windows with morning light */}
      {[-300, 300, 900].map((x) => (
        <g key={x}>
          <rect x={x} y={200} width={520} height={900} fill="#BFE6FF" stroke="#2A3448" strokeWidth={14} />
          <rect x={x} y={760} width={520} height={340} fill="#9AD0F0" />
          <Skyline t={t} base={1100} seed={33 + x} n={6} w={88} x0={x + 10} hMin={60} hMax={260} fill="#8AB2D0" win="#ffffff" winK={0} />
          <path d={`M ${x + 260} 200 L ${x + 260} 1100 M ${x} 650 L ${x + 520} 650`} stroke="#2A3448" strokeWidth={10} />
        </g>
      ))}
      <path d="M -300 200 L 1420 200 L 2200 1700 L -1200 1700 Z" fill="#FFF6D6" opacity={0.12} />
    </Layer>
    {/* weights rack */}
    <g transform="translate(1420 1500)">
      <rect x={-260} y={-40} width={520} height={30} fill="#2A3448" stroke={INK} strokeWidth={6} />
      <rect x={-260} y={-260} width={520} height={30} fill="#2A3448" stroke={INK} strokeWidth={6} />
      {[-200, -90, 20, 130].map((x, i) => (
        <g key={x}>
          <rect x={x} y={-110 - i * 4} width={70} height={70 + i * 8} rx={10} fill={['#FF4F6A', '#2E6BFF', '#FFC94A', '#1E1E30'][i]} stroke={INK} strokeWidth={5} />
          <rect x={x + 14} y={-310} width={42} height={52} rx={8} fill="#1E1E30" stroke={INK} strokeWidth={4} />
        </g>
      ))}
      <rect x={-260} y={-260} width={22} height={260} fill="#2A3448" />
      <rect x={238} y={-260} width={22} height={260} fill="#2A3448" />
    </g>
    {/* bench + plant */}
    <g transform="translate(-260 1720)">
      <rect x={-200} y={-120} width={400} height={50} rx={20} fill="#1E1E30" stroke={INK} strokeWidth={6} />
      <path d="M -150 -70 L -150 0 M 150 -70 L 150 0" stroke="#2A3448" strokeWidth={18} />
    </g>
    <g transform="translate(-620 1700)">
      <rect x={-70} y={-130} width={140} height={130} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      {[-40, 0, 40].map((a, i) => <path key={i} d={`M 0 -130 Q ${a * 2} -280 ${a * 3} -360`} stroke="#3FAE6A" strokeWidth={26} strokeLinecap="round" fill="none" transform={`rotate(${Math.sin(t + i) * 2} 0 -130)`} />)}
    </g>
    {/* floor mats */}
    <rect x={-1300} y={1500} width={3700} height={1400} fill="#3A4258" />
    {Array.from({length: 16}).map((_, i) => <path key={i} d={`M ${-1300 + i * 240} 1500 L ${-1500 + i * 280} 2900`} stroke="#2A3044" strokeWidth={6} />)}
    <ellipse cx={540} cy={1640} rx={900} ry={80} fill="#FFF6D6" opacity={0.18} />
  </g>
);

/* ================================================================== mountain viewpoint (freedom) */
export const VIEW = {feetY: 1780};
export const Mountain: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="mt-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4FA8FF" />
        <stop offset="0.55" stopColor="#9EDBFF" />
        <stop offset="1" stopColor="#FFE6B8" />
      </linearGradient>
    </defs>
    <rect x={-1300} y={-900} width={3700} height={3600} fill="url(#mt-sky)" />
    <Layer depth={0.05}>
      <Glow x={900} y={520} r={360} c="#FFF2B8" o={0.6} />
      <circle cx={900} cy={520} r={110} fill="#FFF6D8" />
      {[[-200, 380, 300], [500, 300, 220], [1300, 460, 280]].map(([x, y, w], i) => (
        <g key={i} transform={`translate(${(t * 12 + i * 90) % 240} 0)`}>
          <ellipse cx={x} cy={y} rx={w} ry={50} fill="#ffffff" opacity={0.85} />
          <ellipse cx={x + w * 0.3} cy={y - 34} rx={w * 0.5} ry={46} fill="#ffffff" opacity={0.85} />
        </g>
      ))}
      {[0, 1, 2].map((i) => {
        const x = ((t * 70 + i * 160) % 1900) - 400;
        const f = Math.sin(t * 9 + i) * 8;
        return <path key={i} d={`M ${x} ${640 + i * 30} q 14 ${-10 - f} 28 0 q 14 ${-10 - f} 28 0`} stroke="#2A3A5A" strokeWidth={4} fill="none" />;
      })}
    </Layer>
    <Layer depth={0.12}>
      <path d="M -1300 1100 L -800 620 L -500 860 L -100 520 L 300 900 L 700 560 L 1100 880 L 1500 600 L 2400 1100 Z" fill="#7A8ACF" stroke={INK} strokeWidth={6} />
      <path d="M -100 520 L -40 600 L -140 640 Z M 700 560 L 770 650 L 640 660 Z M 1500 600 L 1560 680 L 1440 690 Z" fill="#ffffff" />
    </Layer>
    <Layer depth={0.25}>
      <path d="M -1300 1200 Q -700 880 -200 1040 Q 300 1180 800 960 Q 1300 820 2400 1120 L 2400 1400 L -1300 1400 Z" fill="#3FAE6A" stroke={INK} strokeWidth={6} />
      <ellipse cx={540} cy={1260} rx={520} ry={60} fill="#7FD4FF" stroke={INK} strokeWidth={5} />
      <ellipse cx={540} cy={1250} rx={420} ry={20} fill="#ffffff" opacity={0.45} />
      {Array.from({length: 14}).map((_, i) => (
        <path key={i} d={`M ${-1000 + i * 260} ${1220 - (i % 3) * 30} l 30 -90 l 30 90 Z`} fill="#2A7A4A" stroke={INK} strokeWidth={4} />
      ))}
    </Layer>
    {/* viewpoint deck + railing */}
    <rect x={-1300} y={1460} width={3700} height={1400} fill="#8A6A4A" />
    {Array.from({length: 16}).map((_, i) => <rect key={i} x={-1300} y={1470 + i * 36} width={3700} height={6} fill="#6A4A30" opacity={0.5} />)}
    <path d="M -1300 1360 L 2400 1360" stroke="#5A3A22" strokeWidth={16} />
    {Array.from({length: 24}).map((_, i) => <path key={i} d={`M ${-1300 + i * 160} 1360 L ${-1300 + i * 160} 1470`} stroke="#5A3A22" strokeWidth={10} />)}
    {/* wildflowers */}
    {Array.from({length: 18}).map((_, i) => (
      <g key={i} transform={`translate(${-900 + i * 170} ${1470}) rotate(${Math.sin(t * 2 + i) * 6})`}>
        <path d="M 0 0 L 0 -50" stroke="#2A7A4A" strokeWidth={4} />
        <circle cx={0} cy={-56} r={9} fill={['#FFD166', '#FF7096', '#ffffff'][i % 3]} stroke={INK} strokeWidth={3} />
      </g>
    ))}
  </g>
);

/* ================================================================== dressing area: wardrobe + full mirror + city window */
export const DRESS = {feetY: 1800, mirrorX: 760, mirrorY: 330, mirrorW: 420, mirrorH: 1430};
export const DressingRoom: React.FC<{t: number; reflection?: React.ReactNode; phoneGlow?: number}> = ({t, reflection, phoneGlow = 0}) => {
  const D = DRESS;
  return (
    <g>
      <defs>
        <linearGradient id="dr-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24185A" />
          <stop offset="1" stopColor="#3A2470" />
        </linearGradient>
        <clipPath id="dr-mirror">
          <rect x={D.mirrorX} y={D.mirrorY} width={D.mirrorW} height={D.mirrorH} rx={200} />
        </clipPath>
      </defs>
      <rect x={-1300} y={-900} width={3700} height={3600} fill="url(#dr-wall)" />
      <rect x={-1300} y={110} width={3700} height={10} fill={P.fuchsia} opacity={0.8} />
      <rect x={-1300} y={80} width={3700} height={120} fill={P.fuchsia} opacity={0.2} filter="url(#blur24)" />
      {/* window, left */}
      <svg x={-560} y={260} width={560} height={900} viewBox="-560 260 560 900" overflow="hidden">
        <rect x={-560} y={260} width={560} height={900} fill="#151058" />
        <rect x={-560} y={760} width={560} height={400} fill="#3A1E7A" />
        <Stars t={t} n={30} k={0.7} />
        <Skyline t={t} base={1160} seed={44} n={9} w={70} x0={-570} hMin={140} hMax={440} fill="#120C40" win={P.gold} winK={0.7} />
      </svg>
      <rect x={-560} y={260} width={560} height={900} fill="none" stroke="#0B0820" strokeWidth={22} />
      <path d="M -280 260 L -280 1160" stroke="#0B0820" strokeWidth={12} />
      {[0, 1].map((s) => (
        <path key={s} d={`M ${s ? -10 : -560} 240 Q ${s ? -60 + Math.sin(t) * 10 : -510 + Math.sin(t) * 10} 700 ${s ? -20 : -550} 1200 L ${s ? 60 : -630} 1200 Q ${s ? 40 : -610} 700 ${s ? 60 : -630} 240 Z`} fill={P.violet} opacity={0.85} stroke={INK} strokeWidth={5} />
      ))}
      {/* wardrobe, open, with hanging clothes */}
      <g transform="translate(60 0)">
        <rect x={0} y={300} width={560} height={1500} fill="#2A1A5A" stroke={INK} strokeWidth={8} />
        <rect x={20} y={320} width={520} height={1460} fill="#170E3A" />
        <path d="M 30 420 L 530 420" stroke="#8A7AC0" strokeWidth={10} />
        {Array.from({length: 7}).map((_, i) => {
          const c = ['#E2343F', '#2E6BFF', '#F2C230', '#1E1E30', '#9B5CFF', '#FFFFFF', '#1FA39A'][i];
          const sw = Math.sin(t * 1.4 + i) * 2;
          return (
            <g key={i} transform={`translate(${70 + i * 66} 420) rotate(${sw})`}>
              <path d="M 0 0 L 0 26 M -40 60 L 0 26 L 40 60" stroke="#C8C0E8" strokeWidth={5} fill="none" />
              <path d="M -46 60 L 46 60 L 52 380 L -52 380 Z" fill={c} stroke={INK} strokeWidth={5} />
            </g>
          );
        })}
        <rect x={40} y={1500} width={480} height={20} fill="#3A2A7A" />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${90 + i * 150} 1500 q 0 -30 30 -30 q 50 0 60 30 Z`} fill={['#F7F5FB', '#E2343F', '#1E1E30'][i]} stroke={INK} strokeWidth={5} />
        ))}
        <rect x={560} y={300} width={60} height={1500} fill="#3A2A7A" stroke={INK} strokeWidth={6} transform="skewY(4)" />
      </g>
      {/* full-length mirror with the reflection */}
      <g>
        <rect x={D.mirrorX - 22} y={D.mirrorY - 22} width={D.mirrorW + 44} height={D.mirrorH + 44} rx={222} fill="#C9A44A" stroke={INK} strokeWidth={8} />
        <g clipPath="url(#dr-mirror)">
          <rect x={D.mirrorX} y={D.mirrorY} width={D.mirrorW} height={D.mirrorH} fill="#2A2068" />
          <rect x={D.mirrorX} y={D.mirrorY + D.mirrorH - 330} width={D.mirrorW} height={330} fill="#1A1240" />
          <path d={`M ${D.mirrorX} ${D.mirrorY + 120} L ${D.mirrorX + 200} ${D.mirrorY + 120}`} stroke={P.fuchsia} strokeWidth={8} opacity={0.6} />
          {reflection}
          <path d={`M ${D.mirrorX + 40} ${D.mirrorY + 200} L ${D.mirrorX + 140} ${D.mirrorY + 120} M ${D.mirrorX + 40} ${D.mirrorY + 320} L ${D.mirrorX + 220} ${D.mirrorY + 170}`} stroke="#ffffff" strokeWidth={14} opacity={0.18} strokeLinecap="round" />
          <rect x={D.mirrorX} y={D.mirrorY} width={D.mirrorW} height={D.mirrorH} fill="#BFD3FF" opacity={0.08} />
        </g>
      </g>
      {/* string lights + polaroids */}
      <StringLights t={t} x0={1220} x1={1700} y={360} sag={60} n={7} color={P.gold} k={1} />
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${1320 + i * 200} ${520 + i * 40}) rotate(${-6 + i * 10})`}>
          <rect x={-60} y={-70} width={120} height={140} fill="#FFF2D8" stroke={INK} strokeWidth={4} />
          <rect x={-50} y={-60} width={100} height={96} fill={[P.cyan, P.fuchsia][i]} />
        </g>
      ))}
      {/* floor, rug, bed corner */}
      <rect x={-1300} y={1520} width={3700} height={1400} fill="#1C1240" />
      <ellipse cx={720} cy={1840} rx={640} ry={70} fill={P.fuchsia} opacity={0.22} />
      <rect x={1300} y={1250} width={900} height={330} rx={30} fill="#E8E2FF" stroke={INK} strokeWidth={8} />
      <rect x={1300} y={1100} width={60} height={480} rx={14} fill="#3A2A8A" stroke={INK} strokeWidth={6} />
      <Glow x={540} y={1100} r={300} c="#9DB8FF" o={0.25 * phoneGlow} />
    </g>
  );
};
