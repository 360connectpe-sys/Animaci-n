import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {prog} from '../por-esos-ojos/core/anim';
import {CinematicOverlay} from '../colapso/components/CinematicOverlay';
import {Particles} from '../caperuza/components/Particles';
import {LightWave} from '../aquelnap/scenes/Scenes';
import {Subtitles} from './components/Text';
import {BOND, DURATION, FPS, HOPE, LAST_WORD, MUSIC, MUSIC_FILE, NIGHT, SCENES, VOICE_FILE, WARM, silenceAt, wordAt} from './data/timeline';
import {S01, S02, S03, S04, S05contact, S05news, S05street, S06} from './scenes/PartA';
import {FinalQuestion, S07cafe, S07hug, S07night, S07selfie, S07walk, S08bus, S08bye, S08quiet, S09, S10, S11, S12, S13} from './scenes/PartB';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type Block = {from: number; to: number; xf: number; flash?: string; zoom?: boolean; node: (t: number) => React.ReactNode};
const sc = (i: number) => SCENES[i - 1];

// beats taken from the voice
const news = wordAt(5, 'pasando') - 0.25;
const contact = wordAt(5, 'deseas') - 0.45;
const cafe7 = wordAt(7, 'momentos') - 0.1;
const selfie7 = wordAt(7, 'preguntarte') - 0.15;
const night7 = wordAt(7, 'aprovechaste') - 0.1;
const hug7 = wordAt(7, 'tiempo') + 0.1;
const quiet8 = wordAt(8, 'alguien,') + 0.1;
const bye8 = wordAt(8, 'consciente') - 0.15;
const safe = wordAt(11, 'siguen');

export const BLOCKS: Block[] = [
  {from: 0, to: sc(2).from, xf: 0.5, node: (t) => <S01 t={t} />},
  {from: sc(2).from, to: sc(3).from, xf: 0.6, zoom: true, flash: BOND.lavender, node: (t) => <S02 t={t} />},
  {from: sc(3).from, to: sc(4).from, xf: 0.6, node: (t) => <S03 t={t} />},
  {from: sc(4).from, to: sc(5).from, xf: 0.7, flash: WARM.gold, node: (t) => <S04 t={t} />},
  {from: sc(5).from, to: news, xf: 0.6, node: (t) => <S05street t={t} t0={sc(5).from} t1={news} />},
  {from: news, to: contact, xf: 0.4, node: (t) => <S05news t={t} t0={news} t1={contact} />},
  {from: contact, to: sc(6).from, xf: 0.4, node: (t) => <S05contact t={t} t0={contact} t1={sc(6).from} />},
  {from: sc(6).from, to: sc(7).from, xf: 0.6, flash: BOND.blue, node: (t) => <S06 t={t} />},
  {from: sc(7).from, to: cafe7, xf: 0.5, flash: WARM.gold, node: (t) => <S07walk t={t} t0={sc(7).from} t1={cafe7} />},
  {from: cafe7, to: selfie7, xf: 0.3, node: (t) => <S07cafe t={t} t0={cafe7} t1={selfie7} />},
  {from: selfie7, to: night7, xf: 0.3, node: (t) => <S07selfie t={t} t0={selfie7} t1={night7} />},
  {from: night7, to: hug7, xf: 0.3, node: (t) => <S07night t={t} t0={night7} t1={hug7} />},
  {from: hug7, to: sc(8).from, xf: 0.35, flash: WARM.cream, node: (t) => <S07hug t={t} t0={hug7} t1={sc(8).from} />},
  {from: sc(8).from, to: quiet8, xf: 0.5, node: (t) => <S08bus t={t} t0={sc(8).from} t1={quiet8} />},
  {from: quiet8, to: bye8, xf: 0.3, node: (t) => <S08quiet t={t} t0={quiet8} t1={bye8} />},
  {from: bye8, to: sc(9).from, xf: 0.3, node: (t) => <S08bye t={t} t0={bye8} t1={sc(9).from} />},
  {from: sc(9).from, to: sc(10).from, xf: 0.6, node: (t) => <S09 t={t} />},
  {from: sc(10).from, to: sc(11).from, xf: 0.6, zoom: true, node: (t) => <S10 t={t} />},
  {from: sc(11).from, to: sc(12).from, xf: 0.6, node: (t) => <S11 t={t} />},
  {from: sc(12).from, to: sc(13).from, xf: 0.6, flash: NIGHT.moon, node: (t) => <S12 t={t} />},
  {from: sc(13).from, to: DURATION, xf: 0.6, flash: BOND.lavender, node: (t) => <S13 t={t} />},
];

/** Warm grade for memories. */
const warmAt = (t: number) => {
  const band = (a: number, b: number, e = 0.4) => prog(t, a - e, a + e) * (1 - prog(t, b - e, b + e));
  return Math.max(band(sc(4).from, sc(5).from), band(sc(7).from, hug7 + 1.0), band(sc(8).from, bye8 + 1.0) * 0.8, band(safe, sc(12).from) * 0.4);
};
const subTop = (t: number) => {
  if (t < sc(2).from) return 1500;
  if (t < sc(3).from) return 1560;
  if (t < wordAt(3, 'persona') - 0.3) return 890;
  if (t >= sc(6).from && t < sc(7).from) return 1480;
  if (t >= sc(10).from && t < sc(11).from) return 890;
  return 1400;
};
/** Subtitles hide where a featured line already says the same words. */
const hideSubs = (t: number) => t >= safe - 0.05 && t < sc(12).from;

export const KmVideo: React.FC<{music?: boolean}> = ({music = false}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const musicVol = (f: number) => {
    const s = f / FPS;
    const duck = Math.min(1, Math.max(0, (silenceAt(s) - 0.12) / 0.45));
    const bed = MUSIC.under + (MUSIC.pause - MUSIC.under) * duck;
    const tail = interpolate(s, [LAST_WORD, LAST_WORD + 0.6], [0, 1], cl);
    return (bed + (MUSIC.tail - bed) * tail) * interpolate(s, [0, 1.2], [0, 1], cl) * interpolate(s, [DURATION - 1.6, DURATION], [1, 0], cl);
  };
  const warm = warmAt(t);
  const flashes = BLOCKS.filter((b) => b.flash).map((b) => ({c: b.flash as string, k: Math.max(0, 1 - Math.abs(t - b.from) / 0.3)}));
  const fl = flashes.reduce((a, b) => (b.k > a.k ? b : a), {c: '#fff', k: 0});
  return (
    <AbsoluteFill style={{background: '#070A26'}}>
      {BLOCKS.map((b, i) => {
        const from = i === 0 ? 0 : b.from - b.xf / 2;
        const next = BLOCKS[i + 1];
        const to = next ? b.to + next.xf / 2 : DURATION;
        if (t < from || t >= to) return null;
        const op = i === 0 ? 1 : interpolate(t, [from, from + b.xf], [0, 1], cl);
        const inK = i === 0 ? 0 : 1 - interpolate(t, [from, from + b.xf], [0, 1], cl);
        const outK = next ? interpolate(t, [to - next.xf, to], [0, 1], cl) : 0;
        const z = b.zoom || next?.zoom ? 1 : 0.5;
        return (
          <AbsoluteFill key={i} style={{opacity: op, transform: `scale(${1 + 0.06 * z * inK * inK + 0.08 * z * outK * outK})`, filter: inK + outK > 0.05 ? `blur(${6 * inK * inK + 6 * outK * outK}px)` : undefined}}>
            {b.node(t)}
          </AbsoluteFill>
        );
      })}
      <LightWave t={t} at={sc(10).from} />
      {fl.k > 0 && <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #FFFFFF 0%, ${fl.c} 40%, rgba(0,0,0,0) 85%)`, opacity: 0.7 * fl.k * fl.k, mixBlendMode: 'screen'}} />}
      <Particles t={t} n={warm > 0.5 ? 20 : 12} color={warm > 0.5 ? WARM.cream : HOPE.pastel} opacity={0.4} />
      <CinematicOverlay frame={frame} warm={warm * 0.45} vignette={0.55} grain={0.045} black={0} />
      {!hideSubs(t) && <Subtitles t={t} top={subTop(t)} />}
      <FinalQuestion t={t} />
      <Audio src={staticFile(VOICE_FILE)} />
      {music && <Audio src={staticFile(MUSIC_FILE)} volume={musicVol} />}
    </AbsoluteFill>
  );
};
