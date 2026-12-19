import React from 'react';
import {spring} from 'remotion';
import {CUES, FINAL_FROM, FPS} from '../data/timeline';
import {MONT} from '../../aquelnap/fonts';

const stroke = {WebkitTextStroke: '9px #15112A', paintOrder: 'stroke fill', textShadow: '0 6px 0 #15112A, 0 10px 26px rgba(10,4,40,0.6)'} as const;

/** Word-synced subtitles: white Montserrat, coloured keywords, clear of faces and of TikTok's UI. */
export const Subtitles: React.FC<{t: number; top?: number}> = ({t, top = 1370}) => {
  if (t >= FINAL_FROM) return null;
  const c = CUES.find((x) => t >= x.from && t < x.to);
  if (!c) return null;
  const appear = spring({frame: (t - c.from) * FPS, fps: FPS, config: {damping: 18, stiffness: 210}});
  return (
    <div style={{position: 'absolute', top, left: 70, right: 150, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 62, lineHeight: 1.16, opacity: appear, transform: `translateY(${(1 - appear) * 16}px)`}}>
      {c.words.map((w, i) => {
        const pop = w.color ? spring({frame: (t - w.at) * FPS, fps: FPS, config: {damping: 9, stiffness: 180}}) : 1;
        return (
          <span key={i} style={{display: 'inline-block', margin: w.color ? '0 20px' : '0 11px', color: w.color ?? '#FFFFFF', ...stroke, transform: `scale(${w.color ? Math.min(1.08, 0.75 + 0.33 * pop) : 1})`, textShadow: w.color ? `0 6px 0 #15112A, 0 0 24px ${w.color}` : stroke.textShadow}}>
            {w.text}
          </span>
        );
      })}
    </div>
  );
};

