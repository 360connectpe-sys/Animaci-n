import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Defs, Film, HAND} from '../baile/components/kit';
import {Inks} from './cast';
import {P, SONG_FILE, T} from './data/timeline';
import {Chula, Gravedad, Paso} from './scenes/One';
import {Multitud, Orbitas, Ritmo, Viaje} from './scenes/Two';

/** Cuts on the beat. The second value says whether the signature sits on a dark ground. */
const L: [number, React.FC<{t: number}>, (t: number) => boolean][] = [[T.paso, Paso, () => false], [T.chula, Chula, (t) => t > 6.9], [T.gravedad, Gravedad, (t) => t < 15.3], [T.multitud, Multitud, () => false], [T.orbitas, Orbitas, () => false], [T.ritmo, Ritmo, (t) => t > 33.7], [T.viaje, Viaje, (t) => t < 37.6]];
export const PlanetaVideo: React.FC<{music?: boolean}> = ({music = true}) => {
  const {fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  let i = 0;
  L.forEach(([a], k) => { if (t >= a - 1e-6) i = k; });
  const X = L[i][1];
  const dark = L[i][2](t);
  return (
    <AbsoluteFill style={{background: P.paper}}><Defs t={t} /><Inks /><X t={t} /><Film t={t} dark={dark} />
      <div style={{position: 'absolute', top: 146, left: 0, right: 0, textAlign: 'center', fontFamily: HAND, fontWeight: 700, fontSize: 34, color: dark ? P.paper : P.ink, opacity: 0.45}}>@terecordehoy</div>
      {music && <Audio src={staticFile(SONG_FILE)} />}
    </AbsoluteFill>
  );
};
