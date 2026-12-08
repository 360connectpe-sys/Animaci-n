import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {prog} from '../por-esos-ojos/core/anim';
import {CinematicOverlay} from '../colapso/components/CinematicOverlay';
import {Particles} from '../caperuza/components/Particles';
import {ClimaxQuote} from './components/ClimaxQuote';
import {IntroHeader} from './components/IntroHeader';
import {Subtitles} from './components/Subtitles';
import {CLIMAX, DURATION, FPS, LAST_WORD, MUSIC, MUSIC_FILE, SCENES, VOICE_FILE} from './data/timeline';
import {Scene1, Scene2, Scene3, Scene4, Scene5, Scene67} from './scenes/Scenes';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const XF = 0.45;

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

export const TuBodaVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const blocks = [...SCENES.slice(0, 5).map((s) => ({id: s.id, from: s.from, to: s.to})), {id: 6, from: SCENES[5].from, to: DURATION}];
  const musicVol = (f: number) => {
    const s = f / FPS;
    return interpolate(s, [0, 0.5, CLIMAX - 1.5, CLIMAX + 1.5, LAST_WORD, LAST_WORD + 0.4, DURATION - 1.1, DURATION], [0.12, MUSIC.story, MUSIC.story, MUSIC.climax, MUSIC.climax, MUSIC.tail, MUSIC.tail, 0], cl);
  };
  const warm = t < 6 ? 1 - prog(t, 1.2, 4.4) : 0;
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
      <Particles t={t} n={18} color="#F2C97D" opacity={0.5} />
      <CinematicOverlay frame={frame} warm={warm} vignette={0.85} grain={0.06} black={prog(t, DURATION - 1.2, DURATION - 0.05)} />
      <IntroHeader t={t} fps={FPS} out={prog(t, 10.4, 11.2)} />
      {t < CLIMAX && <Subtitles t={t} />}
      <ClimaxQuote t={t} fadeOut={1 - prog(t, DURATION - 1.2, DURATION - 0.3)} />
      <Audio src={staticFile(VOICE_FILE)} />
      <Audio src={staticFile(MUSIC_FILE)} volume={musicVol} />
    </AbsoluteFill>
  );
};
