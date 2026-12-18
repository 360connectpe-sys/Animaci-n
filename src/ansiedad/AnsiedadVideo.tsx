import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {prog} from '../por-esos-ojos/core/anim';
import {CinematicOverlay} from '../colapso/components/CinematicOverlay';
import {Particles} from '../caperuza/components/Particles';
import {Subtitles} from './components/Text';
import {DURATION, FPS, LAST_WORD, MEM, MUSIC, MUSIC_FILE, SCENES, SHOW, VOICE_FILE, silenceAt, wordAt} from './data/timeline';
import {FinalQuestion, S01, S02cafe, S02new, S02street, S03, S04home, S04street, S05, S06, S07, S08, S09, S10, S11, S12, S13} from './scenes/Scenes';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type Block = {from: number; to: number; xf: number; flash?: string; zoom?: boolean; node: (t: number) => React.ReactNode};
const sc = (i: number) => SCENES[i - 1];

const cafe2 = wordAt(2, 'conocer') - 0.15;
const new2 = wordAt(2, 'sonreír') - 0.15;
const home4 = wordAt(4, 'casa') - 0.1;
const doorAt = home4 + 0.5;

export const BLOCKS: Block[] = [
  {from: 0, to: sc(2).from, xf: 0.5, node: (t) => <S01 t={t} />},
  {from: sc(2).from, to: cafe2, xf: 0.4, flash: SHOW.magenta, node: (t) => <S02street t={t} t0={sc(2).from} t1={cafe2} />},
  {from: cafe2, to: new2, xf: 0.3, node: (t) => <S02cafe t={t} t0={cafe2} t1={new2} />},
  {from: new2, to: sc(3).from, xf: 0.3, flash: '#FFFFFF', node: (t) => <S02new t={t} t0={new2} t1={sc(3).from} />},
  {from: sc(3).from, to: sc(4).from, xf: 0.4, node: (t) => <S03 t={t} />},
  {from: sc(4).from, to: home4, xf: 0.6, node: (t) => <S04street t={t} t0={sc(4).from} t1={home4} />},
  {from: home4, to: sc(5).from, xf: 0.4, node: (t) => <S04home t={t} t0={home4} t1={sc(5).from} />},
  {from: sc(5).from, to: sc(6).from, xf: 0.6, node: (t) => <S05 t={t} />},
  {from: sc(6).from, to: sc(7).from, xf: 0.6, node: (t) => <S06 t={t} />},
  {from: sc(7).from, to: sc(8).from, xf: 0.5, node: (t) => <S07 t={t} />},
  {from: sc(8).from, to: sc(9).from, xf: 0.6, node: (t) => <S08 t={t} />},
  {from: sc(9).from, to: sc(10).from, xf: 0.5, node: (t) => <S09 t={t} />},
  {from: sc(10).from, to: sc(11).from, xf: 0.6, node: (t) => <S10 t={t} />},
  {from: sc(11).from, to: sc(12).from, xf: 0.5, node: (t) => <S11 t={t} />},
  {from: sc(12).from, to: sc(13).from, xf: 0.6, node: (t) => <S12 t={t} />},
  {from: sc(13).from, to: DURATION, xf: 0.6, node: (t) => <S13 t={t} />},
];

const band = (t: number, a: number, b: number, e = 0.4) => prog(t, a - e, a + e) * (1 - prog(t, b - e, b + e));
const subTop = (t: number) => {
  if (t >= sc(3).from && t < sc(4).from) return 1360;
  if (t >= sc(5).from && t < sc(6).from) return 1500;
  if (t >= sc(13).from) return 1500;
  return 1420;
};
const hideSubs = (t: number) => t < 0.15 || (t >= sc(1).from && t < 2.9) || (t >= wordAt(12, 'feliz') - 0.2 && t < sc(13).from);

const SFX: [string, number, number][] = [
  ['puerta', doorAt, 0.7],
  ['vibra', wordAt(8, 'volvía') - 0.5, 0.6],
  ['vibra', wordAt(13, 'escribiera') - 0.4, 0.6],
  ['tren', wordAt(10, 'imaginar') - 0.6, 0.45],
];
const AMB: [string, (t: number) => number][] = [
  ['amb_rain', (t) => 0.22 * band(t, sc(4).from, doorAt, 0.3) + 0.12 * band(t, sc(13).from, DURATION)],
  ['amb_city', (t) => 0.07 * band(t, sc(2).from, cafe2) + 0.07 * band(t, wordAt(7, 'salida') - 0.2, wordAt(7, 'abrazo') - 0.3) + 0.05 * band(t, sc(12).from, sc(13).from)],
  ['amb_cafe', (t) => 0.1 * band(t, cafe2, new2, 0.2) + 0.08 * band(t, sc(6).from, sc(7).from) + 0.08 * band(t, sc(7).from, wordAt(7, 'salida') - 0.2)],
];

export const AnsiedadVideo: React.FC<{music?: boolean}> = ({music = false}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const musicVol = (f: number) => {
    const s = f / FPS;
    const duck = Math.min(1, Math.max(0, (silenceAt(s) - 0.12) / 0.45));
    let bed = MUSIC.under + (MUSIC.pause - MUSIC.under) * duck;
    bed = bed + (MUSIC.party - bed) * band(s, 0, sc(4).from) * 0.5;
    bed = bed * (1 - 0.2 * band(s, doorAt, sc(6).from, 0.5));
    const tail = interpolate(s, [LAST_WORD, LAST_WORD + 0.5], [0, 1], cl);
    return (bed + (MUSIC.tail - bed) * tail) * interpolate(s, [DURATION - 1.2, DURATION], [1, 0.3], cl);
  };
  const warm = Math.max(band(t, wordAt(6, 'solamente') - 0.4, wordAt(6, 'ella,') + 0.4) * 0.6, band(t, wordAt(8, 'volvía') + 0.6, wordAt(8, 'prometiste')) * 0.7);
  const flashes = BLOCKS.filter((b) => b.flash).map((b) => ({c: b.flash as string, k: Math.max(0, 1 - Math.abs(t - b.from) / 0.25)}));
  const fl = flashes.reduce((a, b) => (b.k > a.k ? b : a), {c: '#fff', k: 0});
  return (
    <AbsoluteFill style={{background: '#0A0E22'}}>
      {BLOCKS.map((b, i) => {
        const from = i === 0 ? 0 : b.from - b.xf / 2;
        const next = BLOCKS[i + 1];
        const to = next ? b.to + next.xf / 2 : DURATION;
        if (t < from || t >= to) return null;
        const op = i === 0 ? 1 : interpolate(t, [from, from + b.xf], [0, 1], cl);
        const inK = i === 0 ? 0 : 1 - interpolate(t, [from, from + b.xf], [0, 1], cl);
        const outK = next ? interpolate(t, [to - next.xf, to], [0, 1], cl) : 0;
        return (
          <AbsoluteFill key={i} style={{opacity: op, filter: inK + outK > 0.05 ? `blur(${5 * inK * inK + 5 * outK * outK}px)` : undefined}}>
            {b.node(t)}
          </AbsoluteFill>
        );
      })}
      {fl.k > 0 && <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #FFFFFF 0%, ${fl.c} 40%, rgba(0,0,0,0) 85%)`, opacity: 0.5 * fl.k * fl.k, mixBlendMode: 'screen'}} />}
      <Particles t={t} n={warm > 0.4 ? 16 : 8} color={warm > 0.4 ? MEM.cream : SHOW.cyan} opacity={0.3} />
      <CinematicOverlay frame={frame} warm={warm * 0.4} vignette={0.6} grain={0.06} black={0} />
      {!hideSubs(t) && <Subtitles t={t} top={subTop(t)} />}
      <FinalQuestion t={t} />
      <Audio src={staticFile(VOICE_FILE)} />
      {music && <Audio src={staticFile(MUSIC_FILE)} volume={musicVol} />}
      {AMB.map(([f, vol]) => (
        <Audio key={f} src={staticFile(`ansiedad/audio/${f}.wav`)} loop volume={(fr) => Math.min(1, vol(fr / FPS) * (silenceAt(fr / FPS) > 0.2 ? 1 : 0.55))} />
      ))}
      {SFX.map(([f, at, v], i) => (
        <Sequence key={i} from={Math.round(at * FPS)}>
          <Audio src={staticFile(`ansiedad/audio/${f}.wav`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
