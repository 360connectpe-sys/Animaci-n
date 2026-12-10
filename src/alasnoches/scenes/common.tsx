import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Defs} from '../../por-esos-ojos/core/camera';
import {INK} from '../../colapso/components/Stickman';

export const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
/** Laugh shake (mouth open + shoulders) between a and b. */
export const laugh = (t: number, a: number, b: number, k = 1) => (t > a && t < b ? (0.25 + 0.3 * Math.abs(Math.sin(t * 11))) * k : 0);
/** Lip flap while a character speaks inside [a, b]. */
export const talking = (t: number, a: number, b: number, k = 1) => (t > a && t < b ? (0.12 + 0.18 * Math.abs(Math.sin(t * 9.3) * Math.sin(t * 4.1 + 1))) * k : 0);

/** Full-screen SVG in screen space (overlays and transitions). */
export const Screen: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <AbsoluteFill style={style}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <Defs />
      {children}
    </svg>
  </AbsoluteFill>
);

/** Half-screen window (split screen): renders children (full 1080×1920 planes) clipped to a band. */
export const Band: React.FC<{top: number; height: number; children: React.ReactNode}> = ({top, height, children}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top, height, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, top: -top, width: 1080, height: 1920}}>{children}</div>
  </div>
);

/** Pillow hugged against the right side of the body (body coordinates, standing or seated). */
export const HuggedPillow: React.FC<{x: number; y: number; k?: number}> = ({x, y, k = 1}) => (
  <g opacity={k} transform={`translate(${x} ${y}) rotate(8)`}>
    <rect x={-95} y={-150} width={190} height={300} rx={80} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
    <path d="M -60 -100 Q 0 -70 60 -104 M -60 90 Q 0 120 60 86" stroke="#D9D2F2" strokeWidth={6} fill="none" />
  </g>
);

/** A dissolving body: rising luminous particles inside a box (world coordinates). */
export const Dissolve: React.FC<{x: number; y: number; w: number; h: number; k: number; t: number; color: string}> = ({x, y, w, h, k, t, color}) => {
  if (k <= 0 || k >= 1.4) return null;
  return (
    <g>
      {Array.from({length: 70}).map((_, i) => {
        const px = x - w / 2 + ((i * 97) % 100) / 100 * w;
        const start = (i % 10) / 10; // particles leave at different moments
        const q = Math.max(0, Math.min(1, (k - start * 0.6) / 0.7));
        if (q <= 0) return null;
        const py = y - ((i * 53) % 100) / 100 * h - q * 520;
        return <circle key={i} cx={px + Math.sin(t * 3 + i) * 18 * q} cy={py} r={3 + (i % 4) * 2} fill={i % 3 ? color : '#FFFFFF'} opacity={Math.sin(Math.min(1, q) * Math.PI) * 0.95} />;
      })}
    </g>
  );
};
