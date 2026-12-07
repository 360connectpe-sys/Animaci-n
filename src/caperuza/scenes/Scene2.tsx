import React from 'react';
import {AbsoluteFill, spring} from 'remotion';
import {prog} from '../../por-esos-ojos/core/anim';
import {C, Plane, camKf} from '../../colapso/scenes/Stage';
import {Silhouette} from '../components/Silhouettes';
import {StickmanBoy} from '../components/StickmanBoy';
import {BED, Bedroom, NeonStreet} from '../env/Places';
import {FPS, SCENES, wordAt} from '../data/timeline';
import {BOY_X, SEAT} from './Scene1';

const Missed: React.FC<{t: number; at: number; i: number}> = ({t, at, i}) => {
  const k = spring({frame: (t - at) * FPS, fps: FPS, config: {damping: 14, stiffness: 160}});
  if (t < at) return null;
  return (
    <div style={{position: 'absolute', top: 420 + i * 112, left: 150, right: 150, height: 92, borderRadius: 22, background: 'rgba(18,24,44,0.82)', border: '1.5px solid rgba(157,182,255,0.35)', display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', opacity: k * (1 - i * 0.12), transform: `translateY(${(1 - k) * -30}px) scale(${0.9 + 0.1 * k})`, boxShadow: '0 10px 30px rgba(0,0,0,0.45)'}}>
      <div style={{width: 52, height: 52, borderRadius: 26, background: '#E5484D', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 30, fontWeight: 900, fontFamily: 'Inter'}}>✆</div>
      <div style={{fontFamily: 'Inter, sans-serif', color: '#fff'}}>
        <div style={{fontWeight: 800, fontSize: 30}}>Llamada perdida</div>
        <div style={{fontWeight: 500, fontSize: 24, opacity: 0.7}}>Ella · 4:0{i} a. m.</div>
      </div>
    </div>
  );
};

/** 2 — Unanswered calls (cold close-up, missed-call stack), then a red neon cut to her laughing with someone else. */
export const Scene2: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[1];
  const cut = wordAt(2, 'mientras') - 0.1;
  const llamas = wordAt(2, 'llamas');
  if (t < cut) {
    const cam = camKf(t, [
      [sc.from, C(BOY_X, 1300, 1.85)],
      [cut, C(BOY_X, 1285, 2.1)],
    ]);
    const ringing = t > llamas - 0.6;
    return (
      <AbsoluteFill>
        <Plane cam={cam} blur={6}>
          <Bedroom t={t} />
        </Plane>
        <Plane cam={cam}>
          <StickmanBoy x={BOY_X} y={BED.feetY} t={t} seed={3} pose={{...SEAT, tilt: 4}} holdingPhone={1} ringing={ringing && (t * 2) % 1 < 0.7} expression={t > wordAt(2, 'respuesta') ? 'sad' : 'worried'} gaze={{x: 0, y: 0.9}} rim={0.7} rimColor="#9DB6FF" lightSide={1} />
        </Plane>
        {[0, 1, 2, 3].map((i) => (
          <Missed key={i} t={t} at={llamas - 0.4 + i * 0.55} i={i} />
        ))}
      </AbsoluteFill>
    );
  }
  const lt = t - cut;
  const cam = camKf(lt, [
    [0, C(540, 1180, 1.05)],
    [sc.to - cut, C(560, 1170, 1.16)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={3}>
        <NeonStreet t={t} />
        <Silhouette x={430} y={1660} s={0.72} t={t} hair="long" laugh={1} tilt={8} lean={4} rim="#FF2E4D" />
        <Silhouette x={660} y={1660} s={0.78} t={t} rim="#FF6B35" tilt={-6} lean={-3} armTo={{x: -70, y: -300}} />
      </Plane>
      <AbsoluteFill style={{background: '#FF2E4D', opacity: 0.12 + 0.05 * prog(lt, 0, 3), mixBlendMode: 'soft-light'}} />
    </AbsoluteFill>
  );
};
