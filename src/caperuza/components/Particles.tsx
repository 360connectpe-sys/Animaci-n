import React from 'react';
import {AbsoluteFill} from 'remotion';

/** Slow floating light particles / bokeh (screen space). */
export const Particles: React.FC<{t: number; n?: number; color?: string; size?: number; opacity?: number}> = ({t, n = 26, color = '#FFC9A0', size = 1, opacity = 1}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <svg width={1080} height={1920}>
      <defs>
        <filter id="pt-b"><feGaussianBlur stdDeviation={2.5} /></filter>
      </defs>
      <g filter="url(#pt-b)">
        {Array.from({length: n}).map((_, i) => {
          const k = (t * (0.018 + (i % 5) * 0.005) + i * 0.137) % 1;
          const x = ((i * 211) % 1080) + Math.sin(t * 0.5 + i) * 34;
          const y = 1850 - k * 1800;
          return <circle key={i} cx={x} cy={y} r={(3 + (i % 4) * 2.2) * size} fill={color} opacity={Math.sin(k * Math.PI) * 0.65 * opacity} />;
        })}
      </g>
    </svg>
  </AbsoluteFill>
);
