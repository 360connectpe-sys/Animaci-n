import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {prog} from '../por-esos-ojos/core/anim';
import {CinematicOverlay} from '../colapso/components/CinematicOverlay';
import {Particles} from '../caperuza/components/Particles';
import {Brand, FinalText, IntroHeader, Subtitles} from './components/Overlays';
import {DURATION, FPS, LAST_WORD, MUSIC, MUSIC_FILE, SCENES, VOICE_FILE, silenceAt, wordAt} from './data/timeline';
import {S01, S02, S03, S04, S05car, S05hands, S05kiss, S05park, S06, S07face, S07phone, S08, S09, S10} from './scenes/Scenes';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const MEMORY: [number, number] = [SCENES[3].from, SCENES[5].from];

type Block = {from: number; to: number; xf: number; flash?: number; node: (t: number) => React.ReactNode};
const risas = wordAt(5, 'las') - 0.06;
const compl = wordAt(5, 'complicidad') - 0.1;
const solamente = wordAt(5, 'solamente') - 0.15;
const phoneEnd = wordAt(7, 'lo') - 0.1;
const BLOCKS: Block[] = [
  {from: 0, to: SCENES[1].from, xf: 0.5, node: (t) => <S01 t={t} />},
  {from: SCENES[1].from, to: SCENES[2].from, xf: 0.5, node: (t) => <S02 t={t} />},
  {from: SCENES[2].from, to: SCENES[3].from, xf: 0.15, node: (t) => <S03 t={t} />},
  {from: SCENES[3].from, to: SCENES[4].from, xf: 0.45, flash: 1, node: (t) => <S04 t={t} />},
  {from: SCENES[4].from, to: risas, xf: 0.3, flash: 0.45, node: (t) => <S05kiss t={t} t0={SCENES[4].from} />},
  {from: risas, to: compl, xf: 0.3, flash: 0.45, node: (t) => <S05car t={t} t0={risas} />},
  {from: compl, to: solamente, xf: 0.3, flash: 0.45, node: (t) => <S05hands t={t} t0={compl} />},
  {from: solamente, to: SCENES[5].from, xf: 0.3, flash: 0.45, node: (t) => <S05park t={t} t0={solamente} lean={wordAt(5, 'entre')} />},
  {from: SCENES[5].from, to: SCENES[6].from, xf: 0.5, node: (t) => <S06 t={t} />},
  {from: SCENES[6].from, to: phoneEnd, xf: 0.5, node: (t) => <S07phone t={t} t0={SCENES[6].from} />},
  {from: phoneEnd, to: SCENES[7].from, xf: 0.4, node: (t) => <S07face t={t} t0={phoneEnd} />},
  {from: SCENES[7].from, to: SCENES[8].from, xf: 0.5, node: (t) => <S08 t={t} />},
  {from: SCENES[8].from, to: SCENES[9].from, xf: 0.6, node: (t) => <S09 t={t} />},
  {from: SCENES[9].from, to: DURATION, xf: 0.8, node: (t) => <S10 t={t} end={DURATION} />},
];

export const LaCancionVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const musicVol = (f: number) => {
    const s = f / FPS;
    const duck = Math.min(1, Math.max(0, (silenceAt(s) - 0.12) / 0.45));
    const bed = MUSIC.under + (MUSIC.pause - MUSIC.under) * duck;
    const tail = interpolate(s, [LAST_WORD, LAST_WORD + 0.6], [0, 1], cl);
    const v = bed + (MUSIC.tail - bed) * tail;
    return v * interpolate(s, [0, 0.4], [0.5, 1], cl) * interpolate(s, [DURATION - 1.3, DURATION], [1, 0], cl);
  };
  const memory = prog(t, MEMORY[0] - 0.4, MEMORY[0] + 0.2) * (1 - prog(t, MEMORY[1] - 0.2, MEMORY[1] + 1.5));
  const flash = BLOCKS.reduce((a, b) => (b.flash ? Math.max(a, b.flash * Math.max(0, 1 - Math.abs(t - b.from) / (b.flash > 0.9 ? 0.45 : 0.25))) : a), 0);
  return (
    <AbsoluteFill style={{background: '#05070D'}}>
      {BLOCKS.map((b, i) => {
        const from = i === 0 ? 0 : b.from - b.xf / 2;
        const next = BLOCKS[i + 1];
        const to = next ? b.to + next.xf / 2 : DURATION;
        if (t < from || t >= to) return null;
        const op = i === 0 ? 1 : interpolate(t, [from, from + b.xf], [0, 1], cl);
        const inK = i === 0 ? 0 : 1 - interpolate(t, [from, from + b.xf], [0, 1], cl);
        return (
          <AbsoluteFill key={i} style={{opacity: op, transform: `scale(${1 + 0.05 * inK * inK})`}}>
            {b.node(t)}
          </AbsoluteFill>
        );
      })}
      {flash > 0 && <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #FFF1D6 0%, rgba(244,216,172,0.75) 45%, rgba(233,184,114,0) 85%)', opacity: flash, mixBlendMode: 'screen'}} />}
      <Particles t={t} n={memory > 0.5 ? 22 : 14} color={memory > 0.5 ? '#F4D8AC' : '#9BB8E0'} opacity={0.45} />
      <CinematicOverlay frame={frame} warm={memory * 0.7} cold={(1 - memory) * 0.25} vignette={0.8} grain={0.06} black={prog(t, DURATION - 1.0, DURATION - 0.05)} />
      <IntroHeader t={t} out={prog(t, SCENES[1].from - 0.6, SCENES[1].from + 0.1)} />
      <Brand opacity={1 - prog(t, DURATION - 1.0, DURATION - 0.2)} />
      {t < SCENES[9].from && <Subtitles t={t} />}
      <FinalText t={t} fade={1 - prog(t, DURATION - 0.7, DURATION - 0.05)} />
      <Audio src={staticFile(VOICE_FILE)} />
      <Audio src={staticFile(MUSIC_FILE)} volume={musicVol} />
      <Sequence from={Math.round(SCENES[8].from * FPS)}>
        <Audio src={staticFile('lacancion/audio/viento.m4a')} volume={(f) => 0.22 * interpolate(f / FPS, [0, 1.5], [0, 1], cl)} />
      </Sequence>
    </AbsoluteFill>
  );
};
