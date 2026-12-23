import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Defs, Film, Handle} from './components/kit';
import {SONG_FILE, T} from './data/timeline';
import {Intimidad, Olvidar, Pista, Querer, Usted, Vinilo} from './scenes/One';
import {Ausencia, Calle, Final, Giros, Luna, Ninguna, Otras, Pienso, Ventanas} from './scenes/Two';

/** [start, scene, dark background?] — hard cuts on the beat; each scene builds its own way out. */
const L: [number, React.FC<{t: number}>, boolean][] = [[T.vinilo, Vinilo, true], [T.olvidar, Olvidar, false], [T.querer, Querer, true], [T.pista, Pista, false], [T.intimidad, Intimidad, true], [T.usted, Usted, true], [T.calle, Calle, true], [T.ausencia, Ausencia, false], [T.ventanas, Ventanas, true], [T.giros, Giros, true], [T.otras, Otras, false], [T.ninguna, Ninguna, false], [T.luna, Luna, true], [T.pienso, Pienso, true], [T.final, Final, true]];
export const BaileVideo: React.FC<{music?: boolean}> = ({music = true}) => {
  const {fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  let i = 0;
  L.forEach(([a], k) => { if (t >= a - 1e-6) i = k; });
  const X = L[i][1];
  return (
    <AbsoluteFill style={{background: '#090909'}}><Defs t={t} /><X t={t} /><Film t={t} dark={L[i][2]} /><Handle dark={L[i][2]} />{music && <Audio src={staticFile(SONG_FILE)} />}</AbsoluteFill>
  );
};
