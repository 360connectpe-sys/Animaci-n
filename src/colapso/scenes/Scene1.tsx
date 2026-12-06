import React from 'react';
import {AbsoluteFill} from 'remotion';
import {prog} from '../../por-esos-ojos/core/anim';
import {BENCH, Park, ParkFront} from '../components/ParkBackground';
import {RainLayer} from '../components/RainLayer';
import {StickmanBoy, StickmanGirl} from '../components/Stickman';
import {clip, talk} from '../data/timeline';
import {C, Plane, camKf} from './Stage';

export const HIM_X = 380;
export const HER_X = 700;
export const SEATED = {seat: 1, seatH: BENCH.seatH};

/** 1 — Shelter in the park: wide shot of the gazebo in the rain, lamp halo behind, slow push-in. */
export const Scene1: React.FC<{t: number}> = ({t}) => {
  const cam = camKf(t, [
    [0, C(540, 1160, 0.92)],
    [8.7, C(540, 1300, 1.32)],
  ]);
  const h1 = clip('H1');
  const sheTurns = t > h1.from + 0.6;
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Park t={t} mode={0} rain={1} />
      </Plane>
      <RainLayer t={t} intensity={0.9} layers={['far', 'mid']} splashY={[1640, 1900]} />
      <Plane cam={cam}>
        <StickmanBoy x={HIM_X} y={BENCH.feetY} t={t} seed={1} pose={{...SEATED, handL: {x: -46, y: -150}, handR: {x: 50, y: -150}, tilt: 4}} expression={t > h1.to - 1.2 ? 'grin' : 'smile'} gaze={{x: 1, y: 0}} talk={talk('el', t)} rim={0.6} lightSide={1} />
        <StickmanGirl x={HER_X} y={BENCH.feetY} t={t} seed={2} pose={{...SEATED, handL: {x: -50, y: -150}, handR: {x: 46, y: -150}, tilt: sheTurns ? -3 : 3 * prog(t, 0.5, 1.5)}} expression={sheTurns ? (t > h1.to - 1.0 ? 'smile' : 'pout') : 'pout'} gaze={sheTurns ? {x: -1, y: 0} : {x: 0.2, y: -0.7}} talk={talk('ella', t)} rim={0.6} lightSide={1} />
        <ParkFront t={t} mode={0} rain={1} />
      </Plane>
      <RainLayer t={t} intensity={0.9} layers={['near']} />
    </AbsoluteFill>
  );
};
