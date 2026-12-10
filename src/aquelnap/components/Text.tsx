import React from 'react';
import {interpolate, spring} from 'remotion';
import {CUES, FINAL_FROM, FINAL_LINES, FPS} from '../data/timeline';
import {MONT} from '../fonts';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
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
          <span key={i} style={{display: 'inline-block', margin: '0 11px', color: w.color ?? '#FFFFFF', ...stroke, transform: `scale(${w.color ? Math.min(1.08, 0.75 + 0.33 * pop) : 1})`, textShadow: w.color ? `0 6px 0 #15112A, 0 0 24px ${w.color}` : stroke.textShadow}}>
            {w.text}
          </span>
        );
      })}
    </div>
  );
};

/** Final question, built with the voice and kept on screen to the end. */
export const FinalQuestion: React.FC<{t: number; fade: number}> = ({t, fade}) => {
  if (t < FINAL_FROM) return null;
  return (
    <div style={{position: 'absolute', top: 300, left: 70, right: 150, textAlign: 'center', opacity: fade}}>
      {FINAL_LINES.map((l, i) => {
        const k = interpolate(t, [l.at - 0.1, l.at + 0.4], [0, 1], cl);
        const small = i === FINAL_LINES.length - 1;
        return (
          <div key={i} style={{fontFamily: MONT, fontWeight: small ? 800 : 900, fontSize: small ? 40 : i === 0 ? 56 : 74, lineHeight: 1.15, marginTop: small ? 18 : 0, color: l.color ?? '#fff', ...stroke, textShadow: l.color ? `0 6px 0 #15112A, 0 0 30px ${l.color}` : stroke.textShadow, opacity: k, transform: `translateY(${(1 - k) * 18}px) scale(${0.94 + 0.06 * k})`, filter: `blur(${(1 - k) * 6}px)`}}>
            {l.text}
          </div>
        );
      })}
    </div>
  );
};
