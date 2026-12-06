import React from 'react';
import {spring} from 'remotion';
import {CUES, FPS} from '../data/timeline';

/** 2–5 word uppercase cues at ~72% height, synced to the clip word times; keywords pop in gold. */
export const Subtitles: React.FC<{t: number}> = ({t}) => {
  const c = CUES.find((x) => t >= x.from && t < x.to);
  if (!c) return null;
  const f = (t - c.from) * FPS;
  const appear = spring({frame: f, fps: FPS, config: {damping: 18, stiffness: 210}});
  return (
    <div style={{position: 'absolute', top: 1330, left: 70, right: 150, textAlign: 'center', fontFamily: 'Inter, Arial Black, sans-serif', fontWeight: 900, fontSize: 64, lineHeight: 1.14, opacity: appear, transform: `translateY(${(1 - appear) * 16}px)`}}>
      {c.words.map((w, i) => {
        const pop = w.highlight ? spring({frame: (t - w.at) * FPS, fps: FPS, config: {damping: 9, stiffness: 180}}) : 1;
        const sc = w.highlight ? Math.min(1.06, 0.75 + 0.3 * pop) : 1;
        return (
          <span key={i} style={{display: 'inline-block', margin: '0 13px', color: w.highlight ? '#FFD23F' : c.speaker === 'ella' ? '#FFF0E8' : '#FFFFFF', WebkitTextStroke: '10px #0E0E16', paintOrder: 'stroke fill', textShadow: '0 6px 0 #0E0E16', transform: `scale(${sc})`}}>
            {w.text}
          </span>
        );
      })}
    </div>
  );
};
