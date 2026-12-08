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
const XF = 0.7; // zoom-through transitions between scenes
const LEAK = ['#F2C97D', '#7FD8D0', '#F2C97D', '#FFE2A8', '#7FD8D0', '#F2C97D'];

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
        // outgoing: push in + blur; incoming: settle from a slight zoom + blur
        const outK = i === blocks.length - 1 ? 0 : interpolate(t, [to - XF, to], [0, 1], cl);
        const inK = i === 0 ? 0 : 1 - interpolate(t, [from, from + XF], [0, 1], cl);
        const sc = 1 + 0.14 * outK * outK + 0.08 * inK * inK;
        const bl = 10 * outK * outK + 8 * inK * inK;
        return (
          <AbsoluteFill key={b.id} style={{opacity: op, transform: `scale(${sc})`, filter: bl > 0.2 ? `blur(${bl}px)` : undefined}}>
            {render(b.id, t)}
          </AbsoluteFill>
        );
      })}
      {blocks.slice(1).map((b, i) => {
        const d = Math.abs(t - b.from);
        if (d > 0.5) return null;
        const k = 1 - d / 0.5;
        return <AbsoluteFill key={`lk${i}`} style={{background: `radial-gradient(ellipse 80% 60% at ${i % 2 ? 75 : 25}% 40%, ${LEAK[i]} 0%, rgba(0,0,0,0) 70%)`, opacity: 0.55 * k * k, mixBlendMode: 'screen'}} />;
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
