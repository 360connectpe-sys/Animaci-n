import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {prog} from '../por-esos-ojos/core/anim';
import {CinematicOverlay} from '../colapso/components/CinematicOverlay';
import {ClimaxQuote} from './components/ClimaxQuote';
import {Particles} from './components/Particles';
import {Subtitles} from './components/Subtitles';
import {TopBadge} from './components/TopBadge';
import {CLIMAX, DURATION, FPS, MUSIC, MUSIC_FILE, SCENES, VOICE_END, VOICE_FILE} from './data/timeline';
import {Scene1} from './scenes/Scene1';
import {Scene2} from './scenes/Scene2';
import {Scene3} from './scenes/Scene3';
import {Scene4} from './scenes/Scene4';
import {Scene5} from './scenes/Scene5';
import {Scene67} from './scenes/Scene67';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const XF = 0.4;

const render = (id: number, t: number) => {
  switch (id) {
    case 1: return <Scene1 t={t} />;
    case 2: return <Scene2 t={t} />;
    case 3: return <Scene3 t={t} />;
    case 4: return <Scene4 t={t} />;
    case 5: return <Scene5 t={t} />;
    default: return <Scene67 t={t} />;
  }
};

export const CaperuzaVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  // scenes 6 and 7 share one continuous rooftop shot
  const blocks = [...SCENES.slice(0, 5).map((s) => ({id: s.id, from: s.from, to: s.to})), {id: 6, from: SCENES[5].from, to: DURATION}];
  const musicVol = (f: number) => {
    const s = f / FPS;
    return interpolate(s, [0, 0.8, CLIMAX - 1.2, CLIMAX + 0.6, VOICE_END, VOICE_END + 0.5, DURATION - 1.3, DURATION], [0, MUSIC.story, MUSIC.story, MUSIC.climax, MUSIC.climax, MUSIC.tail, MUSIC.tail, 0], cl);
  };
  const ui = 1 - prog(t, CLIMAX - 0.4, CLIMAX);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {blocks.map((b, i) => {
        const from = i === 0 ? 0 : b.from - XF / 2;
        const to = i === blocks.length - 1 ? DURATION : b.to + XF / 2;
        if (t < from || t >= to) return null;
        const op = i === 0 ? 1 : interpolate(t, [from, from + XF], [0, 1], cl);
        return (
          <AbsoluteFill key={b.id} style={{opacity: op}}>
            {render(b.id, t)}
          </AbsoluteFill>
        );
      })}
      {t > 2.6 && t < CLIMAX && <Particles t={t} n={14} color="#9DB6FF" opacity={0.45} />}
      <CinematicOverlay frame={frame} vignette={0.85} grain={0.06} black={prog(t, DURATION - 1.4, DURATION - 0.05)} />
      {t > 2.8 && <TopBadge t={t - 2.8} fps={FPS} opacity={ui} />}
      {t < CLIMAX && <Subtitles t={t} />}
      <ClimaxQuote t={t} fadeOut={1 - prog(t, DURATION - 1.4, DURATION - 0.3)} />
      <Audio src={staticFile(VOICE_FILE)} />
      <Audio src={staticFile(MUSIC_FILE)} volume={musicVol} />
    </AbsoluteFill>
  );
};
