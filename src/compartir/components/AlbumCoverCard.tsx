import React from 'react';
import {Img, spring, staticFile} from 'remotion';
import {FPS} from '../data/timeline';

/** Cover card: spring entrance, rounded corners, cinematic shadow and a slow float. */
export const AlbumCoverCard: React.FC<{t: number; since: number; size?: number; cx?: number; cy?: number}> = ({t, since, size = 560, cx = 540, cy = 760}) => {
  const k = spring({frame: Math.max(0, (t - since) * FPS), fps: FPS, config: {damping: 14, stiffness: 90}});
  const float = Math.sin(t * 1.1) * 10;
  const rot = Math.sin(t * 0.7) * 1.2;
  return (
    <div style={{position: 'absolute', left: cx - size / 2, top: cy - size / 2 + float + (1 - k) * 220, width: size, height: size, opacity: k, transform: `scale(${0.82 + 0.18 * k}) rotate(${rot}deg)`, borderRadius: 24, overflow: 'hidden', boxShadow: '0 40px 80px rgba(20, 8, 4, 0.55), 0 10px 24px rgba(0,0,0,0.35)', border: '6px solid rgba(255,255,255,0.85)'}}>
      <Img src={staticFile('compartir/images/portada.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </div>
  );
};
