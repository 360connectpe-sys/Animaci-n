import React from 'react';
import {Look, Pose, StickProps, Stickman, shoulderTop} from '../../colapso/components/Stickman';

const INK = '#0E0E16';

/** Bride (memories / altar): same stickman geometry, white dress with a flared skirt and a light veil. */
export const LOOK_BRIDE: Look = {skin: '#FFE6C7', skinShade: '#F0C9A0', top: '#FBF7EE', topShade: '#E6DCC8', trim: '#FFFFFF', hair: '#2A1A17', long: true};
export const Bride: React.FC<Omit<StickProps, 'look' | 'overHead' | 'outfit'> & {glow?: number}> = ({glow = 0, pose = {}, t, ...p}) => {
  const sy = shoulderTop(pose);
  const hy = sy + 214;
  const sway = Math.sin(t * 1.4) * 4;
  const over = (
    <g>
      {glow > 0 && <ellipse cx={0} cy={sy + 60} rx={260} ry={420} fill="#FFF3D6" opacity={0.18 * glow} filter="url(#blur24)" />}
      {/* skirt */}
      <path d={`M -86 ${hy - 20} Q -150 ${hy + 120} ${-170 + sway} -10 Q 0 10 ${170 + sway} -10 Q 150 ${hy + 120} 86 ${hy - 20} Z`} fill="#FBF7EE" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d={`M -60 ${hy + 30} Q ${-90 + sway} ${hy / 2} -110 -14 M 40 ${hy + 40} Q ${70 + sway} ${hy / 2} 90 -12`} stroke="#E6DCC8" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d={`M -86 ${hy - 20} Q 0 ${hy - 2} 86 ${hy - 20}`} stroke="#E6DCC8" strokeWidth={8} fill="none" />
      {/* veil */}
      <g transform={`translate(${pose.headX ?? 0} ${sy - 119})`}>
        <path d={`M -100 -96 Q 0 -150 100 -96 Q 160 40 ${150 + sway} 230 Q 0 260 ${-150 + sway} 230 Q -160 40 -100 -96 Z`} fill="#FFFFFF" opacity={0.28} />
        <path d="M -70 -112 Q 0 -138 70 -112" stroke="#F2C97D" strokeWidth={8} fill="none" strokeLinecap="round" />
        {[-40, 0, 40].map((x) => <circle key={x} cx={x} cy={-124 - (x === 0 ? 6 : 0)} r={6} fill="#FFFFFF" stroke={INK} strokeWidth={2} />)}
      </g>
    </g>
  );
  return <Stickman look={LOOK_BRIDE} outfit="tee" t={t} pose={pose} overHead={over} {...p} />;
};

/** Golden glowing heart (leaves his chest in scene 2). */
export const Heart: React.FC<{x: number; y: number; s?: number; glow?: number; broken?: number; opacity?: number}> = ({x, y, s = 1, glow = 1, broken = 0, opacity = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
    <circle r={90} fill="#F2C97D" opacity={0.35 * glow} filter="url(#blur14)" />
    {[-1, 1].map((side) => (
      <g key={side} transform={`translate(${side * broken * 14} ${broken * 6}) rotate(${side * broken * 10})`}>
        <path d={side < 0 ? 'M 0 -18 C -10 -46 -58 -44 -58 -8 C -58 22 -24 40 0 58 L 6 30 L -6 10 L 6 -6 Z' : 'M 0 -18 C 10 -46 58 -44 58 -8 C 58 22 24 40 0 58 L 6 30 L -6 10 L 6 -6 Z'} fill="#E8A33D" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      </g>
    ))}
    <path d="M -36 -20 Q -30 -32 -16 -30" stroke="#FFF3D6" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

/** Small gold icons orbiting his head (rings, envelope, veil, heart) — «dándole vueltas a la cabeza». */
export const Orbit: React.FC<{cx: number; cy: number; t: number; speed?: number; k?: number}> = ({cx, cy, t, speed = 1, k = 1}) => (
  <g opacity={k}>
    {[0, 1, 2, 3].map((i) => {
      const a = t * speed * 1.8 + (i * Math.PI) / 2;
      const x = cx + Math.cos(a) * 210;
      const y = cy - 40 + Math.sin(a) * 70;
      const front = Math.sin(a) > 0;
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(${front ? 1 : 0.8})`} opacity={front ? 1 : 0.55}>
          <circle r={40} fill="#F2C97D" opacity={0.25} filter="url(#blur8)" />
          {i === 0 && (
            <g>
              <circle cx={-10} r={20} fill="none" stroke="#F2C97D" strokeWidth={7} />
              <circle cx={12} r={20} fill="none" stroke="#FFF3D6" strokeWidth={7} />
            </g>
          )}
          {i === 1 && (
            <g>
              <rect x={-30} y={-20} width={60} height={40} rx={5} fill="#FFF3D6" stroke={INK} strokeWidth={4} />
              <path d="M -30 -20 L 0 4 L 30 -20" fill="none" stroke={INK} strokeWidth={4} />
              <circle cy={4} r={7} fill="#B8333D" />
            </g>
          )}
          {i === 2 && <path d="M 0 -26 C -8 -40 -34 -38 -34 -14 C -34 6 -14 18 0 30 C 14 18 34 6 34 -14 C 34 -38 8 -40 0 -26 Z" fill="#E8A33D" stroke={INK} strokeWidth={4} />}
          {i === 3 && (
            <g>
              <path d="M -6 -30 L 6 -30 L 10 -10 L 22 -10 L 22 30 L -22 30 L -22 -10 L -10 -10 Z" fill="#FFF3D6" stroke={INK} strokeWidth={4} />
              <path d="M 0 -42 L 0 -30 M -6 -38 L 6 -38" stroke="#F2C97D" strokeWidth={4} />
            </g>
          )}
        </g>
      );
    })}
  </g>
);

export type {Pose};
