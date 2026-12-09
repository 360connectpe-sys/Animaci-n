import React from 'react';
import {HEAD_R, INK, Look, Pose, SKIN, SKIN_SHADE, StickProps, Stickman, shoulderTop} from '../../colapso/components/Stickman';

/**
 * 2D PROYECTADAS cast (same rig as Colapso / Tu Boda: big pale round heads, thick ink outline, frontal).
 * Him (≈23): messy black hair, black hoodie, dark trousers, white sneakers.
 * Her (≈22): long brown hair, cream sweatshirt, blue jeans, white sneakers.
 */
export const LOOK_HIM: Look = {skin: SKIN, skinShade: SKIN_SHADE, top: '#1C1E26', topShade: '#121319', trim: '#D9DCE3', hair: '#14151C', legs: '#262B38', shoes: '#F4F5F7'};
export const LOOK_HER: Look = {skin: SKIN, skinShade: SKIN_SHADE, top: '#F1E2C6', topShade: '#D8C3A0', trim: '#C9B48E', hair: '#6A4330', long: true, legs: '#3F5F8E', shoes: '#F4F5F7'};
export const LOOK_FRIENDS: Look[] = [
  {skin: SKIN, skinShade: SKIN_SHADE, top: '#5B6B7F', topShade: '#46556A', trim: '#C9CFD8', hair: '#2A2420', legs: '#2B3040', shoes: '#C9CFD8'},
  {skin: SKIN, skinShade: SKIN_SHADE, top: '#7E5A6E', topShade: '#664558', trim: '#E2CFAF', hair: '#1D1A1A', long: true, legs: '#2B3040', shoes: '#C9CFD8'},
  {skin: SKIN, skinShade: SKIN_SHADE, top: '#3F6E6A', topShade: '#2F5653', trim: '#C9CFD8', hair: '#3A2A20', legs: '#22283A', shoes: '#C9CFD8'},
];

export const walkPose = (ph: number): Pose => ({
  liftL: Math.max(0, Math.sin(ph)) ** 1.4,
  liftR: Math.max(0, -Math.sin(ph)) ** 1.4,
  bob: 3 * Math.abs(Math.cos(ph)) - 2,
  lean: 1.4 * Math.sin(ph),
});

type Extra = {
  phone?: number; // 0..1 phone held in both hands, screen light on the face
  phoneOneHand?: number; // phone in the right hand at chest height
  earbud?: 'L' | 'R'; // white earbud + cable going down towards the partner
  walking?: number; // step phase (radians)
};
type Props = Omit<StickProps, 'look' | 'overHead'> & Extra;

const PhoneGlow: React.FC<{cx: number; cy: number; k: number}> = ({cx, cy, k}) => (
  <g>
    <defs>
      <radialGradient id="lc-phoneglow">
        <stop offset="0" stopColor="#B9D4FF" stopOpacity={0.55} />
        <stop offset="1" stopColor="#B9D4FF" stopOpacity={0} />
      </radialGradient>
    </defs>
    <ellipse cx={cx} cy={cy} rx={180} ry={160} fill="url(#lc-phoneglow)" opacity={k * 0.8} style={{mixBlendMode: 'screen'}} />
  </g>
);

const build = (look: Look, outfit: StickProps['outfit']) => {
  const C: React.FC<Props> = ({phone = 0, phoneOneHand = 0, earbud, walking, pose = {}, t, ...p}) => {
    const sy = shoulderTop(pose);
    let ps: Pose = walking !== undefined ? {...walkPose(walking), ...pose} : pose;
    const extra: React.ReactNode[] = [];
    const headY = sy - HEAD_R + 6;
    if (phone > 0) {
      const py = sy + 118;
      ps = {...ps, handL: {x: -30, y: py + 30}, handR: {x: 30, y: py + 30}};
      extra.push(
        <g key="phone">
          <PhoneGlow cx={(pose.headX ?? 0) * 0.8} cy={headY + 40} k={phone} />
          <g transform={`translate(0 ${py}) rotate(-6)`}>
            <rect x={-34} y={-52} width={68} height={112} rx={14} fill="#0B0D14" stroke={INK} strokeWidth={7} />
            <rect x={-26} y={-44} width={52} height={96} rx={8} fill="#9EC5FF" opacity={0.95} />
            <rect x={-20} y={-36} width={40} height={40} rx={4} fill="#1B2A6B" />
            <circle cx={0} cy={-16} r={10} fill="#7FD3F7" />
            <rect x={-20} y={12} width={40} height={6} rx={3} fill="#ffffff" opacity={0.7} />
            <rect x={-20} y={24} width={28} height={6} rx={3} fill="#ffffff" opacity={0.45} />
          </g>
        </g>,
      );
    } else if (phoneOneHand > 0) {
      const hx = 52;
      const hy = sy + 150;
      ps = {...ps, handR: {x: hx, y: hy + 24}};
      extra.push(
        <g key="phone1">
          <PhoneGlow cx={(pose.headX ?? 0) * 0.8 + 30} cy={headY + 60} k={phoneOneHand * 0.6} />
          <g transform={`translate(${hx} ${hy}) rotate(10)`} opacity={phoneOneHand}>
            <rect x={-24} y={-40} width={48} height={80} rx={10} fill="#0B0D14" stroke={INK} strokeWidth={6} />
            <rect x={-18} y={-34} width={36} height={68} rx={6} fill="#9EC5FF" />
          </g>
        </g>,
      );
    }
    if (earbud) {
      const s = earbud === 'L' ? -1 : 1;
      const ex = (pose.headX ?? 0) + s * HEAD_R * 0.98;
      const ey = headY + 20;
      extra.push(
        <g key="bud">
          <path d={`M ${ex} ${ey + 14} Q ${ex + s * 10} ${ey + 140} ${s * 40} ${sy + 150} Q ${s * 120} ${sy + 210} ${s * 175} ${sy + 160}`} stroke="#F4F5F7" strokeWidth={4} fill="none" strokeLinecap="round" />
          <ellipse cx={ex} cy={ey} rx={13} ry={16} fill="#F4F5F7" stroke={INK} strokeWidth={4} />
        </g>,
      );
    }
    return <Stickman look={look} outfit={outfit} t={t} pose={ps} overHead={extra.length ? <g>{extra}</g> : undefined} {...p} />;
  };
  return C;
};

export const Him = build(LOOK_HIM, 'hoodie');
export const Her = build(LOOK_HER, 'sweater');
export const Friend: React.FC<Props & {i: number}> = ({i, ...p}) => {
  const F = FRIENDS[i % FRIENDS.length];
  return <F {...p} />;
};
const FRIENDS = LOOK_FRIENDS.map((l, i) => build(l, i === 1 ? 'sweater' : i === 2 ? 'tee' : 'hoodie'));

/** A small floating heart (memories). */
export const HeartPop: React.FC<{x: number; y: number; k: number; s?: number}> = ({x, y, k, s = 1}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y - k * 60}) scale(${s * (0.6 + 0.4 * Math.min(1, k * 2))})`} opacity={Math.sin(Math.min(1, k) * Math.PI)}>
      <path d="M 0 22 C -40 -6 -30 -40 0 -22 C 30 -40 40 -6 0 22 Z" fill="#E98A8A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <ellipse cx={-10} cy={-16} rx={6} ry={4} fill="#fff" opacity={0.7} />
    </g>
  );
