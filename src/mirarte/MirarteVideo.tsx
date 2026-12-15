import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {interpolate} from 'remotion';
import {prog} from '../por-esos-ojos/core/anim';
import {CinematicOverlay} from '../colapso/components/CinematicOverlay';
import {Particles} from '../caperuza/components/Particles';
import {Subtitles} from './components/Text';
import {BED_FILE, DURATION, FPS, FRAG, FRAG_AUDIO, LOVE, MEET, SCENES, VOICE_FILE, silenceAt, wordAt} from './data/timeline';
import {S01, S02, S03, S04bench, S04cafe, S04photo, S04rain, S05, S06desk, S06friends, S06her, S06street, S06walk, S07} from './scenes/PartA';
import {FinalQuestion, FragmentLyrics, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17} from './scenes/PartB';
import {GoldenHug} from './scenes/common';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type Block = {from: number; to: number; xf: number; flash?: string; zoom?: boolean; node: (t: number) => React.ReactNode};
const sc = (i: number) => SCENES[i - 1];

// beats taken from the voice
const rain4 = wordAt(4, 'compartieron') - 0.1;
const photo4 = wordAt(4, 'abrazos') - 0.15;
const bench4 = wordAt(4, 'promesas') - 0.1;
const hug4 = wordAt(4, 'eternas.') - 0.15;
const desk6 = wordAt(6, 'tiempo,') + 0.4;
const her6 = wordAt(6, 'hasta') + 0.4;
const friends6 = wordAt(6, 'esperaba,') - 0.1;
const street6 = wordAt(6, 'volvió') - 0.2;

export const BLOCKS: Block[] = [
  {from: 0, to: sc(2).from, xf: 0.5, node: (t) => <S01 t={t} />},
  {from: sc(2).from, to: sc(3).from, xf: 0.6, zoom: true, node: (t) => <S02 t={t} />},
  {from: sc(3).from, to: sc(4).from, xf: 0.2, node: (t) => <S03 t={t} />},
  {from: sc(4).from, to: rain4, xf: 0.45, flash: LOVE.gold, node: (t) => <S04cafe t={t} t0={sc(4).from} t1={rain4} />},
  {from: rain4, to: photo4, xf: 0.3, node: (t) => <S04rain t={t} t0={rain4} t1={photo4} />},
  {from: photo4, to: bench4, xf: 0.3, node: (t) => <S04photo t={t} t0={photo4} t1={bench4} />},
  {from: bench4, to: hug4, xf: 0.3, node: (t) => <S04bench t={t} t0={bench4} t1={hug4} />},
  {from: hug4, to: sc(5).from, xf: 0.35, node: (t) => <GoldenHug t={t} hug={prog(t, hug4, hug4 + 0.5)} />},
  {from: sc(5).from, to: sc(6).from, xf: 0.8, node: (t) => <S05 t={t} />},
  {from: sc(6).from, to: desk6, xf: 0.6, node: (t) => <S06walk t={t} t0={sc(6).from} t1={desk6} />},
  {from: desk6, to: her6, xf: 0.3, node: (t) => <S06desk t={t} t0={desk6} t1={her6} />},
  {from: her6, to: friends6, xf: 0.3, node: (t) => <S06her t={t} t0={her6} t1={friends6} />},
  {from: friends6, to: street6, xf: 0.3, node: (t) => <S06friends t={t} t0={friends6} t1={street6} />},
  {from: street6, to: sc(7).from, xf: 0.4, node: (t) => <S06street t={t} t0={street6} t1={sc(7).from} />},
  {from: sc(7).from, to: FRAG.from, xf: 0.3, node: (t) => <S07 t={t} />},
  {from: FRAG.from, to: FRAG.to, xf: 0.3, node: (t) => <S08 t={t} />},
  {from: sc(9).from, to: sc(10).from, xf: 0.5, node: (t) => <S09 t={t} />},
  {from: sc(10).from, to: sc(11).from, xf: 0.6, node: (t) => <S10 t={t} />},
  {from: sc(11).from, to: sc(12).from, xf: 0.4, node: (t) => <S11 t={t} />},
  {from: sc(12).from, to: sc(13).from, xf: 0.5, node: (t) => <S12 t={t} />},
  {from: sc(13).from, to: sc(14).from, xf: 0.4, node: (t) => <S13 t={t} />},
  {from: sc(14).from, to: sc(15).from, xf: 0.5, node: (t) => <S14 t={t} />},
  {from: sc(15).from, to: sc(16).from, xf: 0.5, node: (t) => <S15 t={t} />},
  {from: sc(16).from, to: sc(17).from, xf: 0.6, node: (t) => <S16 t={t} />},
  {from: sc(17).from, to: DURATION, xf: 0.5, node: (t) => <S17 t={t} />},
];

const band = (t: number, a: number, b: number, e = 0.4) => prog(t, a - e, a + e) * (1 - prog(t, b - e, b + e));
const warmAt = (t: number) => Math.max(band(t, sc(2).from, sc(5).from), band(t, FRAG.from + 2, FRAG.to - 0.8) * 0.8, band(t, wordAt(9, 'chico') - 0.3, wordAt(9, 'primera')) * 0.8);
const subTop = (t: number) => {
  if (t < sc(2).from) return 1520;
  if (t < sc(3).from) return 1470;
  if (t >= sc(12).from && t < sc(12).to - 0.3) return 1640;
  return 1400;
};
const hideSubs = (t: number) => t >= sc(15).from + 0.55 && t < sc(16).from;

/** Discreet ambience (generated noise beds), ducked under the voice, silent during the fragment. */
const AMB: [string, (t: number) => number][] = [
  ['amb_city', (t) => 0.1 * band(t, 0, sc(2).from) * (1 - 0.7 * prog(t, wordAt(1, 'ojos') - 0.3, wordAt(1, 'ojos') + 0.6)) + 0.07 * band(t, street6, FRAG.from) * (1 - 0.6 * prog(t, sc(7).from, sc(7).from + 1)) + 0.03 * band(t, sc(9).from, sc(10).from) + 0.07 * band(t, sc(10).from, wordAt(10, 'quería', 1) - 0.3) + 0.08 * band(t, sc(16).from, DURATION)],
  ['amb_rain', (t) => 0.3 * band(t, rain4, photo4, 0.2)],
  ['amb_cafe', (t) => 0.12 * band(t, sc(4).from, rain4, 0.2) + 0.1 * band(t, friends6, street6, 0.2) + 0.06 * band(t, wordAt(10, 'quería', 1) - 0.3, sc(16).from)],
  ['amb_wind', (t) => 0.09 * band(t, sc(2).to - 0.5, sc(4).from) + 0.08 * band(t, bench4, sc(6).from)],
];

export const MirarteVideo: React.FC<{music?: boolean}> = ({music = false}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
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
      {fl.k > 0 && <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #FFFFFF 0%, ${fl.c} 40%, rgba(0,0,0,0) 85%)`, opacity: 0.55 * fl.k * fl.k, mixBlendMode: 'screen'}} />}
      <Particles t={t} n={warm > 0.5 ? 18 : 10} color={warm > 0.5 ? '#FFF1D6' : MEET.gold} opacity={0.35} />
      <CinematicOverlay frame={frame} warm={warm * 0.45} vignette={0.55} grain={0.04} black={0} />
      {!hideSubs(t) && <Subtitles t={t} top={subTop(t)} />}
      <FragmentLyrics t={t} />
      <FinalQuestion t={t} />
      <Audio src={staticFile(VOICE_FILE)} />
      {music && (
        <Audio
          src={staticFile(BED_FILE)}
          volume={(fr) => {
            const s = fr / FPS;
            const frag = prog(s, FRAG_AUDIO - 0.6, FRAG_AUDIO) * (1 - prog(s, FRAG.to - 0.6, FRAG.to + 0.2));
            const bed = silenceAt(s) > 0.25 ? 0.16 : 0.09;
            const end = 1 - prog(s, DURATION - 1.5, DURATION);
            return (bed + (0.85 - bed) * frag) * end;
          }}
        />
      )}
      {AMB.map(([f, vol]) => (
        <Audio key={f} src={staticFile(`mirarte/audio/${f}.wav`)} loop volume={(fr) => {
          const s = fr / FPS;
          const duck = silenceAt(s) > 0.2 ? 1 : 0.55;
          return Math.min(1, vol(s) * duck);
        }} />
      ))}
    </AbsoluteFill>
  );
};
