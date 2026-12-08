import React from 'react';
import {interpolate} from 'remotion';
import {QUOTES} from '../data/timeline';
import {SERIF, loadSerif} from '../../caperuza/components/fonts';

loadSerif();

/** Scenes 6–7: elegant serif italic lines in the upper-middle area, each line fades/rises in when spoken. */
export const ClimaxQuote: React.FC<{t: number; fadeOut?: number}> = ({t, fadeOut = 1}) => {
  const q = QUOTES.find((x) => t >= x.from && t < x.to);
  if (!q) return null;
  const out = interpolate(t, [q.to - 0.35, q.to], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', top: 350, left: 60, right: 60, textAlign: 'center', opacity: out * fadeOut}}>
      {q.lines.map((l, i) => {
        const k = interpolate(t, [l.at - 0.1, l.at + 0.55], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <div key={i} style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: l.gold ? 700 : 500, fontSize: l.gold ? 96 : 54, lineHeight: 1.22, color: l.gold ? '#FFD23F' : '#FFFFFF', textShadow: '0 4px 24px rgba(0,0,0,0.85), 0 2px 4px rgba(0,0,0,0.9)', opacity: k, transform: `translateY(${(1 - k) * 18}px)`, filter: `blur(${(1 - k) * 6}px)`, marginBottom: l.gold ? 18 : 4}}>
            {l.text}
          </div>
        );
      })}
    </div>
  );
};
