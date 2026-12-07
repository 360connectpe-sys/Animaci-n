import React from 'react';
import {Img, spring, staticFile} from 'remotion';

/** «CAPERUZA · FUERZA REGIDA» pill with the cover thumbnail, scenes 1–5 (≈12% from the top). */
export const TopBadge: React.FC<{t: number; fps: number; opacity?: number}> = ({t, fps, opacity = 1}) => {
  const k = spring({frame: t * fps, fps, config: {damping: 16, stiffness: 140}});
  if (opacity <= 0) return null;
  return (
    <div style={{position: 'absolute', top: 208, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: k * opacity, transform: `translateY(${(1 - k) * -24}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '12px 26px 12px 12px', background: 'rgba(10, 10, 16, 0.78)', border: '1.5px solid rgba(255,255,255,0.22)', borderRadius: 14, boxShadow: '0 8px 24px rgba(0,0,0,0.4)'}}>
        <Img src={staticFile('caperuza/images/portada-cuadrada.jpg')} style={{width: 64, height: 64, borderRadius: 10, objectFit: 'cover', border: '1.5px solid rgba(255,255,255,0.3)'}} />
        <span style={{fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: 38, letterSpacing: 2.5, color: '#fff'}}>CAPERUZA · FUERZA REGIDA</span>
      </div>
    </div>
  );
};
