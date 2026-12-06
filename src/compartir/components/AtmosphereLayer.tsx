import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';

/** Diagonal light beams, slow floating light particles and subtle grain (screen space). */
export const AtmosphereLayer: React.FC<{t: number; frame: number; beams?: number; beamColor?: string; particles?: number; particleColor?: string; grain?: number}> = ({t, frame, beams = 0, beamColor = '#FFD9A0', particles = 0, particleColor = '#FFE8B8', grain = 0.06}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <defs>
        <linearGradient id="atm-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={beamColor} stopOpacity={0.5} />
          <stop offset="1" stopColor={beamColor} stopOpacity={0} />
        </linearGradient>
        <filter id="atm-soft"><feGaussianBlur stdDeviation={18} /></filter>
      </defs>
      {beams > 0 && (
        <g filter="url(#atm-soft)" opacity={beams}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${-120 + i * 170} -40 L ${80 + i * 170} -40 L ${780 + i * 200} 1700 L ${520 + i * 200} 1700 Z`} fill="url(#atm-beam)" opacity={(0.55 - i * 0.12) * (0.85 + 0.15 * Math.sin(t * 0.8 + i))} />
          ))}
        </g>
      )}
      {Array.from({length: particles}).map((_, i) => {
        const k = ((t * (0.025 + (i % 5) * 0.006) + i * 0.137) % 1);
        const x = ((i * 211) % 1080) + Math.sin(t * 0.6 + i) * 30;
        const y = 1700 - k * 1600;
        return <circle key={i} cx={x} cy={y} r={2 + (i % 3) * 1.6} fill={particleColor} opacity={Math.sin(k * Math.PI) * 0.7} />;
      })}
    </svg>
    <Img src={staticFile('neo2/grain.png')} style={{position: 'absolute', left: -((frame * 37) % 200), top: -((frame * 53) % 200), width: 1280, height: 2120, opacity: grain, mixBlendMode: 'overlay'}} />
  </AbsoluteFill>
);
