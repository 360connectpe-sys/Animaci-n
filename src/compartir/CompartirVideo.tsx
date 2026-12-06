import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {AtmosphereLayer} from './components/AtmosphereLayer';
import {Subtitles} from './components/Subtitles';
import {TopBadge} from './components/TopBadge';
import {DURATION, FPS, MUSIC, MUSIC_FILE, SCENES, VOICE_END, VOICE_FILE} from './data/timeline';
import {Scene1} from './scenes/Scene1';
import {Scene2} from './scenes/Scene2';
import {Scene3} from './scenes/Scene3';
import {Scene4} from './scenes/Scene4';
import {Scene5} from './scenes/Scene5';
import {Scene6} from './scenes/Scene6';
import {Scene7} from './scenes/Scene7';

const XF = 0.5; // crossfade between scenes (s)

const ATMO: Record<number, {beams: number; beamColor?: string; particles: number; particleColor?: string}> = {
  1: {beams: 0.9, particles: 0.7},
  2: {beams: 0.4, particles: 0.5},
  3: {beams: 0.6, particles: 0.5},
  4: {beams: 0.3, beamColor: '#FFB27A', particles: 0.4},
  5: {beams: 0.0, particles: 0.3, particleColor: '#CFD8FF'},
  6: {beams: 0.5, particles: 0.8},
  7: {beams: 0.0, particles: 0.25, particleColor: '#DDE4FF'},
};

const renderScene = (id: number, t: number, lt: number, dur: number) => {
  switch (id) {
    case 1: return <Scene1 t={t} lt={lt} />;
    case 2: return <Scene2 t={t} lt={lt} />;
    case 3: return <Scene3 t={t} lt={lt} />;
    case 4: return <Scene4 t={t} lt={lt} />;
    case 5: return <Scene5 t={t} lt={lt} />;
    case 6: return <Scene6 t={t} lt={lt} />;
    default: return <Scene7 t={t} lt={lt} dur={dur} />;
  }
};

export const CompartirVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const musicVol = (f: number) => {
    const s = f / FPS;
    const base = VOICE_FILE ? (s < VOICE_END ? MUSIC.withVoice : MUSIC.tail) : MUSIC.noVoice;
    return base * interpolate(s, [0, 0.6, DURATION - 1.8, DURATION], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  };
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {SCENES.map((sc, i) => {
        const from = i === 0 ? 0 : sc.from - XF / 2;
        const to = i === SCENES.length - 1 ? DURATION : sc.to + XF / 2;
        if (t < from || t >= to) return null;
        const op = i === 0 ? 1 : interpolate(t, [from, from + XF], [0, 1], {extrapolateRight: 'clamp'});
        const a = ATMO[sc.id];
        return (
          <AbsoluteFill key={sc.id} style={{opacity: op}}>
            {renderScene(sc.id, t, Math.max(0, t - sc.from), sc.to - sc.from)}
            <AtmosphereLayer t={t} frame={frame} beams={a.beams} beamColor={a.beamColor} particles={a.particles} particleColor={a.particleColor} />
          </AbsoluteFill>
        );
      })}
      {SCENES.map((sc) => (t >= sc.from && t < sc.to && t < DURATION - 1.4 ? <TopBadge key={sc.id} text={sc.badge} since={sc.from} t={t} /> : null))}
      <Subtitles t={t} />
      <Audio src={staticFile(MUSIC_FILE)} volume={musicVol} />
      {VOICE_FILE ? <Audio src={staticFile(VOICE_FILE)} /> : null}
    </AbsoluteFill>
  );
};
