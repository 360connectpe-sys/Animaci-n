import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {prog} from '../por-esos-ojos/core/anim';
import {CinematicOverlay} from './components/CinematicOverlay';
import {Subtitles} from './components/Subtitles';
import {CoverCard, TopBadge} from './components/TopBadge';
import {DURATION, FPS, MIX, T, clip} from './data/timeline';
import {Scene1} from './scenes/Scene1';
import {Scene2} from './scenes/Scene2';
import {Scene3} from './scenes/Scene3';
import {Scene5} from './scenes/Scene5';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Motion time: real time until the memory starts dissolving, then slow motion (≈35 %). */
const motionTime = (t: number) => (t < T.memEnd ? t : T.memEnd + (t - T.memEnd) * 0.35);

export const ColapsoVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const h5 = clip('H5');
  // memory dissolve (scene 4): desaturate + cold grade, then a soft flash of drops into the present
  const dis = prog(t, T.memEnd, T.cut);
  const flash = t < T.cut ? prog(t, T.cut - 0.35, T.cut) : 1 - prog(t, T.cut, T.cut + 0.5);
  const xf = (a: number) => interpolate(t, [a - 0.12, a + 0.12], [0, 1], cl);
  const musicVol = (f: number) => {
    const s = f / FPS;
    return interpolate(
      s,
      [0, 1.2, T.memEnd, T.cut + 0.4, h5.from + 0.2, h5.to, h5.to + 0.6, DURATION - 1.9, DURATION],
      [0, MIX.musicMemory, MIX.musicMemory, MIX.musicRise, MIX.musicClose, MIX.musicClose, MIX.musicTail, MIX.musicTail, 0],
      cl,
    );
  };
  const rainVol = (f: number) => {
    const s = f / FPS;
    return interpolate(s, [0, 0.8, T.s3 - 0.5, T.s3 + 0.5, T.cut - 0.05, T.cut], [0, MIX.rain, MIX.rain, MIX.rainHeavy, MIX.rainHeavy, 0], cl);
  };
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {t < T.s2 + 0.12 && <Scene1 t={t} />}
      {t >= T.s2 - 0.12 && t < T.s3 + 0.12 && (
        <AbsoluteFill style={{opacity: xf(T.s2)}}>
          <Scene2 t={t} />
        </AbsoluteFill>
      )}
      {t >= T.s3 - 0.12 && t < T.cut && (
        <AbsoluteFill style={{opacity: xf(T.s3), filter: `saturate(${1 - 0.8 * dis}) brightness(${1 - 0.15 * dis})`}}>
          <Scene3 t={t} mt={motionTime(t)} />
        </AbsoluteFill>
      )}
      {t >= T.cut && <Scene5 t={t} />}
      <CinematicOverlay frame={frame} warm={t < T.cut ? 1 - dis : 0} cold={t < T.cut ? dis : 1} flash={flash * 0.9} black={prog(t, DURATION - 1.6, DURATION - 0.1)} />
      <TopBadge t={t} fps={FPS} opacity={1 - prog(t, DURATION - 2.2, DURATION - 1.2)} />
      <CoverCard t={t} since={h5.to + 0.3} fps={FPS} out={1 - prog(t, DURATION - 1.8, DURATION - 0.6)} />
      <Subtitles t={t} />
      <Audio src={staticFile('colapso/audio/dialogo.wav')} />
      <Audio src={staticFile('colapso/audio/colapso.m4a')} volume={musicVol} />
      <Audio src={staticFile('colapso/audio/lluvia.wav')} volume={rainVol} />
    </AbsoluteFill>
  );
};
