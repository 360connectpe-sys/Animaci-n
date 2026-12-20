import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {prog} from '../por-esos-ojos/core/anim';
import {CinematicOverlay} from '../colapso/components/CinematicOverlay';
import {Particles} from '../caperuza/components/Particles';
import {Subtitles} from './components/Text';
import {DREAM, DURATION, FPS, LAST_WORD, MUSIC, MUSIC_FILE, SCENES, VOICE_FILE, silenceAt} from './data/timeline';
import {FinalQuestion, S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11} from './scenes/Scenes';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sc = (i: number) => SCENES[i - 1];
const NODES = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11];
const XF = [0.5, 0.5, 0.6, 0.5, 0.6, 0.4, 0.6, 0.6, 0.7, 0.6, 0.5];
const band = (t: number, a: number, b: number, e = 0.4) => prog(t, a - e, a + e) * (1 - prog(t, b - e, b + e));

const subTop = (t: number) => (t >= sc(9).from && t < sc(10).from ? 1500 : t >= sc(10).from && t < sc(11).from ? 1100 : 1460);
const hideSubs = (t: number) => t < sc(1).to - 0.2 || (t >= sc(10).from && t < sc(11).from);

export const AtrapadoVideo: React.FC<{music?: boolean}> = ({music = false}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const musicVol = (f: number) => {
    const s = f / FPS;
    const duck = Math.min(1, Math.max(0, (silenceAt(s) - 0.12) / 0.45));
    let bed = MUSIC.under + (MUSIC.pause - MUSIC.under) * duck;
    bed = bed + (MUSIC.card - bed) * band(s, sc(2).from, sc(2).to);
    bed = bed + (MUSIC.dream - bed) * 0.7 * band(s, sc(6).from, sc(9).from);
    const tail = interpolate(s, [LAST_WORD, LAST_WORD + 0.5], [0, 1], cl);
    return (bed + (MUSIC.tail - bed) * tail) * interpolate(s, [0, 1], [0.3, 1], cl) * interpolate(s, [DURATION - 1.4, DURATION], [1, 0.2], cl);
  };
  const dream = band(t, sc(6).from + 1, sc(9).from);
  const warm = Math.max(dream * 0.5, band(t, sc(10).from, DURATION) * 0.5);
  return (
    <AbsoluteFill style={{background: '#101B38'}}>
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
      <Particles t={t} n={dream > 0.3 ? 16 : 8} color={DREAM.white} opacity={0.3} />
      <CinematicOverlay frame={frame} warm={warm * 0.4} vignette={0.5} grain={0.06} black={interpolate(t, [DURATION - 0.6, DURATION], [0, 0.6], cl)} />
      {!hideSubs(t) && <Subtitles t={t} top={subTop(t)} />}
      <FinalQuestion t={t} />
      <Audio src={staticFile(VOICE_FILE)} />
      {music && <Audio src={staticFile(MUSIC_FILE)} volume={musicVol} />}
      <Audio src={staticFile('atrapado/audio/amb_city.wav')} volume={(f) => 0.12 * Math.max(band(f / FPS, 0, sc(2).to), band(f / FPS, sc(11).from + 2, DURATION))} />
      <Audio src={staticFile('atrapado/audio/amb_wind.wav')} volume={(f) => 0.14 * band(f / FPS, sc(6).from + 1.5, sc(9).from)} />
    </AbsoluteFill>
  );
};
