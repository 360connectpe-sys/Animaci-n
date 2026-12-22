import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {CinematicOverlay} from '../colapso/components/CinematicOverlay';
import {Subtitles} from './components/Text';
import {DURATION, SCENES} from './data/timeline';
import {S01, S01Feature, S02, S03, S04} from './scenes/PartA';
import {FinalText, S05, S06, S07, S08, S09, S10} from './scenes/PartB';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const NODES = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10];
/** Overlap (s) at the start of each scene. 0 = match cut or an occlusion wipe that already hides the change. */
const XF = [0, 0, 0.5, 0.45, 0, 0.4, 0.5, 0.6, 0.6, 0.12];
const sc = (i: number) => SCENES[i];
const band = (t: number, a: number, b: number, e = 0.5) => interpolate(t, [a - e, a + e, b - e, b + e], [0, 1, 1, 0], cl);

/** Subtitles sit low, clear of faces and of TikTok's side buttons. */
const subTop = (t: number) => (t >= sc(1).from && t < sc(2).from ? 1530 : (t > 28 && t < 29.6) || t >= 33.2 && t < sc(5).from ? 1560 : t >= 40.7 && t < 41.82 ? 1610 : 1420);

export const MeJaloVideo: React.FC = () => {
  const {fps} = useVideoConfig();
  const frame = useCurrentFrame();
  const t = frame / fps;
  const warm = Math.max(band(t, 13.8, 28), band(t, 42.6, 51.2));
  const cold = Math.max(band(t, 0, 13, 0.3), band(t, 28.2, 38), band(t, 60, 62, 0.2), band(t, 64, 70, 0.2)) * (t < 62 || t > 63.8 ? 1 : 0);
  return (
    <AbsoluteFill style={{background: '#0A1030'}}>
      {NODES.map((N, i) => {
        const from = i === 0 ? 0 : sc(i).from - XF[i] / 2;
        const to = i < NODES.length - 1 ? sc(i + 1).from + XF[i + 1] / 2 : DURATION + 1;
        if (t < from || t >= to) return null;
        return <AbsoluteFill key={i} style={{opacity: XF[i] ? interpolate(t, [from, from + XF[i]], [0, 1], cl) : 1}}><N t={t} /></AbsoluteFill>;
      })}
      <CinematicOverlay frame={Math.floor(t * 24)} warm={warm * 0.35} cold={cold * 0.25} vignette={0.42 * (1 - 0.75 * band(t, 52.4, 60))} grain={0.05} black={interpolate(t, [DURATION - 0.5, DURATION], [0, 0.55], cl)} />
      <S01Feature t={t} />
      {t > 3.2 && <Subtitles t={t} top={subTop(t)} />}
      <FinalText t={t} />
    </AbsoluteFill>
  );
};
