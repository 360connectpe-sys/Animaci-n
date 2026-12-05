import React from 'react';
import {rng} from '../core/camera';

/**
 * Drawing kit for V2 environments: perspective rooms, materials and lights that actually land on
 * surfaces (floor pools, wall washes, cast shadows) instead of generic glows.
 */

/** Wood floor in one-point perspective toward a vanishing point (vx, vy). */
export const WoodFloor: React.FC<{y0: number; y1: number; vx: number; vy: number; color: string; line: string; planks?: number}> = ({y0, y1, vx, vy, color, line, planks = 18}) => {
  const xs = Array.from({length: planks + 1}, (_, i) => -600 + (i * 2300) / planks);
  return (
    <g>
      <rect x={-800} y={y0} width={2700} height={y1 - y0} fill={color} />
      {xs.map((x, i) => {
        const t = (y0 - vy) / (y1 - vy);
        const xTop = vx + (x - vx) * t;
        return <line key={i} x1={xTop} y1={y0} x2={x} y2={y1} stroke={line} strokeWidth={2.5} opacity={0.55} />;
      })}
      {Array.from({length: 9}, (_, i) => {
        const yy = y0 + Math.pow((i + 1) / 10, 1.8) * (y1 - y0);
        return <line key={`h${i}`} x1={-800} y1={yy} x2={1900} y2={yy} stroke={line} strokeWidth={1.5} opacity={0.3} />;
      })}
    </g>
  );
};

/** Plaster wall texture with stains and optional peeling patches. */
export const Plaster: React.FC<{x: number; y: number; w: number; h: number; base: string; seed: number; peel?: number}> = ({x, y, w, h, base, seed, peel = 0}) => {
  const r = rng(seed);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={base} />
      <rect x={x} y={y} width={w} height={h} filter="url(#plasterTex)" opacity={0.55} />
      {Array.from({length: Math.round(peel * 9)}, (_, i) => {
        const px = x + r() * w;
        const py = y + r() * h * 0.8;
        const s = 40 + r() * 90;
        return (
          <path
            key={i}
            d={`M ${px} ${py} q ${s * 0.4} ${-s * 0.2} ${s * 0.8} ${s * 0.1} q ${s * 0.1} ${s * 0.5} ${-s * 0.3} ${s * 0.7} q ${-s * 0.6} ${-s * 0.1} ${-s * 0.5} ${-s * 0.8} z`}
            fill="#6b6257"
            stroke="#2b2620"
            strokeWidth={2}
            opacity={0.85}
          />
        );
      })}
    </g>
  );
};

/** City skyline with real silhouettes: setbacks, rooftops, antennas with blinking lights, haze per depth. */
export const City: React.FC<{t: number; y: number; seed: number; scale?: number; color: string; haze?: string; hazeAmt?: number; lit?: number; warm?: number}> = ({
  t,
  y,
  seed,
  scale = 1,
  color,
  haze = '#2a3a60',
  hazeAmt = 0,
  lit = 0.5,
  warm = 0.6,
}) => {
  const r = rng(seed);
  const items: React.ReactNode[] = [];
  let x = -700;
  let i = 0;
  while (x < 1800) {
    const w = (70 + r() * 110) * scale;
    const h = (200 + r() * 600) * scale * (r() < 0.12 ? 1.6 : 1);
    const set = r() < 0.5;
    const sw = w * (0.55 + r() * 0.2);
    const sh = h * (0.15 + r() * 0.2);
    const top = y - h;
    const shape = set
      ? `M ${x} ${y + 400} L ${x} ${top + sh} L ${x + (w - sw) / 2} ${top + sh} L ${x + (w - sw) / 2} ${top} L ${x + (w + sw) / 2} ${top} L ${x + (w + sw) / 2} ${top + sh} L ${x + w} ${top + sh} L ${x + w} ${y + 400} Z`
      : `M ${x} ${y + 400} L ${x} ${top} L ${x + w} ${top} L ${x + w} ${y + 400} Z`;
    items.push(<path key={`b${i}`} d={shape} fill={color} />);
    // side face for volume
    items.push(<rect key={`s${i}`} x={x + w - w * 0.12} y={set ? top + sh : top} width={w * 0.12} height={h + 400} fill="#000" opacity={0.18} />);
    if (r() < 0.35) {
      const ax = x + w / 2;
      const ah = 40 + r() * 80;
      items.push(<line key={`a${i}`} x1={ax} y1={top} x2={ax} y2={top - ah * scale} stroke={color} strokeWidth={4 * scale} />);
      items.push(<circle key={`al${i}`} cx={ax} cy={top - ah * scale} r={4 * scale} fill="#ff5a4a" opacity={0.4 + 0.6 * Math.max(0, Math.sin(t * 3 + i))} />);
    }
    const cols = Math.max(2, Math.floor(w / (16 * scale)));
    const rows = Math.floor(h / (22 * scale));
    for (let rr = 1; rr < rows; rr++) {
      for (let c = 0; c < cols; c++) {
        const v = r();
        if (v < lit * 0.4) {
          const wx = x + (c + 0.5) * (w / cols) - 3 * scale;
          const wy = top + (set && rr * 22 * scale < sh ? sh : 0) + rr * 22 * scale;
          if (wy > y) continue;
          const fl = 0.8 + 0.2 * Math.sin(t * (0.4 + v * 2) + v * 50);
          items.push(<rect key={`w${i}-${rr}-${c}`} x={wx} y={wy} width={6 * scale} height={9 * scale} fill={v < lit * 0.4 * warm ? '#f3c983' : '#cfe0ff'} opacity={0.75 * fl} />);
        }
      }
    }
    x += w + r() * 8 * scale;
    i++;
  }
  return (
    <g>
      {items}
      {hazeAmt > 0 && <rect x={-800} y={y - 900 * scale} width={2700} height={1400} fill={haze} opacity={hazeAmt} />}
    </g>
  );
};

/** Rain streaks (deterministic, looping). */
export const RainStreaks: React.FC<{t: number; x: number; y: number; w: number; h: number; n?: number; seed?: number; opacity?: number}> = ({t, x, y, w, h, n = 70, seed = 2, opacity = 0.35}) => {
  const r = rng(seed);
  return (
    <g stroke="#cfe2ff" strokeWidth={2} opacity={opacity} strokeLinecap="round">
      {Array.from({length: n}, (_, i) => {
        const px = x + r() * w;
        const sp = 900 + r() * 500;
        const py = y + ((r() * h + t * sp) % h);
        return <line key={i} x1={px} y1={py} x2={px - 6} y2={py + 34} />;
      })}
    </g>
  );
};

/** A light source: bright core + soft falloff; also lights the area under it (pool). */
export const LampLight: React.FC<{x: number; y: number; r: number; color: string; strength?: number; poolY?: number; poolW?: number}> = ({x, y, r, color, strength = 1, poolY, poolW = 400}) => (
  <g style={{mixBlendMode: 'screen'}}>
    <circle cx={x} cy={y} r={r} fill={`url(#warmFall)`} opacity={0.8 * strength} />
    {poolY !== undefined && <ellipse cx={x} cy={poolY} rx={poolW} ry={poolW * 0.16} fill={color} opacity={0.22 * strength} filter="url(#blur24)" />}
  </g>
);

/** Shared gradients and textures for V2 environments. */
export const KitDefs: React.FC = () => (
  <defs>
    <filter id="plasterTex" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.018 0.05" numOctaves={4} seed={5} />
      <feColorMatrix type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.18  0 0 0 0 0.16  0 0 0 0.7 0" />
    </filter>
    <filter id="fabric" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves={2} seed={9} />
      <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.18 0" />
    </filter>
    <radialGradient id="warmFall" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#ffe1a6" stopOpacity={0.9} />
      <stop offset="0.25" stopColor="#f3b766" stopOpacity={0.35} />
      <stop offset="1" stopColor="#f3b766" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="coolFall" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#bcd4ff" stopOpacity={0.6} />
      <stop offset="1" stopColor="#5b7fd0" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="nightSkyV2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#050913" />
      <stop offset="0.55" stopColor="#0d1a36" />
      <stop offset="1" stopColor="#2c3f72" />
    </linearGradient>
    <linearGradient id="waterV2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#1a2a52" />
      <stop offset="1" stopColor="#070c1a" />
    </linearGradient>
    <linearGradient id="shadeDown" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#000" stopOpacity={0} />
      <stop offset="1" stopColor="#000" stopOpacity={0.55} />
    </linearGradient>
    <linearGradient id="ledStrip" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffe0a3" stopOpacity={0.9} />
      <stop offset="1" stopColor="#ffe0a3" stopOpacity={0} />
    </linearGradient>
  </defs>
);
