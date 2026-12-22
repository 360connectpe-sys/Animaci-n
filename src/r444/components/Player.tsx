import React from 'react';
import {AbsoluteFill, Img, spring, staticFile} from 'remotion';
import {MONT} from '../../aquelnap/fonts';
import {CUTS, FPS, MUSIC_END, PAL, SONG, WORDS, audio, bars} from '../data/timeline';
import {mixc, rnd, sm} from './flat';

/** Slow clouds in the colour of the current scene (a nod to the sleeve), breathing with the bass. */
export const Clouds: React.FC<{t: number}> = ({t}) => {
  let i = 0;
  CUTS.forEach((c, k) => { if (t >= c.from) i = k; });
  const prev = CUTS[Math.max(0, i - 1)].mood;
  const c = mixc(prev, CUTS[i].mood, sm(t, CUTS[i].from, CUTS[i].from + 0.7));
  const b = audio(t).bass;
  return (
    <AbsoluteFill style={{background: '#07060E'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', filter: 'blur(38px)'}}>
        {Array.from({length: 16}).map((_, k) => {
          const top = k % 2 === 0;
          const x = ((rnd(k) * 1500 + t * (14 + rnd(k + 5) * 16)) % 1500) - 210;
          return <ellipse key={k} cx={x} cy={top ? 60 + rnd(k + 9) * 210 : 1640 + rnd(k + 9) * 240} rx={150 + rnd(k + 2) * 170} ry={50 + rnd(k + 3) * 70} fill={mixc(c, '#000000', 0.25 + 0.4 * rnd(k + 4))} opacity={0.55 + 0.2 * b} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
/** Player: sleeve, title and live spectrum above; real progress below. `k` fades it when the picture opens up. */
export const Player: React.FC<{t: number; k: number}> = ({t, k}) => {
  const a = audio(t);
  const bs = bars(t);
  const p = Math.min(1, t / MUSIC_END);
  let i = 0;
  CUTS.forEach((c, q) => { if (t >= c.from) i = q; });
  const col = CUTS[i].mood;
  const sh = {textShadow: '0 3px 16px rgba(0,0,0,0.9)'} as const;
  return (
    <AbsoluteFill style={{fontFamily: MONT, color: PAL.cream}}>
      <div style={{position: 'absolute', top: 112, left: 56, right: 56, height: 140, display: 'flex', alignItems: 'center', gap: 26, opacity: k, transform: `translateY(${(1 - k) * -40}px)`, ...sh}}>
        <Img src={staticFile(SONG.cover)} style={{width: 132, height: 132, borderRadius: 18, border: '2px solid rgba(255,243,232,0.35)', transform: `scale(${1 + 0.025 * a.pulse})`}} />
        <div style={{flex: 1}}>
          <div style={{fontWeight: 900, fontSize: 46, lineHeight: 1}}>{SONG.title}</div>
          <div style={{fontWeight: 700, fontSize: 21.5, marginTop: 12, opacity: 0.82, whiteSpace: 'nowrap'}}>{SONG.artists}</div>
        </div>
        <svg width={132} height={90}>{Array.from({length: 9}).map((_, q) => { const v = 8 + 74 * bs[q * 3]; return <rect key={q} x={q * 15} y={45 - v / 2} width={8} height={v} rx={4} fill={col} />; })}</svg>
      </div>
      <div style={{position: 'absolute', top: 1592, left: 56, right: 56, opacity: k, transform: `translateY(${(1 - k) * 40}px)`, ...sh}}>
        <svg width={968} height={54} style={{display: 'block'}}>
          {bs.concat([...bs].reverse()).map((v, q) => { const h = 5 + 44 * v * (0.45 + 0.55 * a.level); const on = q / 56 <= p; return <rect key={q} x={q * 17.4} y={27 - h / 2} width={9} height={h} rx={4.5} fill={on ? col : '#FFF3E8'} opacity={on ? 1 : 0.28} />; })}
        </svg>
        <div style={{position: 'relative', height: 8, borderRadius: 4, background: 'rgba(255,243,232,0.25)', marginTop: 16}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${p * 100}%`, borderRadius: 4, background: col}} />
          <div style={{position: 'absolute', left: `calc(${p * 100}% - 12px)`, top: -8, width: 24, height: 24, borderRadius: 12, background: PAL.cream, boxShadow: `0 0 ${10 + 16 * a.pulse}px ${col}`}} />
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 18, fontWeight: 800, fontSize: 26}}>
          <span>{mmss(Math.min(t, MUSIC_END))}</span><span style={{letterSpacing: 5, fontWeight: 900, fontSize: 24, opacity: 0.85}}>LO QUE FUIMOS</span><span>{mmss(MUSIC_END)}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
/** Key words on the voice: pop, neon or soft entrances; the scale follows the real beat a little. */
export const Words: React.FC<{t: number}> = ({t}) => {
  const a = audio(t);
  return (
    <>
      {WORDS.filter((w) => t >= w.at - 0.05 && t < w.to).map((w, i) => {
        const c = w.c ?? PAL.cream;
        const st = w.style ?? 'pop';
        const out = 1 - sm(t, w.to - 0.3, w.to);
        const parts = w.text.split(' ');
        return (
          <div key={i} style={{position: 'absolute', top: (w.y ?? 1390) - (w.size ?? 90) / 2, left: 40, right: 40, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: w.size ?? 90, lineHeight: 1, opacity: out, transform: `rotate(${w.rot ?? 0}deg)`}}>
            {parts.map((q, k) => {
              const s0 = w.at + k * 0.16;
              const e = st === 'soft' ? sm(t, s0, s0 + 0.45) : spring({frame: Math.max(0, (t - s0) * FPS), fps: FPS, config: {damping: 13, stiffness: 190}});
              const last = parts.length === 1 || k === parts.length - 1;
              const flick = st === 'neon' ? (t - s0 < 0.45 ? (Math.sin((t - s0) * 34) > -0.2 ? 1 : 0.45) : 1) : 1;
              return <span key={k} style={{display: 'inline-block', margin: '0 0.13em', letterSpacing: st === 'neon' ? '0.08em' : 0, opacity: Math.min(1, e) * flick, transform: st === 'soft' ? `translateY(${(1 - e) * 26}px)` : `scale(${(0.6 + 0.4 * e) * (1 + 0.025 * a.pulse)})`, filter: st === 'soft' && e < 1 ? `blur(${(1 - e) * 8}px)` : undefined, color: st === 'neon' ? '#FFF6EE' : last ? c : PAL.cream, WebkitTextStroke: st === 'neon' ? undefined : '13px #0A0714', paintOrder: 'stroke fill', textShadow: st === 'neon' ? `0 0 8px ${c}, 0 0 26px ${c}, 0 0 ${54 + 30 * a.bass}px ${c}, 0 6px 26px #000` : `0 8px 0 #0A0714, 0 0 36px ${last ? c : 'rgba(0,0,0,0.6)'}`}}>{q}</span>;
            })}
          </div>
        );
      })}
    </>
  );
};
