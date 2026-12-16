import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {prog} from '../por-esos-ojos/core/anim';
import {CinematicOverlay} from '../colapso/components/CinematicOverlay';
import {Particles} from '../caperuza/components/Particles';
import {Subtitles} from './components/Text';
import {DURATION, FPS, LAST_WORD, LOVE, MUSIC, MUSIC_FILE, NEON, SCENES, VOICE_FILE, silenceAt, wordAt} from './data/timeline';
import {FinalQuestion, S01, S02, S03, S04chat, S04glance, S04neon, S05car, S05hug, S05view, S05walk, S06, S07, S08, S09, S10, S11} from './scenes/Scenes';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type Block = {from: number; to: number; xf: number; flash?: string; zoom?: boolean; node: (t: number) => React.ReactNode};
const sc = (i: number) => SCENES[i - 1];

const glance4 = wordAt(4, 'miradas') - 0.1;
const neon4 = wordAt(4, 'encuentros') - 0.1;
const car5 = wordAt(5, 'aventura') - 0.05;
const view5 = wordAt(5, 'terminó') + 0.4;
const hug5 = wordAt(5, 'sentimientos') - 0.3;

export const BLOCKS: Block[] = [
  {from: 0, to: sc(2).from, xf: 0.5, node: (t) => <S01 t={t} />},
  {from: sc(2).from, to: sc(3).from, xf: 0.5, zoom: true, node: (t) => <S02 t={t} />},
  {from: sc(3).from, to: sc(4).from, xf: 0.6, flash: LOVE.gold, node: (t) => <S03 t={t} />},
  {from: sc(4).from, to: glance4, xf: 0.5, node: (t) => <S04chat t={t} t0={sc(4).from} t1={glance4} />},
  {from: glance4, to: neon4, xf: 0.3, node: (t) => <S04glance t={t} t0={glance4} t1={neon4} />},
  {from: neon4, to: sc(5).from, xf: 0.35, flash: NEON.magenta, node: (t) => <S04neon t={t} t0={neon4} t1={sc(5).from} />},
  {from: sc(5).from, to: car5, xf: 0.4, node: (t) => <S05walk t={t} t0={sc(5).from} t1={car5} />},
  {from: car5, to: view5, xf: 0.3, node: (t) => <S05car t={t} t0={car5} t1={view5} />},
  {from: view5, to: hug5, xf: 0.3, node: (t) => <S05view t={t} t0={view5} t1={hug5} />},
  {from: hug5, to: sc(6).from, xf: 0.3, flash: LOVE.orange, node: (t) => <S05hug t={t} t0={hug5} t1={sc(6).from} />},
  {from: sc(6).from, to: sc(7).from, xf: 0.6, node: (t) => <S06 t={t} />},
  {from: sc(7).from, to: sc(8).from, xf: 0.6, node: (t) => <S07 t={t} />},
  {from: sc(8).from, to: sc(9).from, xf: 0.5, node: (t) => <S08 t={t} />},
  {from: sc(9).from, to: sc(10).from, xf: 0.5, node: (t) => <S09 t={t} />},
  {from: sc(10).from, to: sc(11).from, xf: 0.6, node: (t) => <S10 t={t} />},
  {from: sc(11).from, to: DURATION, xf: 0.6, flash: LOVE.orange, node: (t) => <S11 t={t} />},
];

const band = (t: number, a: number, b: number, e = 0.4) => prog(t, a - e, a + e) * (1 - prog(t, b - e, b + e));
const warmAt = (t: number) => Math.max(band(t, sc(3).from, sc(4).from) * 0.6, band(t, sc(5).from, sc(7).from) * 0.8);
const subTop = (t: number) => {
  if (t >= sc(4).from && t < glance4) return 900;
  if (t >= sc(8).from && t < sc(9).from) return 1640;
  if (t >= sc(2).from && t < sc(3).from) return 1560;
  return 1420;
};
const hideSubs = (t: number) => t < sc(2).from - 0.2 || (t >= wordAt(10, 'refugio') && t < sc(11).from);

export const SanchoVideo: React.FC<{music?: boolean}> = ({music = false}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const musicVol = (f: number) => {
    const s = f / FPS;
    const duck = Math.min(1, Math.max(0, (silenceAt(s) - 0.12) / 0.45));
    let bed = MUSIC.under + (MUSIC.pause - MUSIC.under) * duck;
    bed = bed + (MUSIC.card - bed) * band(s, sc(2).from, sc(2).to, 0.3) * 0.6;
    bed = bed * (1 - 0.25 * band(s, sc(9).from, sc(11).from, 0.5));
    bed = bed + (MUSIC.pause - bed) * 0.4 * band(s, sc(5).from, sc(6).to, 0.4);
    const tail = interpolate(s, [LAST_WORD, LAST_WORD + 0.4], [0, 1], cl);
    return (bed + (MUSIC.tail - bed) * tail) * interpolate(s, [DURATION - 0.6, DURATION], [1, 0.4], cl);
  };
  const warm = warmAt(t);
  const flashes = BLOCKS.filter((b) => b.flash).map((b) => ({c: b.flash as string, k: Math.max(0, 1 - Math.abs(t - b.from) / 0.3)}));
  const fl = flashes.reduce((a, b) => (b.k > a.k ? b : a), {c: '#fff', k: 0});
  return (
    <AbsoluteFill style={{background: '#0E0A26'}}>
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
          <AbsoluteFill key={i} style={{opacity: op, transform: `scale(${1 + 0.05 * z * inK * inK + 0.06 * z * outK * outK})`, filter: inK + outK > 0.05 ? `blur(${5 * inK * inK + 5 * outK * outK}px)` : undefined}}>
            {b.node(t)}
          </AbsoluteFill>
        );
      })}
      {fl.k > 0 && <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #FFFFFF 0%, ${fl.c} 40%, rgba(0,0,0,0) 85%)`, opacity: 0.5 * fl.k * fl.k, mixBlendMode: 'screen'}} />}
      <Particles t={t} n={warm > 0.5 ? 18 : 10} color={warm > 0.5 ? '#FFF1D6' : NEON.cyan} opacity={0.35} />
      <CinematicOverlay frame={frame} warm={warm * 0.4} vignette={0.55} grain={0.04} black={0} />
      {!hideSubs(t) && <Subtitles t={t} top={subTop(t)} />}
      <FinalQuestion t={t} />
      <Audio src={staticFile(VOICE_FILE)} />
      {music && <Audio src={staticFile(MUSIC_FILE)} volume={musicVol} />}
    </AbsoluteFill>
  );
};
