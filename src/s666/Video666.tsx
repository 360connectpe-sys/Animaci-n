import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame} from 'remotion';
import {Words} from './Words';
import {FPS, G2, SONG} from './data/timeline';
import {Defs, P} from './kit';
import {Preload} from './set';
import {Ask, Bridge, Fold, House, Open, Walk} from './scenes/A';
import {Couple, Eye, Fair, Glass, Lid, Price, Shadow, Tuck, Wings} from './scenes/B';
export type Props = {music?: boolean; words?: boolean};
const LIST: [number, React.FC<{t: number}>][] = [[0, Open], [2.66, Ask], [5.65, Bridge], [7.05, House], [10.2, Walk], [13.15, Fold], [15.52, Lid], [16.78, Eye], [G2, Wings], [18.55, Fair], [20.92, Glass], [24.62, Couple], [26.3, Price], [28.15, Shadow], [31.62, Tuck]];
export const Video666: React.FC<Props> = ({music = true, words = true}) => { const f = useCurrentFrame(); const t = f / FPS; const S = [...LIST].reverse().find(([a]) => t >= a - 1e-4)![1]; const g = Math.floor(t * 12);
  return <AbsoluteFill style={{background: P.ink}}><Preload /><Defs /><svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'hidden'}}><S t={t} />{words && <Words t={t} />}</svg>
    <Img src={staticFile('neo2/grain.png')} style={{position: 'absolute', left: -((g * 37) % 200), top: -((g * 53) % 200), width: 1280, height: 2120, opacity: 0.12, mixBlendMode: 'overlay'}} />{music && <Audio src={staticFile(SONG)} />}</AbsoluteFill>; };
