import React from 'react';
import {Img, spring, staticFile} from 'remotion';

/** Fixed top pill «COLAPSO · KEVIN KAARL» with the cover thumbnail (≈12% from the top). */
export const TopBadge: React.FC<{t: number; fps: number; opacity?: number}> = ({t, fps, opacity = 1}) => {
  const k = spring({frame: t * fps - 6, fps, config: {damping: 16, stiffness: 140}});
  return (
    <div style={{position: 'absolute', top: 208, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: k * opacity, transform: `translateY(${(1 - k) * -24}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '12px 26px 12px 12px', background: 'rgba(10, 12, 20, 0.75)', border: '1.5px solid rgba(255,255,255,0.25)', borderRadius: 14, boxShadow: '0 8px 24px rgba(0,0,0,0.35)'}}>
        <Img src={staticFile('colapso/images/portada.jpg')} style={{width: 64, height: 64, borderRadius: 10, objectFit: 'cover', border: '1.5px solid rgba(255,255,255,0.35)'}} />
        <span style={{fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: 38, letterSpacing: 2.5, color: '#fff', textTransform: 'uppercase'}}>Colapso · Kevin Kaarl</span>
      </div>
    </div>
  );
};

/** Floating cover card for the present-day close. */
export const CoverCard: React.FC<{t: number; since: number; fps: number; out?: number}> = ({t, since, fps, out = 1}) => {
  const k = spring({frame: (t - since) * fps, fps, config: {damping: 18, stiffness: 90}});
  if (t < since) return null;
  const f = Math.sin(t * 1.1) * 6;
  return (
    <div style={{position: 'absolute', top: 420 + f, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: k * out}}>
      <Img src={staticFile('colapso/images/portada.jpg')} style={{width: 360, height: 360, borderRadius: 22, border: '3px solid rgba(255,255,255,0.85)', boxShadow: '0 24px 60px rgba(0,0,0,0.55)', transform: `scale(${0.85 + 0.15 * k})`}} />
    </div>
  );
};
