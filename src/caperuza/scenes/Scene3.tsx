import React from 'react';
import {AbsoluteFill} from 'remotion';
import {prog} from '../../por-esos-ojos/core/anim';
import {C, Plane, camKf} from '../../colapso/scenes/Stage';
import {StickmanBoy} from '../components/StickmanBoy';
import {BED, Bedroom} from '../env/Places';
import {SCENES, wordAt} from '../data/timeline';
import {BOY_X, SEAT} from './Scene1';

/** 3 — The flame goes out: close-up with a lighter; on «se apaga» it flickers, dies, smoke curls up, warm→cold. */
export const Scene3: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[2];
  const out = wordAt(3, 'apaga') + 0.1;
  const flick = t > out - 0.6 && t < out ? 0.6 + 0.4 * Math.abs(Math.sin(t * 40)) : 1;
  const flame = t < out ? prog(t, sc.from, sc.from + 0.5) * flick * (t > out - 0.15 ? (out - t) / 0.15 : 1) : 0;
  const warm = t < out ? 1 : 1 - prog(t, out, out + 1.2);
  const cam = camKf(t, [
    [sc.from, C(BOY_X + 10, 1290, 2.0)],
    [sc.to, C(BOY_X + 10, 1270, 2.3)],
  ]);
  const igual = wordAt(3, 'exactamente');
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={8}>
        <Bedroom t={t} warm={warm} />
      </Plane>
      <Plane cam={cam}>
        <StickmanBoy x={BOY_X} y={BED.feetY} t={t} seed={3} pose={{...SEAT, tilt: 2}} lighter={flame} smoke={t > out ? t - out : 0} expression={t > igual ? 'tired' : t > out ? 'sad' : 'thoughtful'} gaze={{x: 0.15, y: 0.7}} rim={warm * 0.9 + 0.3} rimColor={warm > 0.5 ? '#FF9A4D' : '#9DB6FF'} lightSide={1} closeEyes={t > igual ? 0.2 : 0} />
      </Plane>
      <AbsoluteFill style={{background: '#FF7A2F', opacity: 0.16 * warm, mixBlendMode: 'soft-light'}} />
      <AbsoluteFill style={{background: '#2B4C9B', opacity: 0.3 * (1 - warm), mixBlendMode: 'soft-light'}} />
    </AbsoluteFill>
  );
};
