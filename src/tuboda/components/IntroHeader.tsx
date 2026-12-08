import React from 'react';
import {Img, interpolate, spring, staticFile} from 'remotion';
import {SERIF, loadSerif} from '../../caperuza/components/fonts';

loadSerif();
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Intro header: rounded square cover, «Tu Boda» in white serif italic, artists in wide-spaced soft gold. */
export const IntroHeader: React.FC<{t: number; fps: number; out: number}> = ({t, fps, out}) => {
  const k = spring({frame: (t - 0.2) * fps, fps, config: {damping: 16, stiffness: 120}});
  const tk = interpolate(t, [0.6, 1.3], [0, 1], cl);
  const ak = interpolate(t, [1.0, 1.7], [0, 1], cl);
  const o = 1 - out;
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', top: 190, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: o, transform: `translateY(${-out * 30}px)`}}>
      <Img src={staticFile('tuboda/images/portada.jpg')} style={{width: 250, height: 250, borderRadius: 22, objectFit: 'cover', border: '2px solid rgba(255,255,255,0.55)', boxShadow: '0 16px 40px rgba(0,0,0,0.6), 0 0 40px rgba(242,201,125,0.25)', opacity: k, transform: `scale(${0.85 + 0.15 * k})`}} />
      <div style={{marginTop: 18, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 84, color: '#fff', textShadow: '0 4px 20px rgba(0,0,0,0.85)', opacity: tk, transform: `translateY(${(1 - tk) * 14}px)`}}>Tu Boda</div>
      <div style={{marginTop: 4, fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: 28, letterSpacing: 9, color: '#F2C97D', textShadow: '0 2px 10px rgba(0,0,0,0.9)', opacity: ak}}>ÓSCAR MAYDON · FUERZA REGIDA</div>
    </div>
  );
};
