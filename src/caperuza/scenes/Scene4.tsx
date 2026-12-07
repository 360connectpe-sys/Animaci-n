import React from 'react';
import {AbsoluteFill} from 'remotion';
import {prog} from '../../por-esos-ojos/core/anim';
import {C, Plane, camKf} from '../../colapso/scenes/Stage';
import {Silhouette} from '../components/Silhouettes';
import {StickmanBoy} from '../components/StickmanBoy';
import {Void} from '../env/Places';
import {SCENES, wordAt} from '../data/timeline';

/** 4 — Carrying the blame: head down, surrounded by large silhouettes (her family) under a crimson glow, then a memory flash of her leaving. */
export const Scene4: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[3];
  const fam = wordAt(4, 'familia') - 0.4;
  const malo = wordAt(4, 'malo');
  const fue = wordAt(4, 'cuando') - 0.1;
  const cam = camKf(t, [
    [sc.from, C(540, 1240, 0.98)],
    [sc.to, C(540, 1300, 1.14)],
  ]);
  const show = (i: number) => prog(t, fam + i * 0.18, fam + i * 0.18 + 0.7);
  const mem = prog(t, fue, fue + 0.5) * (1 - prog(t, sc.to - 0.5, sc.to));
  const walk = Math.max(0, t - fue);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Void t={t} />
        <ellipse cx={540} cy={1250} rx={620} ry={520} fill="#D63447" opacity={0.22} filter="url(#blur24)" />
        <Silhouette x={360} y={1600} s={0.95} t={t} opacity={show(2)} tilt={6} rim="#D63447" />
        <Silhouette x={720} y={1600} s={0.95} t={t} hair="long" opacity={show(3)} tilt={-6} rim="#D63447" />
        <StickmanBoy x={540} y={1790} s={0.92} t={t} seed={3} pose={{tilt: 8 * prog(t, sc.from, sc.from + 1.5), lean: 2}} expression={t > wordAt(4, 'falló') ? 'tired' : 'sad'} gaze={{x: 0, y: 1}} closeEyes={0.25} rim={0.6} rimColor="#D63447" lightSide={1} />
        <Silhouette x={190} y={1830} s={1.15} t={t} opacity={show(0)} point={prog(t, malo - 0.3, malo + 0.2)} tilt={4} rim="#FF4A5E" />
        <Silhouette x={890} y={1830} s={1.15} t={t} hair="long" opacity={show(1)} tilt={-4} rim="#FF4A5E" />
      </Plane>
      {mem > 0 && (
        <AbsoluteFill style={{opacity: 0.4 * mem, filter: 'blur(3px)', mixBlendMode: 'screen'}}>
          <Plane cam={C(540, 1200, 1.0)}>
            <Silhouette x={380 + walk * 110} y={1500} s={0.75} t={t} hair="long" walk={walk * 6} fill="#3A1F2A" rim="#FFB0BB" />
            <Silhouette x={860} y={1500} s={0.8} t={t} fill="#2A1820" rim="#FF8A6B" armTo={{x: -40, y: -360}} />
          </Plane>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
