import React from 'react';

/** Backlit silhouettes (same stickman proportions, filled dark) with a coloured rim light. */
export const Silhouette: React.FC<{x: number; y: number; s?: number; t: number; hair?: 'long' | 'short'; rim?: string; fill?: string; tilt?: number; lean?: number; point?: number; laugh?: number; armTo?: {x: number; y: number}; opacity?: number; walk?: number}> = ({x, y, s = 1, t, hair = 'short', rim = '#D63447', fill = '#07070C', tilt = 0, lean = 0, point = 0, laugh = 0, armTo, opacity = 1, walk}) => {
  const breath = Math.sin(t * 1.5 + x) * 2;
  const bounce = laugh ? Math.abs(Math.sin(t * 9)) * 6 * laugh : 0;
  const hy = -230;
  const sy = -444 - breath - bounce;
  const ph = walk ?? 0;
  const lift = walk !== undefined ? [Math.max(0, Math.sin(ph)), Math.max(0, -Math.sin(ph))] : [0, 0];
  const st = {stroke: fill, strokeWidth: 13, strokeLinecap: 'round' as const, fill: 'none'};
  const rimSt = {stroke: rim, strokeWidth: 6, fill: 'none', opacity: 0.85};
  const handR = point ? {x: 96 + 110 * point, y: sy + 60 - 40 * point} : armTo ?? {x: 92, y: sy + 170};
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
      {[-1, 1].map((sd, i) => (
        <path key={sd} d={`M ${sd * 34} ${hy} L ${sd * 40} ${-42 * lift[i]}`} {...st} />
      ))}
      <g transform={`rotate(${lean} 0 ${hy})`}>
        <path d={`M -74 ${sy + 18} L -96 ${sy + 170}`} {...st} strokeWidth={12} />
        <path d={`M 74 ${sy + 18} L ${handR.x} ${handR.y}`} {...st} strokeWidth={12} />
        <rect x={-90} y={sy - 6} width={180} height={hy - sy + 30} rx={74} fill={fill} />
        <rect x={-90} y={sy - 6} width={180} height={hy - sy + 30} rx={74} {...rimSt} />
        <g transform={`translate(0 ${sy - 119}) rotate(${tilt + laugh * 6 * Math.sin(t * 9)} 0 125)`}>
          {hair === 'long' && <path d="M -128 -10 C -150 70 -146 150 -118 196 Q 0 214 118 196 C 146 150 150 70 128 -10 Z" fill={fill} />}
          <circle r={125} fill={fill} />
          <circle r={125} {...rimSt} />
          {hair === 'long' && <path d="M -128 -10 C -150 70 -146 150 -118 196 M 128 -10 C 150 70 146 150 118 196" {...rimSt} />}
        </g>
      </g>
    </g>
  );
};
