import React from 'react';
import {AbsoluteFill} from 'remotion';
import {lerp, prog} from '../../por-esos-ojos/core/anim';
import {C, Plane, camKf} from '../../colapso/scenes/Stage';
import {Rooftop} from '../../compartir/env/Places';
import {StickmanBoy} from '../components/StickmanBoy';
import {Particles} from '../components/Particles';
import {DURATION, SCENES, wordAt} from '../data/timeline';

/**
 * 6 + 7 — Rooftop at night: first from behind facing the city with a distant red/amber glow (slow
 * zoom-in); on «¿Y tú?» he turns to face us, serene and firm, slow zoom-out, hold, fade to black.
 */
export const Scene67: React.FC<{t: number}> = ({t}) => {
  const s6 = SCENES[5];
  const turnAt = wordAt(7, '¿Y') - 0.25;
  const turn = prog(t, turnAt, turnAt + 0.45);
  const squash = Math.abs(Math.cos(turn * Math.PI));
  const back = turn < 0.5;
  const cam =
    t < turnAt
      ? camKf(t, [
          [s6.from, C(540, 1200, 1.0)],
          [turnAt, C(540, 1250, 1.22)],
        ])
      : camKf(t, [
          [turnAt, C(540, 1250, 1.22)],
          [DURATION, C(540, 1180, 0.98)],
        ]);
  const breath = 1 + 0.015 * Math.sin(t * 1.1);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Rooftop t={t} />
        <defs>
          <radialGradient id="rf-red" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#FF6B35" stopOpacity={0.55} />
            <stop offset="0.5" stopColor="#D63447" stopOpacity={0.25} />
            <stop offset="1" stopColor="#D63447" stopOpacity={0} />
          </radialGradient>
        </defs>
        <ellipse cx={720} cy={1260} rx={700} ry={260} fill="url(#rf-red)" opacity={0.85 + 0.15 * Math.sin(t * 0.9)} style={{mixBlendMode: 'screen'}} />
        <g transform={`translate(540 1700) scale(${Math.max(0.08, squash)} ${breath}) translate(-540 -1700)`}>
          <StickmanBoy x={540} y={1700} t={t} seed={3} back={back} pose={{tilt: back ? -3 : 0}} expression="neutral" gaze={{x: 0, y: 0}} closeEyes={t > wordAt(7, 'traicionaron') ? 0.3 : 0.15} rim={0.6} rimColor="#FF8A5B" lightSide={1} />
        </g>
      </Plane>
      <Particles t={t} n={30} color="#FFB98A" opacity={lerp(0.6, 1, prog(t, s6.from, s6.from + 3))} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,5,12,0.55) 0%, rgba(5,5,12,0) 38%)'}} />
    </AbsoluteFill>
  );
};
