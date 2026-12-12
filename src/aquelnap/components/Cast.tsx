import React from 'react';
import {HEAD_R, INK, Look, Pose, SKIN, SKIN_SHADE, StickProps, Stickman, shoulderTop} from '../../colapso/components/Stickman';
import {walkPose} from '../../lacancion/components/Cast';

export {walkPose};
/** Same 2D style as the channel: big pale round head, capsule body, stick arms and legs. */
export const LOOK_HIM: Look = {skin: SKIN, skinShade: SKIN_SHADE, top: '#17141F', topShade: '#0E0C14', trim: '#ECE8F4', hair: '#141022', legs: '#2A2940', shoes: '#F7F5FB'};
export const LOOK_HER: Look = {skin: SKIN, skinShade: SKIN_SHADE, top: '#EEDDBF', topShade: '#CDB48D', trim: '#FFF8EE', hair: '#3E2418', long: true, legs: '#4E6FA8', shoes: '#F7F5FB'};
export const CROWD: Look[] = [
  {...LOOK_HIM, top: '#2E3A7A', topShade: '#1F2858', hair: '#4A3020', legs: '#1D1D2B', shoes: '#C9CFD8'},
  {...LOOK_HER, top: '#7A2E5A', topShade: '#5A1F42', hair: '#1A1420', legs: '#26304F', shoes: '#C9CFD8'},
  {...LOOK_HIM, top: '#1F6E78', topShade: '#155058', hair: '#2A2020', legs: '#2A2A3A', shoes: '#C9CFD8'},
  {...LOOK_HER, top: '#5A4A9A', topShade: '#40347A', hair: '#B07A4A', legs: '#1E2440', shoes: '#C9CFD8'},
  {...LOOK_HIM, top: '#8A3A3A', topShade: '#6A2A2A', hair: '#0E0E14', legs: '#202030', shoes: '#C9CFD8'},
];

type Extra = {headphones?: number; phone?: number; earbud?: 'L' | 'R'; walking?: number};
type Props = Omit<StickProps, 'look'> & Extra;

export const make = (look: Look, outfit: StickProps['outfit']) => {
  const C: React.FC<Props> = ({headphones = 0, phone = 0, earbud, walking, pose = {}, t, overHead, ...p}) => {
    const sy = shoulderTop(pose);
    let ps: Pose = walking !== undefined ? {...walkPose(walking), ...pose} : pose;
    const hx = pose.headX ?? 0;
    const hy = sy - HEAD_R + 6;
    const extra: React.ReactNode[] = [];
    if (headphones > 0) {
      const up = Math.min(1, Math.max(0, headphones - 0.5) * 2); // 0 around the neck … 1 on the ears
      const cy = hy + 10 + (1 - up) * 130;
      extra.push(
        <g key="hp">
          <path d={`M ${hx - 132} ${cy} Q ${hx - 140} ${cy - 160 * up - 30} ${hx} ${cy - 170 * up - 34} Q ${hx + 140} ${cy - 160 * up - 30} ${hx + 132} ${cy}`} stroke="#0B0910" strokeWidth={18} fill="none" />
          {[-1, 1].map((s) => (
            <g key={s}>
              <rect x={hx + s * 132 - 24} y={cy - 38} width={48} height={74} rx={22} fill="#1E1A2C" stroke={INK} strokeWidth={6} />
              <rect x={hx + s * 132 - 8} y={cy - 24} width={16} height={46} rx={8} fill="#703CFF" />
              <rect x={hx + s * 132 - 8} y={cy - 24} width={16} height={46} rx={8} fill="#21D4FD" opacity={0.5 + 0.5 * Math.sin(t * 6)} />
            </g>
          ))}
        </g>,
      );
    }
    if (phone > 0) {
      const py = sy + 118;
      ps = {...ps, handL: {x: -30, y: py + 30}, handR: {x: 30, y: py + 30}};
      extra.push(
        <g key="ph">
          <ellipse cx={hx * 0.8} cy={hy + 40} rx={180} ry={160} fill="#9DB8FF" opacity={0.18 * phone} filter="url(#blur24)" style={{mixBlendMode: 'screen'}} />
          <g transform={`translate(0 ${py}) rotate(-6)`}>
            <rect x={-34} y={-52} width={68} height={112} rx={14} fill="#0B0D14" stroke={INK} strokeWidth={7} />
            <rect x={-26} y={-44} width={52} height={96} rx={8} fill="#BFD3FF" />
          </g>
        </g>,
      );
    }
    if (earbud) {
      const s = earbud === 'L' ? -1 : 1;
      const ex = hx + s * HEAD_R * 0.98;
      const ey = hy + 20;
      extra.push(
        <g key="eb">
          <path d={`M ${ex} ${ey + 14} Q ${ex + s * 10} ${ey + 140} ${s * 40} ${sy + 150} Q ${s * 120} ${sy + 210} ${s * 175} ${sy + 160}`} stroke="#F7F5FB" strokeWidth={4} fill="none" strokeLinecap="round" />
          <ellipse cx={ex} cy={ey} rx={13} ry={16} fill="#F7F5FB" stroke={INK} strokeWidth={4} />
        </g>,
      );
    }
    if (overHead) extra.push(<g key="oh">{overHead}</g>);
    return <Stickman look={look} outfit={outfit} t={t} pose={ps} overHead={extra.length ? <g>{extra}</g> : undefined} {...p} />;
  };
  return C;
};
export const Him = make(LOOK_HIM, 'hoodie');
export const Her = make(LOOK_HER, 'sweater');
const PEOPLE = CROWD.map((l, i) => make(l, i % 2 ? 'sweater' : i === 2 ? 'tee' : 'hoodie'));
export const Person: React.FC<Props & {i: number}> = ({i, ...p}) => {
  const P = PEOPLE[i % PEOPLE.length];
  return <P {...p} />;
};

export const HeartPop: React.FC<{x: number; y: number; k: number; s?: number; color?: string}> = ({x, y, k, s = 1, color = '#FF4FA3'}) =>
  k <= 0 || k >= 1 ? null : (
    <g transform={`translate(${x} ${y - k * 70}) scale(${s * (0.6 + 0.4 * Math.min(1, k * 2))})`} opacity={Math.sin(k * Math.PI)}>
      <path d="M 0 22 C -40 -6 -30 -40 0 -22 C 30 -40 40 -6 0 22 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <ellipse cx={-10} cy={-16} rx={6} ry={4} fill="#fff" opacity={0.7} />
    </g>
  );
