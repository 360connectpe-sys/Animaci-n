import React from 'react';
import {interpolate, spring} from 'remotion';
import {FPS} from '../data/timeline';

/** Context pill at ~13% from the top; re-enters (spring) whenever the text changes. */
export const TopBadge: React.FC<{text: string; since: number; t: number}> = ({text, since, t}) => {
  const f = Math.max(0, (t - since) * FPS);
  const k = spring({frame: f, fps: FPS, config: {damping: 16, stiffness: 120}});
  return (
    <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: interpolate(k, [0, 1], [0, 1]), transform: `translateY(${interpolate(k, [0, 1], [-18, 0])}px)`}}>
      <div style={{background: 'rgba(12, 12, 18, 0.72)', border: '1.5px solid rgba(255,255,255,0.28)', borderRadius: 14, padding: '16px 34px', color: '#FFFFFF', fontFamily: 'Inter, Arial, sans-serif', fontWeight: 800, fontSize: 40, letterSpacing: 2, boxShadow: '0 8px 24px rgba(0,0,0,0.35)'}}>
        {text}
      </div>
    </div>
  );
};
