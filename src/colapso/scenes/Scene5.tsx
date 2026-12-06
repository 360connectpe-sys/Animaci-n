import React from 'react';
import {AbsoluteFill} from 'remotion';
import {prog} from '../../por-esos-ojos/core/anim';
import {BENCH, Park, ParkFront} from '../components/ParkBackground';
import {Expression, StickmanBoy} from '../components/Stickman';
import {T, clip, talk, wordTime} from '../data/timeline';
import {HIM_X, SEATED} from './Scene1';
import {C, Plane, camKf} from './Stage';

/** 5 — The present: same bench, the rain is over, he sits alone beside the empty seat; slow zoom-out. */
export const Scene5: React.FC<{t: number}> = ({t}) => {
  const h5 = clip('H5');
  const lt = t - T.cut;
  const cam = camKf(t, [
    [T.cut, C(500, 1300, 1.6)],
    [T.end, C(540, 1160, 0.98)],
  ]);
  const tNunca = wordTime('H5', 'nunca');
  const tYo = wordTime('H5', 'yo');
  const tVivir = wordTime('H5', 'vivir');
  // he looks at the empty place where she sat, then down
  let gaze = {x: 0.3, y: 0.2};
  if (t > h5.from + 0.6 && t < tNunca) gaze = {x: 1, y: 0.35};
  if (t > tNunca && t < tYo) gaze = {x: 1, y: 0.5};
  if (t > tYo) gaze = {x: 0.2, y: 0.8};
  const expr: Expression = t > tVivir - 0.3 ? 'tired' : 'sad';
  const close = Math.max(prog(t, tVivir, h5.to) * 0.55, t > h5.to + 0.8 ? prog(t, h5.to + 0.8, T.end - 0.8) * 0.4 + 0.4 : 0);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Park t={t} mode={1} rain={0} lampsOn={0.8} />
        <StickmanBoy x={HIM_X} y={BENCH.feetY} t={t} seed={1} hasPolo={false} pose={{...SEATED, handL: {x: -50, y: -150}, handR: {x: 46, y: -150}, tilt: 6 + 4 * prog(t, tYo, tYo + 1), lean: 2}} expression={expr} gaze={gaze} closeEyes={close} talk={talk('el', t)} vapor={talk('el', t) > 0 ? 0.6 : 0} rim={0.5} rimColor="#9FB6E8" lightSide={1} />
        {/* her empty place: a small dry spot fades on the wet seat */}
        <ellipse cx={700} cy={BENCH.seatY + 4} rx={70} ry={8} fill="#000" opacity={0.15 * (1 - prog(lt, 0, 8))} />
        <ParkFront t={t} mode={1} rain={0} />
      </Plane>
    </AbsoluteFill>
  );
};
