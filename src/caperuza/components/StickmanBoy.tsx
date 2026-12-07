import React from 'react';
import {HEAD_R, Look, Pose, StickProps, Stickman, shoulderTop} from '../../colapso/components/Stickman';

/** Protagonist: beanie with white pompom, dark hoodie #222530 with white cords, warm light skin. */
export const LOOK_CAP: Look = {skin: '#FFE6C7', skinShade: '#F0C9A0', top: '#222530', topShade: '#16181F', trim: '#FFFFFF', hair: '#16171F', beanie: '#141624'};

type Props = Omit<StickProps, 'look' | 'overHead'> & {
  holdingPhone?: number; // 0..1 phone in both hands, screen light on the face
  ringing?: boolean;
  lighter?: number; // flame size 0..1 (0 = out); a hand holds a lighter in front of the chest
  smoke?: number; // seconds since the flame went out
  walking?: number; // phase in radians (frontal step cycle) — undefined = still
};

export const walkPose = (ph: number): Pose => ({
  liftL: Math.max(0, Math.sin(ph)) ** 1.4,
  liftR: Math.max(0, -Math.sin(ph)) ** 1.4,
  bob: 3 * Math.abs(Math.cos(ph)) - 2,
  lean: 1.4 * Math.sin(ph),
});

export const StickmanBoy: React.FC<Props> = ({holdingPhone = 0, ringing = false, lighter, smoke, walking, pose = {}, t, ...p}) => {
  const sy = shoulderTop(pose);
  let ps: Pose = walking !== undefined ? {...walkPose(walking), ...pose} : pose;
  const extra: React.ReactNode[] = [];
  const headY = sy - HEAD_R + 6;
  if (holdingPhone > 0) {
    const jit = ringing ? Math.sin(t * 90) * 3 : 0;
    const py = sy + 118;
    ps = {...ps, handL: {x: -30 + jit, y: py + 30}, handR: {x: 30 + jit, y: py + 30}};
    extra.push(
      <g key="phone">
        <defs>
          <radialGradient id="cap-phoneglow">
            <stop offset="0" stopColor="#A9CCFF" stopOpacity={0.55} />
            <stop offset="1" stopColor="#A9CCFF" stopOpacity={0} />
          </radialGradient>
        </defs>
        <ellipse cx={(pose.headX ?? 0) * 0.8} cy={headY + 40} rx={170} ry={150} fill="url(#cap-phoneglow)" opacity={holdingPhone * (ringing ? 0.8 + 0.2 * Math.sin(t * 12) : 0.75)} style={{mixBlendMode: 'screen'}} />
        <g transform={`translate(${jit} ${py}) rotate(-8)`}>
          <rect x={-34} y={-52} width={68} height={112} rx={14} fill="#0B0D14" stroke="#0E0E16" strokeWidth={7} />
          <rect x={-26} y={-44} width={52} height={96} rx={8} fill="#9EC5FF" opacity={0.95} />
          {ringing && <circle cx={0} cy={-6} r={14} fill="#3DDC84" />}
          {ringing && <rect x={-18} y={22} width={36} height={8} rx={4} fill="#ffffff" opacity={0.8} />}
          {!ringing && [0, 1, 2].map((i) => <rect key={i} x={-20} y={-34 + i * 24} width={40} height={14} rx={4} fill="#ffffff" opacity={0.6} />)}
        </g>
      </g>,
    );
  }
  if (lighter !== undefined) {
    const hx = 26;
    const hy2 = sy + 40;
    ps = {...ps, handR: {x: hx, y: hy2 + 30}};
    const f = Math.max(0, lighter);
    const fl = 1 + 0.12 * Math.sin(t * 31) + 0.08 * Math.sin(t * 17);
    extra.push(
      <g key="lighter" transform={`translate(${hx} ${hy2})`}>
        <defs>
          <radialGradient id="cap-flameglow">
            <stop offset="0" stopColor="#FFB347" stopOpacity={0.65} />
            <stop offset="1" stopColor="#FF6B35" stopOpacity={0} />
          </radialGradient>
        </defs>
        {f > 0 && <circle cx={0} cy={-60} r={260 * f * fl} fill="url(#cap-flameglow)" style={{mixBlendMode: 'screen'}} />}
        <rect x={-16} y={-6} width={32} height={54} rx={6} fill="#C0392B" stroke="#0E0E16" strokeWidth={6} />
        <rect x={-16} y={-18} width={32} height={14} rx={3} fill="#9AA0AA" stroke="#0E0E16" strokeWidth={5} />
        {f > 0 && (
          <g transform={`translate(0 -20) scale(${f * fl} ${f * fl * (1 + 0.1 * Math.sin(t * 23))})`}>
            <path d="M 0 -64 Q 22 -30 16 -8 Q 10 6 0 6 Q -10 6 -16 -8 Q -22 -30 0 -64 Z" fill="#FF8A3D" />
            <path d="M 0 -40 Q 10 -20 8 -8 Q 4 2 0 2 Q -4 2 -8 -8 Q -10 -20 0 -40 Z" fill="#FFE08A" />
          </g>
        )}
        {smoke !== undefined && smoke > 0 &&
          [0, 1, 2].map((i) => {
            const k = Math.min(1, (smoke - i * 0.25) / 2.2);
            if (k <= 0) return null;
            return (
              <path
                key={i}
                d={`M 0 -22 C ${20 + i * 6} ${-60 - k * 60} ${-30 - i * 8} ${-110 - k * 120} ${10 + i * 10} ${-160 - k * 220}`}
                stroke="#B8BCC6"
                strokeWidth={6 - i * 1.4}
                fill="none"
                strokeLinecap="round"
                strokeDasharray={`${300 * k} 600`}
                opacity={0.7 * (1 - k * 0.7)}
              />
            );
          })}
      </g>,
    );
  }
  return <Stickman look={LOOK_CAP} outfit="hoodie" t={t} pose={ps} overHead={extra.length ? <g>{extra}</g> : undefined} {...p} />;
};
