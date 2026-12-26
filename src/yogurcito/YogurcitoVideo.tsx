import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Words} from './Words';
import {FPS, SONG, Version, master} from './data/timeline';
import {Defs, P} from './kit';
import {Almost, Ask, Fan, LensOpen, Opening, Player, Two} from './scenes/A';
import {Attitude, Cherry, Finale, Frame2, Lower, React1, Steps, Together, Trip, Watch} from './scenes/B';
export type Props = {version: Version; music?: boolean; words?: boolean};
const LIST: [number, React.FC<{t: number}>][] = [[6.75, Two], [7.7, Ask], [10.6, Almost], [12.8, Fan], [15.85, Steps], [18.32, Watch], [19.2, Trip], [22.45, Attitude], [25.6, Cherry], [29, Lower], [30.75, React1], [31.2, Frame2], [32.2, Together], [33.64, Finale]];
export const YogurcitoVideo: React.FC<Props> = ({version, music = true, words = true}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const t = master(version, f / fps);
  const S = [...LIST].reverse().find(([a]) => t >= a - 1e-4)?.[1]; const g = Math.floor((f / FPS) * 12);
  return <AbsoluteFill style={{background: P.coal}}><Defs /><svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'hidden'}}>
    {t < 2.24 && <Opening t={t} />}{t >= 1.96 && t < 6.75 && <Player t={t} v={version} />}{t >= 5.68 && t < 6.75 && <LensOpen t={t} />}{S && <S t={t} />}
    {words && <Words t={t} />}</svg>
    <Img src={staticFile('neo2/grain.png')} style={{position: 'absolute', left: -((g * 37) % 200), top: -((g * 53) % 200), width: 1280, height: 2120, opacity: 0.13, mixBlendMode: 'overlay'}} />
    {music && <Audio src={staticFile(SONG[version])} />}</AbsoluteFill>;
};
