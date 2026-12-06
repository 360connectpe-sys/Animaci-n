import React from 'react';
import {AbsoluteFill} from 'remotion';

/**
 * Screen-space rain in three depths (far: thin/slow/blurred, mid, near: thick/fast/blurred) with
 * diagonal wind and ground splashes. Deterministic from t. `layers` picks which depths to draw so a
 * scene can put far+mid behind the characters and only the near layer in front.
 */
type Depth = 'far' | 'mid' | 'near';
const CFG: Record<Depth, {n: number; len: number; w: number; speed: number; op: number; blur: number}> = {
  far: {n: 140, len: 40, w: 2, speed: 1.1, op: 0.32, blur: 1},
  mid: {n: 70, len: 70, w: 3, speed: 1.6, op: 0.45, blur: 0},
  near: {n: 18, len: 150, w: 6, speed: 2.4, op: 0.35, blur: 3},
};

export const RainLayer: React.FC<{t: number; intensity?: number; wind?: number; layers?: Depth[]; splashY?: [number, number]; tint?: string; slow?: number}> = ({t, intensity = 1, wind = 0.18, layers = ['far', 'mid', 'near'], splashY, tint = '#D8E4FF', slow = 1}) => {
  if (intensity <= 0) return null;
  const tt = t * slow;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <defs>
          {[1, 3].map((b) => (
            <filter key={b} id={`rn-b${b}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation={b} />
            </filter>
          ))}
        </defs>
        {layers.map((d) => {
          const c = CFG[d];
          const n = Math.round(c.n * Math.min(1.6, intensity));
          return (
            <g key={d} filter={c.blur ? `url(#rn-b${c.blur})` : undefined} opacity={c.op * Math.min(1, intensity)}>
              {Array.from({length: n}).map((_, i) => {
                const seed = (i * 7919 + d.length * 131) % 10007;
                const k = (tt * c.speed * (0.85 + (seed % 7) * 0.05) + (seed % 997) / 997) % 1;
                const y = -200 + k * 2320;
                const x = ((seed * 37) % 1400) - 160 + y * wind;
                return <line key={i} x1={x} y1={y} x2={x - c.len * wind} y2={y - c.len} stroke={tint} strokeWidth={c.w} strokeLinecap="round" />;
              })}
            </g>
          );
        })}
        {splashY &&
          Array.from({length: Math.round(26 * Math.min(1.5, intensity))}).map((_, i) => {
            const k = (tt * 2.2 + i * 0.173) % 1;
            const cyc = Math.floor(tt * 2.2 + i * 0.173);
            const x = ((i * 389 + cyc * 211) % 1180) - 50;
            const y = splashY[0] + ((i * 151 + cyc * 97) % Math.max(1, splashY[1] - splashY[0]));
            const s = 0.6 + (y - splashY[0]) / Math.max(1, splashY[1] - splashY[0]);
            return (
              <g key={i} opacity={(1 - k) * 0.7} transform={`translate(${x} ${y}) scale(${s})`}>
                <ellipse rx={6 + k * 24} ry={2 + k * 5} fill="none" stroke={tint} strokeWidth={2} />
                {k < 0.5 && [-1, 1].map((sd) => <circle key={sd} cx={sd * (4 + k * 30)} cy={-k * 26 + k * k * 30} r={2.5} fill={tint} />)}
              </g>
            );
          })}
      </svg>
    </AbsoluteFill>
  );
};
