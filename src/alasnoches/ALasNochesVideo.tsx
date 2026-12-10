import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {prog} from '../por-esos-ojos/core/anim';
import {CinematicOverlay} from '../colapso/components/CinematicOverlay';
import {Particles} from '../caperuza/components/Particles';
import {LightWave} from '../aquelnap/scenes/Scenes';
import {FinalQuestion, Subtitles} from './components/Text';
import {DURATION, FPS, GARDEN, LAST_WORD, MUSIC, MUSIC_FILE, NIGHT, SCENES, VOICE_FILE, WARM, silenceAt, wordAt} from './data/timeline';
import {S01, S02, S03, S04, S05, S06} from './scenes/PartA';
import {LightLeak, PetalWipe, S07call, S07earbuds, S07hoodie, S07hug, S07photo, S07plans} from './scenes/PartB';
import {Ripple, S08, S09, S10, S11, S12face, S12walk, S13, S14} from './scenes/PartC';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type Block = {from: number; to: number; xf: number; flash?: string; zoom?: boolean; node: (t: number) => React.ReactNode};

const sc = (i: number) => SCENES[i - 1];
// montage beats (scene 7)
const call = wordAt(7, 'extrañas', 1) - 0.15;
const hug = wordAt(7, 'abrazos,') - 0.25;
const intim = wordAt(7, 'intimidad,') - 0.25;
const details = wordAt(7, 'pequeños') - 0.3;
const plans = wordAt(7, 'y', 1) - 0.1;
const faceAt12 = wordAt(12, 'pero') - 0.55;

export const BLOCKS: Block[] = [
  {from: 0, to: sc(2).from, xf: 0.5, node: (t) => <S01 t={t} />},
  {from: sc(2).from, to: sc(3).from, xf: 0.5, flash: NIGHT.violet, node: (t) => <S02 t={t} />},
  {from: sc(3).from, to: sc(4).from, xf: 0.7, flash: GARDEN.halo, node: (t) => <S03 t={t} />},
  {from: sc(4).from, to: sc(5).from, xf: 0.6, zoom: true, node: (t) => <S04 t={t} />},
  {from: sc(5).from, to: sc(6).from, xf: 0.4, node: (t) => <S05 t={t} />},
  {from: sc(6).from, to: sc(7).from, xf: 0.6, zoom: true, node: (t) => <S06 t={t} />},
  {from: sc(7).from, to: call, xf: 0.6, node: (t) => <S07photo t={t} t0={sc(7).from} t1={call} />},
  {from: call, to: hug, xf: 0.35, flash: WARM.gold, node: (t) => <S07call t={t} t0={call} t1={hug} />},
  {from: hug, to: intim, xf: 0.3, node: (t) => <S07hug t={t} t0={hug} t1={intim} />},
  {from: intim, to: details, xf: 0.3, node: (t) => <S07hoodie t={t} t0={intim} t1={details} />},
  {from: details, to: plans, xf: 0.3, flash: WARM.white, node: (t) => <S07earbuds t={t} t0={details} t1={plans} />},
  {from: plans, to: sc(8).from, xf: 0.5, zoom: true, node: (t) => <S07plans t={t} t0={plans} t1={sc(8).from} />},
  {from: sc(8).from, to: sc(9).from, xf: 0.6, zoom: true, node: (t) => <S08 t={t} />},
  {from: sc(9).from, to: sc(10).from, xf: 0.5, flash: '#BFD3FF', node: (t) => <S09 t={t} />},
  {from: sc(10).from, to: sc(11).from, xf: 0.06, node: (t) => <S10 t={t} />},
  {from: sc(11).from, to: sc(12).from, xf: 0.6, node: (t) => <S11 t={t} />},
  {from: sc(12).from, to: faceAt12, xf: 0.7, node: (t) => <S12walk t={t} t1={faceAt12} />},
  {from: faceAt12, to: sc(13).from, xf: 0.6, node: (t) => <S12face t={t} t0={faceAt12} />},
  {from: sc(13).from, to: sc(14).from, xf: 0.5, node: (t) => <S13 t={t} />},
  {from: sc(14).from, to: DURATION, xf: 0.6, node: (t) => <S14 t={t} />},
];

/** Warm memory grade over time. */
const warmAt = (t: number) => {
  const band = (a: number, b: number, e = 0.4) => prog(t, a - e, a + e) * (1 - prog(t, b - e, b + e));
  const alguien = wordAt(6, 'alguien');
  const pero6 = wordAt(6, 'pero');
  return Math.max(band(alguien, pero6 + 0.8), band(call, wordAt(7, 'nunca') + 0.4), band(wordAt(9, 'quiere'), sc(10).from + 1.4), band(sc(13).from, wordAt(13, 'ahora') + 0.6));
};
/** Subtitle line position per moment (keeps clear of faces, phone UI and split seams). */
const subTop = (t: number) => {
  if (t < sc(2).from) return 1560;
  if (t < sc(3).from) return 1440;
  if (t >= call && t < hug) return 905;
  if (t >= sc(8).from && t < sc(9).from) return 1640;
  if (t >= sc(11).from && t < sc(12).from) return 905;
  if (t >= sc(13).from + 2.5 && t < sc(14).from) return 1500;
  return 1370;
};

export const ALasNochesVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const musicVol = (f: number) => {
    const s = f / FPS;
    const duck = Math.min(1, Math.max(0, (silenceAt(s) - 0.12) / 0.45));
    const bed = MUSIC.under + (MUSIC.pause - MUSIC.under) * duck;
    const tail = interpolate(s, [LAST_WORD, LAST_WORD + 0.5], [0, 1], cl);
    return (bed + (MUSIC.tail - bed) * tail) * interpolate(s, [0, 0.3], [0.6, 1], cl) * interpolate(s, [DURATION - 1.0, DURATION], [1, 0], cl);
  };
  const warm = warmAt(t);
  const flashes = BLOCKS.filter((b) => b.flash).map((b) => ({c: b.flash as string, k: Math.max(0, 1 - Math.abs(t - b.from) / 0.35)}));
  const fl = flashes.reduce((a, b) => (b.k > a.k ? b : a), {c: '#fff', k: 0});
  return (
    <AbsoluteFill style={{background: '#070520'}}>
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
      <LightWave t={t} at={sc(2).from} />
      <PetalWipe t={t} at={intim} />
      <LightLeak t={t} at={hug} />
      <LightLeak t={t} at={plans} color={WARM.coral} />
      <Ripple t={t} at={sc(13).from} />
      {fl.k > 0 && <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #FFFFFF 0%, ${fl.c} 40%, rgba(0,0,0,0) 85%)`, opacity: 0.8 * fl.k * fl.k, mixBlendMode: 'screen'}} />}
      <Particles t={t} n={warm > 0.5 ? 24 : 16} color={warm > 0.5 ? WARM.white : NIGHT.cyan} opacity={0.45} />
      <CinematicOverlay frame={frame} warm={warm * 0.4} vignette={0.65} grain={0.05} black={prog(t, DURATION - 0.7, DURATION - 0.03)} />
      <Subtitles t={t} top={subTop(t)} />
      <FinalQuestion t={t} fade={1 - prog(t, DURATION - 0.5, DURATION - 0.03)} />
      <Audio src={staticFile(VOICE_FILE)} />
      <Audio src={staticFile(MUSIC_FILE)} volume={musicVol} />
    </AbsoluteFill>
  );
};
