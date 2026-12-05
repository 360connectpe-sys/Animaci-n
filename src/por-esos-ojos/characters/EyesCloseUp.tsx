import React from 'react';
import {PAL} from '../core/theme';

/**
 * Extreme close-up of her eyes, drawn at full detail in the same style as the character:
 * dark uniform outline, warm-brown iris with gradient, sunset reflection, lashes, soft lids.
 * `open` 0..1, `glow` 0..1 strength of the light in the eyes (used as the transition source).
 */
export const EyesCloseUp: React.FC<{open?: number; glow?: number; lookX?: number}> = ({open = 1, glow = 0.6, lookX = 0}) => {
  const eye = (cx: number, flip: number) => {
    const h = 120 * open;
    const ix = cx + lookX * 18;
    return (
      <g>
        <clipPath id={`eyeclip${flip}`}>
          <path d={`M ${cx - 150} 0 Q ${cx} ${-h * 1.35} ${cx + 150} 0 Q ${cx} ${h * 1.05} ${cx - 150} 0 Z`} />
        </clipPath>
        <path d={`M ${cx - 150} 0 Q ${cx} ${-h * 1.35} ${cx + 150} 0 Q ${cx} ${h * 1.05} ${cx - 150} 0 Z`} fill="#f7efe6" />
        <g clipPath={`url(#eyeclip${flip})`}>
          <circle cx={ix} cy={6} r={96} fill="url(#irisGrad)" />
          <circle cx={ix} cy={6} r={96} fill="none" stroke="#2a1508" strokeWidth={8} />
          {/* iris fibres */}
          {Array.from({length: 24}, (_, i) => {
            const a = (i / 24) * Math.PI * 2;
            return <line key={i} x1={ix + Math.cos(a) * 46} y1={6 + Math.sin(a) * 46} x2={ix + Math.cos(a) * 88} y2={6 + Math.sin(a) * 88} stroke="#7a4a22" strokeWidth={3} opacity={0.45} />;
          })}
          <circle cx={ix} cy={6} r={42} fill="#120905" />
          {/* sunset reflection and highlights */}
          <path d={`M ${ix - 70} -30 Q ${ix} -64 ${ix + 70} -30`} stroke="#ffcf87" strokeWidth={10} fill="none" opacity={0.55 * glow + 0.2} />
          <circle cx={ix + 30 * flip} cy={-28} r={20} fill="#fff" opacity={0.95} />
          <circle cx={ix - 34 * flip} cy={40} r={9} fill="#fff" opacity={0.7} />
          <circle cx={ix} cy={6} r={96 + 40 * glow} fill="url(#eyeGlow)" opacity={glow} style={{mixBlendMode: 'screen'}} />
          {/* soft upper-lid shadow */}
          <path d={`M ${cx - 160} -10 Q ${cx} ${-h * 1.4} ${cx + 160} -10 L ${cx + 160} ${-h * 1.6} L ${cx - 160} ${-h * 1.6} Z`} fill="#3a2418" opacity={0.18} />
        </g>
        <path d={`M ${cx - 156} 4 Q ${cx} ${-h * 1.42} ${cx + 156} 4`} stroke={PAL.outline} strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d={`M ${cx - 140} 10 Q ${cx} ${h * 1.0} ${cx + 140} 10`} stroke={PAL.outline} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
        {/* lashes */}
        {[-0.85, -0.55, -0.2, 0.2, 0.55, 0.85].map((k, i) => {
          const x = cx + k * 140;
          const y = -Math.sqrt(Math.max(0, 1 - k * k)) * h * 0.66;
          return <path key={i} d={`M ${x} ${y} q ${k * 30} -34 ${k * 50 + flip * 10} -46`} stroke={PAL.outline} strokeWidth={8} fill="none" strokeLinecap="round" />;
        })}
        {/* brow */}
        <path d={`M ${cx - 150} ${-h * 1.6 - 60} Q ${cx} ${-h * 1.6 - 120} ${cx + 160} ${-h * 1.6 - 70}`} stroke="#1c1514" strokeWidth={34} fill="none" strokeLinecap="round" />
      </g>
    );
  };
  return (
    <g>
      <defs>
        <radialGradient id="irisGrad" cx="0.5" cy="0.45" r="0.55">
          <stop offset="0" stopColor="#c98a44" />
          <stop offset="0.55" stopColor="#7b4618" />
          <stop offset="1" stopColor="#3a1d0a" />
        </radialGradient>
        <radialGradient id="eyeGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe2a8" stopOpacity={0.9} />
          <stop offset="1" stopColor="#ffe2a8" stopOpacity={0} />
        </radialGradient>
      </defs>
      {eye(-230, -1)}
      {eye(230, 1)}
    </g>
  );
};
