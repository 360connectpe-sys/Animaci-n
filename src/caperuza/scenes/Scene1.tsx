import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile} from 'remotion';
import {prog} from '../../por-esos-ojos/core/anim';
import {C, Plane, camKf} from '../../colapso/scenes/Stage';
import {StickmanBoy} from '../components/StickmanBoy';
import {SERIF, loadSerif} from '../components/fonts';
import {BED, Bedroom} from '../env/Places';
import {FPS} from '../data/timeline';

loadSerif();
export const BOY_X = 480;
export const SEAT = {seat: 1, seatH: BED.seatH};

/** Cover title card (dark, red glow, serif «caperuza»). */
const TitleCard: React.FC<{t: number}> = ({t}) => {
  const k = spring({frame: t * FPS, fps: FPS, config: {damping: 18, stiffness: 90}});
  const tk = interpolate(t, [0.5, 1.2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 50% at 50% 42%, #3A0B14 0%, #12060A 55%, #050307 100%)'}}>
      <div style={{position: 'absolute', top: 470, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Img src={staticFile('caperuza/images/portada.jpg')} style={{width: 720, height: 540, objectFit: 'cover', borderRadius: 26, border: '3px solid rgba(255,255,255,0.8)', boxShadow: `0 0 ${80 + 30 * Math.sin(t * 3)}px rgba(214,52,71,0.65), 0 30px 60px rgba(0,0,0,0.7)`, transform: `scale(${0.86 + 0.14 * k + t * 0.01})`, opacity: k}} />
      </div>
      <div style={{position: 'absolute', top: 1110, left: 0, right: 0, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 124, color: '#fff', textShadow: '0 0 30px rgba(214,52,71,0.8), 0 6px 18px rgba(0,0,0,0.9)', opacity: tk, transform: `translateY(${(1 - tk) * 20}px)`}}>
        caperuza
      </div>
      <div style={{position: 'absolute', top: 1270, left: 0, right: 0, textAlign: 'center', fontFamily: 'Inter, sans-serif', fontWeight: 800, letterSpacing: 10, fontSize: 34, color: '#E8C9CD', opacity: tk * 0.9}}>FUERZA REGIDA</div>
    </AbsoluteFill>
  );
};

/** 1 — Hook: cover card, then the dark bedroom; he sits on the edge of the bed lit only by his phone. */
export const Scene1: React.FC<{t: number}> = ({t}) => {
  const x = interpolate(t, [2.5, 3.3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cam = camKf(t, [
    [2.5, C(BOY_X, 1330, 1.05)],
    [5.4, C(BOY_X, 1270, 1.32)],
  ]);
  return (
    <AbsoluteFill>
      {x > 0 && (
        <AbsoluteFill style={{opacity: x}}>
          <Plane cam={cam}>
            <Bedroom t={t} />
            <StickmanBoy x={BOY_X} y={BED.feetY} t={t} seed={3} pose={{...SEAT, tilt: 5}} holdingPhone={1} expression="tired" gaze={{x: 0, y: 0.9}} closeEyes={0.15} rim={0.5} rimColor="#9DB6FF" lightSide={1} />
          </Plane>
        </AbsoluteFill>
      )}
      {x < 1 && (
        <AbsoluteFill style={{opacity: 1 - x, transform: `scale(${1 + prog(t, 2.4, 3.3) * 0.08})`}}>
          <TitleCard t={t} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
