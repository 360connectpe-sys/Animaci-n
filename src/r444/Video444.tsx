import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CinematicOverlay} from '../colapso/components/CinematicOverlay';
import {Clouds, Player, Words} from './components/Player';
import {sm} from './components/flat';
import {CUTS, SONG, SceneId} from './data/timeline';
import {Arte, Calle, Cambio, Cierre, Contraste, Darlo, Espera, Estilo, Fiesta, Lejos, Mirada, Ojos, Puente} from './scenes/Scenes';

const MAP: Record<SceneId, React.FC<{t: number}>> = {calle: Calle, estilo: Estilo, mirada: Mirada, arte: Arte, fiesta: Fiesta, puente: Puente, espera: Espera, contraste: Contraste, darlo: Darlo, ojos: Ojos, cambio: Cambio, lejos: Lejos, cierre: Cierre};
/** Soft dissolves only where the feeling melts into the next one; everything else cuts on the beat. */
const XF: Partial<Record<SceneId, number>> = {espera: 0.35, contraste: 0.3, darlo: 0.3, ojos: 0.45, cambio: 0.4};
/** 0 = framed inside the player, 1 = picture fills the phone. */
export const openness = (t: number) => Math.max(1 - sm(t, 0.35, 1.0), sm(t, 13.2, 13.8) * (1 - sm(t, 14.8, 15.2)), sm(t, 36.4, 37.3) * (1 - sm(t, 42.6, 43.1)), sm(t, 43.9, 44.4));

export const Video444: React.FC<{music?: boolean}> = ({music = true}) => {
  const {fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const e = openness(t);
  const top = 292 * (1 - e);
  const bot = (1920 - 1556) * (1 - e);
  return (
    <AbsoluteFill style={{background: '#07060E'}}>
      {e < 1 && <Clouds t={t} />}
      <AbsoluteFill style={{clipPath: `inset(${top}px ${22 * (1 - e)}px ${bot}px ${22 * (1 - e)}px round ${40 * (1 - e)}px)`}}>
        {CUTS.map((c, i) => {
          const x = XF[c.id] ?? 0;
          const nx = CUTS[i + 1] ? XF[CUTS[i + 1].id] ?? 0 : 0;
          const from = c.from - x / 2;
          const to = (CUTS[i + 1]?.from ?? 99) + nx / 2;
          if (t < from || t >= to) return null;
          const N = MAP[c.id];
          return <AbsoluteFill key={c.id} style={{opacity: x ? sm(t, from, from + x) : 1}}><N t={t} /></AbsoluteFill>;
        })}
        <CinematicOverlay frame={Math.floor(t * 24)} vignette={0.4} grain={0.05} />
      </AbsoluteFill>
      {e < 0.99 && <div style={{position: 'absolute', top, bottom: bot, left: 22 * (1 - e), right: 22 * (1 - e), borderRadius: 40 * (1 - e), border: `2px solid rgba(255,243,232,${0.22 * (1 - e)})`}} />}
      <Player t={t} k={Math.max(0, 1 - e * 3.2)} />
      <Words t={t} />
      {music && <Audio src={staticFile(SONG.file)} />}
    </AbsoluteFill>
  );
};
