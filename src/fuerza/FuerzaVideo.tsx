import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {prog} from '../por-esos-ojos/core/anim';
import {CinematicOverlay} from '../colapso/components/CinematicOverlay';
import {Particles} from '../caperuza/components/Particles';
import {LightWave} from '../aquelnap/scenes/Scenes';
import {Subtitles} from './components/Text';
import {DURATION, FPS, FREE, LAST_WORD, MUSIC, MUSIC_FILE, PARTY, ROMANCE, SCENES, VOICE_FILE, silenceAt, wordAt} from './data/timeline';
import {S01, S02, S03, S04, S05bar, S05car, S05concert, S05walk, S06} from './scenes/PartA';
import {S07, S08, S09beach, S09cafe, S09meet, S10cafe, S10gym, S10view, S10walk, S11} from './scenes/PartB';
import {S12, S13, S14, S15} from './scenes/PartC';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type Block = {from: number; to: number; xf: number; flash?: string; zoom?: boolean; node: (t: number) => React.ReactNode};
const sc = (i: number) => SCENES[i - 1];

// montage beats, all taken from the voice
const bar = wordAt(5, 'conoces') - 0.15;
const concert = wordAt(5, 'disfrutas') - 0.15;
const walk = wordAt(5, 'y') - 0.1;
const cafe9 = wordAt(9, 'que', 1) - 0.15;
const beach9 = wordAt(9, 'y') - 0.05;
const walk10 = wordAt(10, 'prefieres') - 0.15;
const cafe10 = wordAt(10, 'y') - 0.1;
const view10 = wordAt(10, 'sino') - 0.15;
const felicidad = wordAt(10, 'felicidad');

export const BLOCKS: Block[] = [
  {from: 0, to: sc(2).from, xf: 0.5, node: (t) => <S01 t={t} />},
  {from: sc(2).from, to: sc(3).from, xf: 0.45, flash: ROMANCE.yellow, node: (t) => <S02 t={t} />},
  {from: sc(3).from, to: sc(4).from, xf: 0.7, flash: ROMANCE.orange, node: (t) => <S03 t={t} />},
  {from: sc(4).from, to: sc(5).from, xf: 0.6, zoom: true, node: (t) => <S04 t={t} />},
  {from: sc(5).from, to: bar, xf: 0.4, flash: PARTY.fuchsia, node: (t) => <S05car t={t} t0={sc(5).from} t1={bar} />},
  {from: bar, to: concert, xf: 0.25, node: (t) => <S05bar t={t} t0={bar} t1={concert} />},
  {from: concert, to: walk, xf: 0.25, flash: PARTY.cyan, node: (t) => <S05concert t={t} t0={concert} t1={walk} />},
  {from: walk, to: sc(6).from, xf: 0.3, node: (t) => <S05walk t={t} t0={walk} t1={sc(6).from} />},
  {from: sc(6).from, to: sc(7).from, xf: 0.6, zoom: true, node: (t) => <S06 t={t} />},
  {from: sc(7).from, to: sc(8).from, xf: 0.5, flash: PARTY.violet, node: (t) => <S07 t={t} />},
  {from: sc(8).from, to: sc(9).from, xf: 0.35, node: (t) => <S08 t={t} />},
  {from: sc(9).from, to: cafe9, xf: 0.6, flash: ROMANCE.yellow, node: (t) => <S09meet t={t} t0={sc(9).from} t1={cafe9} />},
  {from: cafe9, to: beach9, xf: 0.35, node: (t) => <S09cafe t={t} t0={cafe9} t1={beach9} />},
  {from: beach9, to: sc(10).from, xf: 0.35, flash: ROMANCE.orange, node: (t) => <S09beach t={t} t0={beach9} t1={sc(10).from} />},
  {from: sc(10).from, to: walk10, xf: 0.5, flash: '#FFFFFF', node: (t) => <S10gym t={t} t0={sc(10).from} t1={walk10} />},
  {from: walk10, to: cafe10, xf: 0.3, node: (t) => <S10walk t={t} t0={walk10} t1={cafe10} />},
  {from: cafe10, to: view10, xf: 0.3, node: (t) => <S10cafe t={t} t0={cafe10} t1={view10} />},
  {from: view10, to: sc(11).from, xf: 0.35, flash: FREE.gold, node: (t) => <S10view t={t} t0={view10} t1={sc(11).from} felicidad={felicidad} />},
  {from: sc(11).from, to: sc(12).from, xf: 0.6, zoom: true, node: (t) => <S11 t={t} />},
  {from: sc(12).from, to: sc(13).from, xf: 0.7, node: (t) => <S12 t={t} />},
  {from: sc(13).from, to: sc(14).from, xf: 0.6, flash: FREE.dawn, node: (t) => <S13 t={t} />},
  {from: sc(14).from, to: sc(15).from, xf: 0.4, node: (t) => <S14 t={t} />},
  {from: sc(15).from, to: DURATION, xf: 0.5, zoom: true, node: (t) => <S15 t={t} />},
];

/** Warm grade for memories and the imagined person. */
const warmAt = (t: number) => {
  const band = (a: number, b: number, e = 0.4) => prog(t, a - e, a + e) * (1 - prog(t, b - e, b + e));
  return Math.max(band(wordAt(1, 'solo') - 0.2, sc(2).from), band(sc(3).from, wordAt(3, 'cambia') + 0.5) * 0.6, band(sc(9).from, sc(10).from), band(wordAt(14, 'prefieren'), DURATION) * 0.5);
};
/** Subtitle line position per moment. */
const subTop = (t: number) => {
  if (t < sc(2).from) return 1480;
  if (t < sc(3).from) return 1540;
  if (t >= sc(5).from && t < bar) return 1250;
  return 1400;
};

export const FuerzaVideo: React.FC<{music?: boolean}> = ({music = false}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const musicVol = (f: number) => {
    const s = f / FPS;
    const duck = Math.min(1, Math.max(0, (silenceAt(s) - 0.12) / 0.45));
    const bed = MUSIC.under + (MUSIC.pause - MUSIC.under) * duck;
    const tail = interpolate(s, [LAST_WORD, LAST_WORD + 0.6], [0, 1], cl);
    return (bed + (MUSIC.tail - bed) * tail) * interpolate(s, [0, 1.2], [0, 1], cl) * interpolate(s, [DURATION - 1.8, DURATION], [1, 0], cl);
  };
  const warm = warmAt(t);
  const flashes = BLOCKS.filter((b) => b.flash).map((b) => ({c: b.flash as string, k: Math.max(0, 1 - Math.abs(t - b.from) / 0.3)}));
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
      <LightWave t={t} at={sc(4).from} />
      <LightWave t={t} at={sc(11).from} />
      {fl.k > 0 && <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #FFFFFF 0%, ${fl.c} 40%, rgba(0,0,0,0) 85%)`, opacity: 0.75 * fl.k * fl.k, mixBlendMode: 'screen'}} />}
      <Particles t={t} n={warm > 0.5 ? 22 : 12} color={warm > 0.5 ? ROMANCE.cream : PARTY.cyan} opacity={0.4} />
      <CinematicOverlay frame={frame} warm={warm * 0.45} vignette={0.55} grain={0.045} black={0} />
      <Subtitles t={t} top={subTop(t)} />
      <Audio src={staticFile(VOICE_FILE)} />
      {music && <Audio src={staticFile(MUSIC_FILE)} volume={musicVol} />}
    </AbsoluteFill>
  );
};
