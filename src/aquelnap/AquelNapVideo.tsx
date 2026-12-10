import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {prog} from '../por-esos-ojos/core/anim';
import {CinematicOverlay} from '../colapso/components/CinematicOverlay';
import {Particles} from '../caperuza/components/Particles';
import {FinalQuestion, Subtitles} from './components/Text';
import {COSMOS, DURATION, FPS, LAST_WORD, MEMORY, MUSIC, MUSIC_FILE, PRESENT, SCENES, VOICE_FILE, silenceAt, wordAt} from './data/timeline';
import {LightWave, S01, S02, S03, S04away, S04hands, S05, S05stars, S06backhug, S06kiss, S06sand, S06smile, S06walk, S07, S08, S09, S09window, WaveWipe} from './scenes/Scenes';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type Block = {from: number; to: number; xf: number; flash?: string; node: (t: number) => React.ReactNode};

const sin = wordAt(4, 'sin');
const handsEnd = wordAt(4, 'extrañarla') + 0.05;
const starsAt = wordAt(5, 'con') - 0.25;
const abrazos = wordAt(6, 'otros', 1) - 0.08;
const historia = wordAt(6, 'ni') - 0.08;
const simplemente = wordAt(6, 'simplemente') - 0.1;
const ella = wordAt(6, 'ser') - 0.05;
const window9 = SCENES[8].from;
const rise = window9 + 1.1;

export const BLOCKS: Block[] = [
  {from: 0, to: SCENES[1].from, xf: 0.5, node: (t) => <S01 t={t} />},
  {from: SCENES[1].from, to: SCENES[2].from, xf: 0.5, node: (t) => <S02 t={t} />},
  {from: SCENES[2].from, to: sin, xf: 0.6, flash: MEMORY.gold, node: (t) => <S03 t={t} />},
  {from: sin, to: handsEnd, xf: 0.4, node: (t) => <S04hands t={t} t0={sin} t1={handsEnd} />},
  {from: handsEnd, to: SCENES[4].from, xf: 0.4, node: (t) => <S04away t={t} t0={handsEnd} />},
  {from: SCENES[4].from, to: starsAt, xf: 0.6, node: (t) => <S05 t={t} />},
  {from: starsAt, to: SCENES[5].from, xf: 0.6, node: (t) => <S05stars t={t} t0={starsAt} t1={SCENES[5].from} />},
  {from: SCENES[5].from, to: abrazos, xf: 0.4, flash: '#FFF2D8', node: (t) => <S06walk t={t} t0={SCENES[5].from} />},
  {from: abrazos, to: historia, xf: 0.3, node: (t) => <S06backhug t={t} t0={abrazos} />},
  {from: historia, to: simplemente, xf: 0.3, flash: MEMORY.gold, node: (t) => <S06sand t={t} t0={historia} lean={historia + 0.9} />},
  {from: simplemente, to: ella, xf: 0.3, flash: MEMORY.sunset, node: (t) => <S06kiss t={t} t0={simplemente} />},
  {from: ella, to: SCENES[6].from, xf: 0.3, flash: MEMORY.gold, node: (t) => <S06smile t={t} t0={ella} />},
  {from: SCENES[6].from, to: SCENES[7].from, xf: 0.6, flash: COSMOS.star, node: (t) => <S07 t={t} />},
  {from: SCENES[7].from, to: window9, xf: 0.6, flash: '#FFFFFF', node: (t) => <S08 t={t} />},
  {from: window9, to: rise, xf: 0.5, node: (t) => <S09window t={t} t0={window9} />},
  {from: rise, to: DURATION, xf: 0.7, node: (t) => <S09 t={t} end={DURATION} />},
];
const MEM: [number, number] = [SCENES[2].from, SCENES[4].from];
const BEACH: [number, number] = [SCENES[5].from, SCENES[6].from];

export const AquelNapVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const musicVol = (f: number) => {
    const s = f / FPS;
    const duck = Math.min(1, Math.max(0, (silenceAt(s) - 0.12) / 0.45));
    const bed = MUSIC.under + (MUSIC.pause - MUSIC.under) * duck;
    const tail = interpolate(s, [LAST_WORD, LAST_WORD + 0.6], [0, 1], cl);
    return (bed + (MUSIC.tail - bed) * tail) * interpolate(s, [0, 0.3], [0.6, 1], cl) * interpolate(s, [DURATION - 1.4, DURATION], [1, 0], cl);
  };
  const warm = Math.max(prog(t, MEM[0] - 0.3, MEM[0] + 0.3) * (1 - prog(t, MEM[1] - 0.4, MEM[1] + 0.4)), prog(t, BEACH[0] - 0.3, BEACH[0]) * (1 - prog(t, BEACH[1] - 0.3, BEACH[1] + 0.2)));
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
        return (
          <AbsoluteFill key={i} style={{opacity: op, transform: `scale(${1 + 0.06 * inK * inK + 0.08 * outK * outK})`, filter: inK + outK > 0.05 ? `blur(${6 * inK * inK + 6 * outK * outK}px)` : undefined}}>
            {b.node(t)}
          </AbsoluteFill>
        );
      })}
      <LightWave t={t} at={SCENES[1].from} />
      <WaveWipe t={t} at={abrazos} />
      {fl.k > 0 && <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #FFFFFF 0%, ${fl.c} 40%, rgba(0,0,0,0) 85%)`, opacity: 0.85 * fl.k * fl.k, mixBlendMode: 'screen'}} />}
      <Particles t={t} n={warm > 0.5 ? 24 : 18} color={warm > 0.5 ? MEMORY.warmWhite : PRESENT.turquoise} opacity={0.5} />
      <CinematicOverlay frame={frame} warm={warm * 0.45} vignette={0.7} grain={0.05} black={prog(t, DURATION - 0.9, DURATION - 0.05)} />
      <Subtitles t={t} top={t > SCENES[1].from + 0.9 && t < SCENES[2].from ? 1440 : 1370} />
      <FinalQuestion t={t} fade={1 - prog(t, DURATION - 0.6, DURATION - 0.05)} />
      <Audio src={staticFile(VOICE_FILE)} />
      <Audio src={staticFile(MUSIC_FILE)} volume={musicVol} />
    </AbsoluteFill>
  );
};
