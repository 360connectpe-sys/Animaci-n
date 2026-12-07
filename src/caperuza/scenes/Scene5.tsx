import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, Plane, camKf} from '../../colapso/scenes/Stage';
import {Street} from '../../neo2/env/outdoors';
import {StickmanBoy} from '../components/StickmanBoy';
import {SCENES, wordAt} from '../data/timeline';

/** 5 — Hard to let go: walking alone down an empty wet street under dim lamps (parallax), tired gaze ahead. */
export const Scene5: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[4];
  const lt = t - sc.from;
  const cam = camKf(lt, [
    [0, C(540, 1240, 1.12)],
    [sc.to - sc.from, C(540, 1200, 1.28)],
  ]);
  const donde = wordAt(5, 'dónde');
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Street t={t} zc={-0.3 * lt} t0={30} />
        <StickmanBoy x={540} y={1720} t={t} seed={3} walking={lt * 2 * Math.PI * 0.6} expression={t > donde && t < donde + 2.2 ? 'thoughtful' : 'tired'} gaze={t > donde && t < donde + 2.2 ? {x: 0.2, y: -0.5} : {x: 0, y: 0.1}} closeEyes={0.2} rim={0.5} rimColor="#FFB45E" lightSide={1} />
      </Plane>
      <AbsoluteFill style={{background: '#1A2350', opacity: 0.35, mixBlendMode: 'soft-light'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(214,52,71,0) 40%, rgba(214,52,71,0.12) 100%)'}} />
    </AbsoluteFill>
  );
};
