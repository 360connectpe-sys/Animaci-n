import React from 'react';
import {AbsoluteFill} from 'remotion';
import {lerp, prog} from '../../por-esos-ojos/core/anim';
import {C, Cam, Plane, camKf} from '../../colapso/scenes/Stage';
import {FACE, FaceParams, faceAt} from '../../colapso/components/ParamFace';
import {PARK, SunsetPark} from '../../alasnoches/env/Rooms';
import {HerPast, HimPast} from '../components/Cast';

/** Hard cuts between shots, each with its own slow drift (zoom creeps in by `drift` per second). */
export const cut = (t: number, shots: [number, Cam][], drift = 0.025): Cam => {
  let i = 0;
  for (let k = 0; k < shots.length; k++) if (t >= shots[k][0]) i = k;
  const [s, c] = shots[i];
  return {...c, zoom: c.zoom * (1 + drift * Math.max(0, t - s))};
};
export const shotIndex = (t: number, starts: number[]) => starts.reduce((a, s, k) => (t >= s ? k : a), 0);

/** Eye position (world) of a standing character at (x, feetY), side -1 left eye, 1 right eye. */
export const eyeAt = (x: number, feetY: number, side = 1, seatH?: number) => ({x: x + side * 42, y: (seatH ? feetY - (seatH + 333) : feetY - 563) - 4});

/** The golden hug (scene 4e), reused identically in the music fragment. */
export const HUG_CAM = C(560, 1300, 1.6);
export const GoldenHug: React.FC<{t: number; hug?: number; cam?: Cam}> = ({t, hug = 1, cam = HUG_CAM}) => {
  const f: FaceParams = faceAt(t, [[0, 'tender', {smile: 0.35}]]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <SunsetPark t={t} />
        <HimPast x={lerp(390, 465, hug)} y={PARK.feetY + 130} t={t} seed={3} face={f} closeEyes={hug > 0.7 ? 1 : 0} gaze={{x: 0.7, y: 0}} pose={{tilt: 8 * hug, headX: 12 * hug, handR: {x: lerp(96, 240, hug), y: lerp(-274, -460, hug)}}} rim={2} rimColor="#FF9A5A" lightSide={1} />
        <HerPast x={lerp(725, 645, hug)} y={PARK.feetY + 130} t={t} seed={7} face={f} closeEyes={hug > 0.7 ? 1 : 0} gaze={{x: -0.7, y: 0}} pose={{tilt: -9 * hug, headX: -12 * hug, handL: {x: lerp(-96, -240, hug), y: lerp(-274, -440, hug)}}} rim={2} rimColor="#FFD166" lightSide={-1} />
      </Plane>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(255,220,150,0) 50%, rgba(255,200,130,0.4) 100%)'}} />
    </AbsoluteFill>
  );
};

/** A polaroid on screen that holds a full 1080×1920 scene, scaled down. k 0 = full screen, 1 = small photo. */
export const Photo: React.FC<{k: number; x: number; y: number; w: number; rot?: number; sepia?: number; crease?: number; children: React.ReactNode}> = ({k, x, y, w, rot = 0, sepia = 0, crease = 0, children}) => {
  const e = k * k * (3 - 2 * k);
  const pw = lerp(1080, w, e);
  const ph = lerp(1920, w * 1.22, e);
  const inner = pw - lerp(0, 32, e);
  const s = inner / 1080;
  return (
    <div style={{position: 'absolute', left: lerp(0, x - w / 2, e), top: lerp(0, y - (w * 1.22) / 2, e), width: pw, height: ph, padding: lerp(0, 16, e), paddingBottom: lerp(0, 60, e), boxSizing: 'border-box', background: '#FFF8EC', borderRadius: lerp(0, 8, e), transform: `rotate(${rot * e}deg)`, boxShadow: e > 0.02 ? '0 22px 44px rgba(0,0,0,0.5)' : undefined, overflow: 'hidden', filter: sepia > 0 ? `sepia(${sepia})` : undefined}}>
      <div style={{position: 'relative', width: '100%', height: '100%', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: (inner / 1080) * 1920 > ph ? -((s * 1920 - (ph - lerp(0, 76, e))) / 2) : 0, width: 1080, height: 1920, transform: `scale(${s})`, transformOrigin: '0 0'}}>{children}</div>
        {crease > 0 && <div style={{position: 'absolute', top: 0, bottom: 0, left: '48%', width: 6, background: `linear-gradient(90deg, rgba(0,0,0,${0.2 * crease}), rgba(255,255,255,${0.35 * crease}))`}} />}
      </div>
    </div>
  );
};

/** An iris-shaped window opening from the centre of the screen (memories seen inside the eyes). */
export const Iris: React.FC<{k: number; children: React.ReactNode; color?: string}> = ({k, children, color = '#3A2418'}) => {
  if (k <= 0.001) return null;
  const r = lerp(40, 1300, k * k);
  return (
    <AbsoluteFill style={{clipPath: `circle(${r}px at 540px 900px)`}}>
      {children}
      <AbsoluteFill style={{background: `radial-gradient(circle at 540px 900px, rgba(0,0,0,0) ${r * 0.72}px, ${color}cc ${r * 0.97}px)`, opacity: 1 - prog(k, 0.7, 1)}} />
    </AbsoluteFill>
  );
};

/** A soft thought bubble (screen space) holding a full scene. */
export const Thought: React.FC<{k: number; x: number; y: number; r: number; tint?: string; children: React.ReactNode}> = ({k, x, y, r, tint = 'rgba(255,255,255,0.6)', children}) => {
  if (k <= 0.01) return null;
  const rr = r * (0.6 + 0.4 * k);
  return (
    <>
      {[0.16, 0.1].map((q, i) => <div key={i} style={{position: 'absolute', left: x + (i ? 70 : 40) * (x < 540 ? 1 : -1) - q * r, top: y + rr + 30 + i * 60, width: q * r * 2, height: q * r * 2, borderRadius: '50%', background: tint, opacity: k}} />)}
      <div style={{position: 'absolute', left: x - rr, top: y - rr, width: rr * 2, height: rr * 2, borderRadius: '50%', overflow: 'hidden', opacity: k, boxShadow: `0 0 0 8px ${tint}, 0 0 50px ${tint}`}}>
        <div style={{position: 'absolute', left: rr - 540 * (rr / 600), top: rr - 960 * (rr / 600), width: 1080, height: 1920, transform: `scale(${rr / 600})`, transformOrigin: '0 0'}}>{children}</div>
      </div>
    </>
  );
};

export {C, Plane, camKf, FACE, faceAt, prog, lerp};
