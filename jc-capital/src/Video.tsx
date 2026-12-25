import React from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Escena} from './Escena';
import {Grupo} from './Grupo';
import {Defs, F} from './Objetos';
import {Tarjeta} from './Tarjeta';
import {SUBTITULOS} from './textos';
import {pr} from './m';
const espera = typeof document === 'undefined' ? null : delayRender('fuente');
if (espera !== null) new FontFace(F, `url(${staticFile('fuentes/montserrat-latin-wght-normal.woff2')}) format("woff2")`, {weight: '100 900'}).load().then((f) => {(document as any).fonts.add(f); continueRender(espera);});
const Subtitulo: React.FC<{t: number}> = ({t}) => {
  const s = SUBTITULOS.find((q) => t >= q.de - 1e-6 && t < q.a);
  if (!s) return null;
  const k = Math.min(1, pr(t, s.de - 0.04, s.de + 0.1) + 0.35);
  return <div style={{position: 'absolute', left: 90, right: 90, bottom: 232, display: 'flex', justifyContent: 'center', opacity: k}}><div style={{background: 'rgba(8,10,26,.74)', borderRadius: 24, padding: '16px 34px 20px', color: '#FFF3DD', fontFamily: F, fontWeight: 700, fontSize: 48, lineHeight: 1.22, textAlign: 'center', whiteSpace: 'nowrap'}}>{s.lineas.map((l) => <div key={l}>{l}</div>)}</div></div>;
};
export const Video: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <AbsoluteFill style={{backgroundColor: '#010101', overflow: 'hidden'}}>
      <Audio src={staticFile('JC_Capital.wav')} />
      {t < 23.5 && <svg viewBox="0 0 1080 1920" width={1080} height={1920}><Defs />{t < 19.95 ? <Escena t={t} /> : <Grupo t={t} />}</svg>}
      <Tarjeta t={t} /><Subtitulo t={t} />
    </AbsoluteFill>
  );
};
