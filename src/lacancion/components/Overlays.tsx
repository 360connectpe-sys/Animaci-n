import React from 'react';
import {Img, interpolate, spring, staticFile} from 'remotion';
import {SERIF, loadSerif} from '../../caperuza/components/fonts';
import {CUES, FINAL, FPS} from '../data/timeline';

loadSerif();
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const YELLOW = '#FFD54A';
const SANS = 'Inter, Arial Black, sans-serif';
const stroke = {WebkitTextStroke: '10px #0E0E16', paintOrder: 'stroke fill', textShadow: '0 6px 0 #0E0E16, 0 10px 24px rgba(0,0,0,0.5)'} as const;

/** Intro: the original cover (unaltered, rounded corners only), title and artists. */
export const IntroHeader: React.FC<{t: number; out: number}> = ({t, out}) => {
  const k = spring({frame: (t - 0.25) * FPS, fps: FPS, config: {damping: 16, stiffness: 120}});
  const tk = interpolate(t, [0.7, 1.4], [0, 1], cl);
  const ak = interpolate(t, [1.1, 1.8], [0, 1], cl);
  const o = 1 - out;
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: o, transform: `translateY(${-out * 30}px)`}}>
      <Img src={staticFile('lacancion/images/portada.jpg')} style={{width: 270, height: 270, borderRadius: 22, objectFit: 'cover', border: '2px solid rgba(255,255,255,0.55)', boxShadow: '0 16px 40px rgba(0,0,0,0.6), 0 0 50px rgba(155,184,224,0.3)', opacity: k, transform: `scale(${0.85 + 0.15 * k})`}} />
      <div style={{marginTop: 18, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 84, color: '#fff', textShadow: '0 4px 20px rgba(0,0,0,0.85)', opacity: tk, transform: `translateY(${(1 - tk) * 14}px)`}}>La Canción</div>
      <div style={{marginTop: 4, fontFamily: SANS, fontWeight: 800, fontSize: 28, letterSpacing: 9, color: YELLOW, textShadow: '0 2px 10px rgba(0,0,0,0.9)', opacity: ak}}>BAD BUNNY · J BALVIN</div>
    </div>
  );
};

/** Word-synced uppercase cues (scenes 1–9), clear of faces and of TikTok's bottom/right UI. */
export const Subtitles: React.FC<{t: number}> = ({t}) => {
  const c = CUES.find((x) => t >= x.from && t < x.to);
  if (!c) return null;
  const appear = spring({frame: (t - c.from) * FPS, fps: FPS, config: {damping: 18, stiffness: 210}});
  return (
    <div style={{position: 'absolute', top: 1360, left: 70, right: 150, textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 64, lineHeight: 1.16, opacity: appear, transform: `translateY(${(1 - appear) * 16}px)`}}>
      {c.words.map((w, i) => {
        const pop = w.highlight ? spring({frame: (t - w.at) * FPS, fps: FPS, config: {damping: 9, stiffness: 180}}) : 1;
        return (
          <span key={i} style={{display: 'inline-block', margin: '0 12px', color: w.highlight ? YELLOW : '#FFFFFF', ...stroke, transform: `scale(${w.highlight ? Math.min(1.06, 0.75 + 0.3 * pop) : 1})`}}>
            {w.text}
          </span>
        );
      })}
    </div>
  );
};

/** Scene 10: the reflection and the final question build up line by line and stay until the end. */
export const FinalText: React.FC<{t: number; fade: number}> = ({t, fade}) => {
  const b = FINAL.find((x) => t >= x.from && t < x.to);
  if (!b) return null;
  const out = interpolate(t, [b.to - 0.3, b.to], [1, 0], cl);
  return (
    <div style={{position: 'absolute', top: 300, left: 70, right: 150, textAlign: 'center', opacity: out * fade}}>
      {b.lines.map((l, i) => {
        const k = interpolate(t, [l.at - 0.1, l.at + 0.4], [0, 1], cl);
        return (
          <div key={i} style={{fontFamily: SANS, fontWeight: 900, fontSize: 60, lineHeight: 1.22, color: '#fff', ...stroke, opacity: k, transform: `translateY(${(1 - k) * 16}px)`, filter: `blur(${(1 - k) * 5}px)`}}>
            {l.text.split(' ').map((w, j) => (
              <span key={j} style={{color: l.gold?.includes(w) ? YELLOW : '#fff', margin: '0 8px', display: 'inline-block'}}>{w}</span>
            ))}
          </div>
        );
      })}
    </div>
  );
};

/** Discreet project mark. */
export const Brand: React.FC<{opacity?: number}> = ({opacity = 1}) => (
  <div style={{position: 'absolute', top: 196, left: 60, fontFamily: SANS, fontWeight: 800, fontSize: 22, letterSpacing: 6, color: '#fff', opacity: 0.55 * opacity, textShadow: '0 2px 8px rgba(0,0,0,0.8)'}}>
    2D PROYECTADAS
  </div>
);
