import React from 'react';
import {Layer} from '../../por-esos-ojos/core/camera';
import {INK} from './Stickman';

/**
 * Night park with a wooden gazebo (pérgola) and bench, lamp posts with halos, wet path and puddles.
 * World units: the bench is centred at x=540; ground line ≈ y1180; seated characters stand on y=BENCH.feetY.
 * `mode` 0 = warm memory, 1 = cold present (continuous). `rain` 0..1 controls ripples and wet sheen.
 */
export const BENCH = {feetY: 1720, seatH: 150, seatY: 1566, x0: 215, x1: 865};
const H = 1180;

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mix = (a: string, b: string, k: number) => {
  const A = hex(a);
  const B = hex(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join('');
};

const Lamp: React.FC<{x: number; s?: number; mode: number; t: number; i: number; on?: number}> = ({x, s = 1, mode, t, i, on = 1}) => {
  const top = H - 560 * s;
  const glow = mix('#FFC777', '#BFD4FF', mode);
  const flick = mode > 0.5 && i === 1 ? (Math.sin(t * 23) > 0.92 ? 0.4 : 1) : 1;
  const a = on * flick * (1 - 0.45 * mode);
  return (
    <g>
      <circle cx={x} cy={top} r={300 * s} fill="url(#pk-glow)" opacity={0.9 * a} style={{mixBlendMode: 'screen'}} />
      <rect x={x - 7 * s} y={top} width={14 * s} height={560 * s} fill="#141824" stroke={INK} strokeWidth={4} />
      <path d={`M ${x - 40 * s} ${top + 6 * s} L ${x + 40 * s} ${top + 6 * s} L ${x + 26 * s} ${top - 46 * s} L ${x - 26 * s} ${top - 46 * s} Z`} fill="#1b2030" stroke={INK} strokeWidth={5} />
      <rect x={x - 22 * s} y={top - 40 * s} width={44 * s} height={42 * s} fill={glow} opacity={0.3 + 0.7 * a} />
      <rect x={x - 22 * s} y={top + 520 * s} width={44 * s} height={40 * s} fill="#141824" stroke={INK} strokeWidth={4} />
      <circle cx={x} cy={top - 20 * s} r={60 * s} fill={glow} opacity={0.35 * a} filter="url(#blur14)" />
    </g>
  );
};

const Tree: React.FC<{x: number; s: number; c: string; d: string}> = ({x, s, c, d}) => (
  <g transform={`translate(${x} ${H}) scale(${s})`}>
    <rect x={-14} y={-260} width={28} height={260} fill={d} stroke={INK} strokeWidth={5} />
    <path d="M -10 -200 L -60 -260 M 10 -170 L 60 -240" stroke={d} strokeWidth={14} strokeLinecap="round" />
    {[[-80, -300, 110], [70, -320, 120], [0, -400, 140], [-30, -250, 90], [60, -240, 90]].map(([cx, cy, r], k) => (
      <circle key={k} cx={cx} cy={cy} r={r} fill={c} stroke={INK} strokeWidth={6} />
    ))}
    {[[-60, -330, 60], [20, -430, 70]].map(([cx, cy, r], k) => <circle key={k} cx={cx} cy={cy} r={r} fill="#ffffff" opacity={0.05} />)}
  </g>
);

export const Park: React.FC<{t: number; mode?: number; rain?: number; span?: [number, number]; lampsOn?: number; showGazebo?: boolean}> = ({t, mode = 0, rain = 1, span = [-600, 1700], lampsOn = 1, showGazebo = true}) => {
  const sky0 = mix('#0E1630', '#060A16', mode);
  const sky1 = mix('#27365A', '#101B33', mode);
  const sky2 = mix('#5A5872', '#1E2B45', mode);
  const ground0 = mix('#2B3246', '#161C2B', mode);
  const ground1 = mix('#1A1F2E', '#0C101A', mode);
  const tree = mix('#1E3A3E', '#11232B', mode);
  const treeFar = mix('#2A3B55', '#15213A', mode);
  const lampXs: number[] = [];
  for (let x = -420; x < span[1] + 600; x += 760) lampXs.push(x + 1000);
  const treeXs: number[] = [];
  for (let x = span[0] - 400; x < span[1] + 800; x += 520) treeXs.push(x);
  return (
    <g>
      <defs>
        <linearGradient id="pk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky0} />
          <stop offset="0.6" stopColor={sky1} />
          <stop offset="1" stopColor={sky2} />
        </linearGradient>
        <linearGradient id="pk-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={ground0} />
          <stop offset="1" stopColor={ground1} />
        </linearGradient>
        <radialGradient id="pk-glow">
          <stop offset="0" stopColor={mix('#FFD08A', '#C9DAFF', mode)} stopOpacity={0.75} />
          <stop offset="0.35" stopColor={mix('#FFB86B', '#9FB6E8', mode)} stopOpacity={0.28} />
          <stop offset="1" stopColor={mix('#FFB86B', '#9FB6E8', mode)} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="pk-refl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mix('#FFC777', '#BFD4FF', mode)} stopOpacity={0.7} />
          <stop offset="1" stopColor={mix('#FFC777', '#BFD4FF', mode)} stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={span[0] - 3000} y={-1500} width={span[1] - span[0] + 6000} height={H + 1520} fill="url(#pk-sky)" />
      {/* stars + moon when the sky clears (present) */}
      {mode > 0.3 && (
        <g opacity={(mode - 0.3) / 0.7}>
          {Array.from({length: 60}).map((_, i) => (
            <circle key={i} cx={((i * 397) % 2400) - 700} cy={-300 + ((i * 211) % 1100)} r={1.5 + (i % 3)} fill="#fff" opacity={0.35 + 0.4 * Math.abs(Math.sin(t * 0.8 + i))} />
          ))}
        </g>
      )}
      {/* distant city / tree line */}
      <Layer depth={0.25} blur={8}>
        {Array.from({length: 26}).map((_, i) => {
          const x = span[0] - 1200 + i * 170;
          const h = 120 + ((i * 73) % 160);
          return <rect key={i} x={x} y={H - h} width={150} height={h} fill={mix('#28324D', '#121A2E', mode)} />;
        })}
        {Array.from({length: 40}).map((_, i) => (
          <rect key={`w${i}`} x={span[0] - 1180 + ((i * 263) % 4400)} y={H - 40 - ((i * 59) % 130)} width={10} height={14} fill={mix('#FFD9A0', '#AFC4F0', mode)} opacity={0.55} />
        ))}
      </Layer>
      <Layer depth={0.45} blur={4}>
        {treeXs.map((x, i) => (
          <Tree key={i} x={x + 260} s={0.7 + (i % 3) * 0.08} c={treeFar} d="#141826" />
        ))}
        <rect x={span[0] - 2000} y={H - 60} width={span[1] - span[0] + 4000} height={200} fill="#ffffff" opacity={0.06 + 0.04 * rain} filter="url(#blur24)" />
      </Layer>
      {/* ground */}
      <rect x={span[0] - 3000} y={H} width={span[1] - span[0] + 6000} height={1600} fill="url(#pk-ground)" />
      <rect x={span[0] - 3000} y={H} width={span[1] - span[0] + 6000} height={14} fill={mix('#3B4560', '#1C2436', mode)} />
      {/* path tiles */}
      {Array.from({length: 18}).map((_, i) => (
        <path key={i} d={`M ${span[0] - 2000} ${H + 60 + i * i * 9} L ${span[1] + 2000} ${H + 60 + i * i * 9}`} stroke="#000" strokeWidth={3} opacity={0.18} />
      ))}
      <Layer depth={0.8}>
        {treeXs.map((x, i) => (i % 2 === 0 ? <Tree key={i} x={x} s={1.05} c={tree} d="#151A24" /> : null))}
        {lampXs.map((x, i) => (
          <Lamp key={i} x={x} s={0.95} mode={mode} t={t} i={i} on={lampsOn} />
        ))}
      </Layer>
      {/* puddles with lamp reflections and ripples */}
      {lampXs.map((x, i) => (
        <g key={i}>
          <ellipse cx={x - 40} cy={1820 + (i % 2) * 120} rx={230} ry={36} fill={mix('#3A4766', '#1A2440', mode)} opacity={0.9} />
          <rect x={x - 70} y={1790 + (i % 2) * 120} width={60} height={70} fill="url(#pk-refl)" opacity={0.55 * lampsOn} filter="url(#blur8)" />
          {rain > 0 &&
            [0, 1, 2].map((k) => {
              const ph = (t * 1.3 + k * 0.33 + i * 0.21) % 1;
              return <ellipse key={k} cx={x - 120 + k * 90} cy={1822 + (i % 2) * 120} rx={8 + ph * 46} ry={2 + ph * 8} fill="none" stroke="#DCE6FF" strokeWidth={2} opacity={rain * 0.6 * (1 - ph)} />;
            })}
        </g>
      ))}
      <ellipse cx={540} cy={1880} rx={420} ry={40} fill={mix('#36415E', '#18213A', mode)} opacity={0.8} />
      {showGazebo && <GazeboBack mode={mode} />}
    </g>
  );
};

const wood = (mode: number) => mix('#6B4A38', '#3A2E2E', mode);
const woodD = (mode: number) => mix('#4A3226', '#261E22', mode);

const GazeboBack: React.FC<{mode: number}> = ({mode}) => (
  <g>
    {/* back posts */}
    {[150, 930].map((x) => (
      <rect key={x} x={x - 22} y={600} width={44} height={1130} fill={woodD(mode)} stroke={INK} strokeWidth={7} />
    ))}
    {/* bench back rest */}
    <rect x={BENCH.x0 + 20} y={1360} width={BENCH.x1 - BENCH.x0 - 40} height={44} rx={8} fill={wood(mode)} stroke={INK} strokeWidth={7} />
    <rect x={BENCH.x0 + 20} y={1430} width={BENCH.x1 - BENCH.x0 - 40} height={44} rx={8} fill={wood(mode)} stroke={INK} strokeWidth={7} />
    {[BENCH.x0 + 60, BENCH.x1 - 60].map((x) => (
      <rect key={x} x={x - 12} y={1340} width={24} height={240} fill={woodD(mode)} stroke={INK} strokeWidth={6} />
    ))}
  </g>
);

/** Bench seat, front legs, gazebo roof and drips: drawn in front of seated characters. */
export const ParkFront: React.FC<{t: number; mode?: number; rain?: number; bench?: boolean; roof?: boolean}> = ({t, mode = 0, rain = 1, bench = true, roof = true}) => (
  <g>
    {bench && (
      <g>
        <rect x={BENCH.x0} y={BENCH.seatY} width={BENCH.x1 - BENCH.x0} height={34} rx={9} fill={wood(mode)} stroke={INK} strokeWidth={7} />
        <rect x={BENCH.x0 + 10} y={BENCH.seatY + 6} width={BENCH.x1 - BENCH.x0 - 20} height={7} rx={3} fill="#ffffff" opacity={0.12} />
        {[BENCH.x0 + 40, BENCH.x1 - 40].map((x) => (
          <rect key={x} x={x - 13} y={BENCH.seatY + 30} width={26} height={BENCH.feetY - BENCH.seatY - 30} fill={woodD(mode)} stroke={INK} strokeWidth={6} />
        ))}
      </g>
    )}
    {roof && (
      <g>
        <path d="M 40 640 L 540 420 L 1040 640 Z" fill={mix('#3C2A22', '#1E1719', mode)} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${140 + i * 200} 640 L 540 440`} stroke="#000" strokeWidth={4} opacity={0.25} />)}
        <rect x={20} y={628} width={1040} height={36} rx={6} fill={mix('#5A3E30', '#2A2023', mode)} stroke={INK} strokeWidth={8} />
        {rain > 0 &&
          Array.from({length: 14}).map((_, i) => {
            const k = (t * (1.6 + (i % 3) * 0.3) + i * 0.137) % 1;
            const x = 40 + i * 75;
            return <path key={i} d={`M ${x} ${670 + k * 1100} l 0 ${34}`} stroke="#CFE0FF" strokeWidth={4} strokeLinecap="round" opacity={rain * 0.55} />;
          })}
        {rain === 0 && mode > 0.5 && (() => {
          const k = (t * 0.45) % 1;
          return <ellipse cx={812} cy={670 + k * k * 1150} rx={5} ry={8} fill="#CFE0FF" opacity={0.7 * (1 - k)} />;
        })()}
      </g>
    )}
  </g>
);
