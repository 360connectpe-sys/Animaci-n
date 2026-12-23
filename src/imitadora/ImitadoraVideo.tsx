import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CinematicOverlay} from '../colapso/components/CinematicOverlay';
import {sm} from '../r444/components/flat';
import {DURATION, SONG, T} from './data/timeline';
import {Baile, Busca} from './scenes/Player';
import {Amanece, Banca, Correr, Golpe, Lugares, Ultimo, Vitrina, Words} from './scenes/Story';

const S: [number, React.FC<{t: number}>, number][] = [[T.baile, Baile, 0], [T.busca, Busca, 0], [T.vitrina, Vitrina, 0.3], [T.lugares, Lugares, 0.3], [T.banca, Banca, 0.5], [T.correr, Correr, 0.35], [T.amanece, Amanece, 0.4], [T.golpe, Golpe, 0], [T.ultimo, Ultimo, 0.5]];
export const ImitadoraVideo: React.FC<{music?: boolean}> = ({music = true}) => {
  const {fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  return (
    <AbsoluteFill style={{background: '#0B1130'}}>
      {S.map(([from, N, x], i) => {
        const a = from - x / 2;
        const b = i < S.length - 1 ? S[i + 1][0] + S[i + 1][2] / 2 : DURATION + 1;
        return t < a || t >= b ? null : <AbsoluteFill key={i} style={{opacity: x ? sm(t, a, a + x) : 1}}><N t={t} /></AbsoluteFill>;
      })}
      <CinematicOverlay frame={Math.floor(t * 24) % (DURATION * 24)} vignette={0.38} grain={0.05} />
      <Words t={t} />
      {music && <Audio src={staticFile(SONG.file)} />}
    </AbsoluteFill>
  );
};
