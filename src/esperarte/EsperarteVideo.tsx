import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {prog} from '../por-esos-ojos/core/anim';
import {CinematicOverlay} from '../colapso/components/CinematicOverlay';
import {Particles} from '../caperuza/components/Particles';
import {Subtitles} from './components/Text';
import {DURATION, FPS, HOPE, LAST_WORD, MUSIC, MUSIC_FILE, SCENES, VOICE_FILE, silenceAt, wordAt} from './data/timeline';
import {FinalQuestion, S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11} from './scenes/Scenes';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sc = (i: number) => SCENES[i - 1];
const NODES = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11];
const XF = [0.5, 0.6, 0.6, 0.4, 0.5, 0.6, 0.6, 0.6, 0.7, 0.6, 0.6];

const band = (t: number, a: number, b: number, e = 0.4) => prog(t, a - e, a + e) * (1 - prog(t, b - e, b + e));
const subTop = (t: number) => {
  if (t < sc(2).from) return 1500;
  if (t >= sc(6).from && t < sc(7).from) return 1560;
  if (t >= sc(7).from && t < sc(8).from) return 890;
  return 1440;
};
const hideSubs = (t: number) => (t >= sc(6).from && t < sc(7).from) || (t >= sc(10).from + 0.3 && t < sc(10).from + 2.6);

export const EsperarteVideo: React.FC<{music?: boolean}> = ({music = false}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const musicVol = (f: number) => {
    const s = f / FPS;
    const duck = Math.min(1, Math.max(0, (silenceAt(s) - 0.12) / 0.45));
    let bed = MUSIC.under + (MUSIC.pause - MUSIC.under) * duck;
    bed = bed + (MUSIC.dance - bed) * 0.5 * Math.max(band(s, sc(3).from, sc(5).to), band(s, sc(9).from, sc(10).to));
    bed = bed - (bed - MUSIC.quiet) * 0.6 * band(s, sc(6).from, sc(9).from);
    const tail = interpolate(s, [LAST_WORD, LAST_WORD + 0.5], [0, 1], cl);
    return (bed + (MUSIC.tail - bed) * tail) * interpolate(s, [DURATION - 1.2, DURATION], [1, 0.3], cl);
  };
  const warm = Math.max(band(t, sc(3).from, sc(5).to) * 0.5, band(t, sc(10).from, DURATION) * 0.4);
  return (
    <AbsoluteFill style={{background: '#120C22'}}>
      {NODES.map((N, i) => {
        const s = sc(i + 1);
        const from = i === 0 ? 0 : s.from - XF[i] / 2;
        const to = i < NODES.length - 1 ? s.to + XF[i + 1] / 2 : DURATION;
        if (t < from || t >= to) return null;
        const op = i === 0 ? 1 : interpolate(t, [from, from + XF[i]], [0, 1], cl);
        return (
          <AbsoluteFill key={i} style={{opacity: op}}>
            <N t={t} />
          </AbsoluteFill>
        );
      })}
      <Particles t={t} n={warm > 0.3 ? 14 : 8} color={HOPE.cream} opacity={0.3} />
      <CinematicOverlay frame={frame} warm={warm * 0.4} vignette={0.55} grain={0.06} black={0} />
      {!hideSubs(t) && <Subtitles t={t} top={subTop(t)} />}
      <FinalQuestion t={t} />
      <Audio src={staticFile(VOICE_FILE)} />
      {music && <Audio src={staticFile(MUSIC_FILE)} volume={musicVol} />}
      {[0.6, wordAt(7, 'regresaba'), wordAt(7, 'pero'), sc(11).from + 0.3].map((at, i) => (
        <Sequence key={i} from={Math.round(at * FPS)}>
          <Audio src={staticFile('esperarte/audio/vibra.wav')} volume={0.5} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
