import React from 'react';
import {Img, staticFile} from 'remotion';
import {io, kf, lerp, out, pr, spr} from './m';
import {CREMA, Defs, Estela, Estrella, F, NARANJA} from './Objetos';
import {CIERRE as T} from './textos';
/** Tarjeta de cierre en tres pliegues. El logo es el archivo original, sin alterar, sobre su mismo negro. */
const NEGRO = '#010101', P1 = 440, P2 = 1160, LADO = 710, ALTO = (LADO * 641) / 640;
const F1: [number, number] = [21.18, 21.5], F2: [number, number] = [22.02, 22.42], F3: [number, number] = [23.0, 23.5];
const FIN = {x: 908, y: 1338};
const estrella = (t: number) => ({x: kf(t, [[20.95, 540], [21.18, 540], [21.5, 930], [22.02, 930], [22.42, 965], [23.0, 965], [23.5, 940], [25.75, 940], [26.2, FIN.x]]), y: kf(t, [[20.95, 330], [21.12, -10], [21.18, 0], [21.5, P1], [22.02, P1], [22.42, P2], [23.0, P2], [23.5, 1700], [24.2, 1640], [25.75, 1640], [26.2, FIN.y]])});
const LUZ = ['#FFE3A0', '#F47C20', '#FFF3D0', '#D9483A', '#8FD0A0'];
const Bordes: React.FC<{t: number}> = ({t}) => {
  const p: [number, number][] = []; for (let i = 0; i < 12; i++) {p.push([45 + i * 90, 40]); p.push([45 + i * 90, 1880]);} for (let i = 1; i < 21; i++) {p.push([40, 40 + i * 87.6]); p.push([1040, 40 + i * 87.6]);}
  const ag = (x: number, y: number, i: number) => {const h = y <= 40 || y >= 1880; return Array.from({length: 7}, (_, j) => {const a = h ? j * 14 - 42 : 0, b = h ? 0 : j * 14 - 42, s = j % 2 ? 1 : -1; return <path key={j} d={`M${x + a} ${y + b}l${h ? 13 : 19 * s} ${h ? 19 * s : 13}`} stroke={(i + j) % 3 ? '#1C5A3E' : '#2E7D56'} strokeWidth={6} strokeLinecap="round" />;});};
  return <g><rect x={40} y={40} width={1000} height={1840} rx={6} fill="none" stroke="#144530" strokeWidth={9} />{p.map(([x, y], i) => <g key={i}>{ag(x, y, i)}</g>)}{p.map(([x, y], i) => {const b = 0.5 + 0.5 * Math.sin(t * 2.6 + i * 2.17); return <g key={i}><circle cx={x} cy={y} r={34} fill="url(#halo)" opacity={0.12 + 0.75 * b} /><circle cx={x} cy={y} r={8.5} fill={LUZ[i % 5]} opacity={0.55 + 0.45 * b} /></g>;})}</g>;
};
export const Tarjeta: React.FC<{t: number}> = ({t}) => {
  if (t < 20.95) return null;
  const a = pr(t, ...F1), b = pr(t, ...F2), c = pr(t, ...F3), quieta = Math.min(t, 26.6), e = estrella(quieta);
  const pliegue = (top: number, h: number, k: number, hijos: React.ReactNode) => k <= 0 ? null : <div style={{position: 'absolute', left: 0, top, width: 1080, height: h, overflow: 'hidden', transformOrigin: '50% 0', transform: k < 1 ? `perspective(2200px) rotateX(${-(1 - k) * 92}deg)` : undefined, backgroundColor: NEGRO}}>{hijos}{k < 1 && <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: (1 - k) * 0.22}} />}{k < 1 && <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 5, background: NARANJA}} />}</div>;
  const bordes = (y: number) => <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: -y}}><Defs /><Bordes t={t} /></svg>;
  const tx = (y: number, s: number, col: string, k: number, txt: string, w = 800): React.ReactNode => <div style={{position: 'absolute', left: 90, width: 900, top: y - s, textAlign: 'center', fontFamily: F, fontWeight: w, fontSize: s, lineHeight: 1.2, color: col, whiteSpace: 'nowrap', opacity: Math.min(1, k * 1.6), transform: `translateY(${(1 - k) * 26}px) scale(${lerp(0.9, 1, k)})`}}>{txt}</div>;
  const s1 = spr(quieta, T.saludoEn[0], 1.5, 9), s2 = spr(quieta, T.saludoEn[1], 1.5, 9);
  return <>
    {pliegue(0, P1, a, <>{bordes(0)}{tx(395, 62, CREMA, pr(t, T.dedicatoriaEn, T.dedicatoriaEn + 0.35, out), T.dedicatoria, 700)}</>)}
    {pliegue(P1, P2 - P1, b, <>{bordes(P1)}<Img src={staticFile('Logo_JC_Capital.jpeg')} style={{position: 'absolute', left: (1080 - LADO) / 2, top: 4, width: LADO, height: ALTO}} /></>)}
    {pliegue(P2, 1920 - P2, c, bordes(P2))}
    {tx(1232, 60, CREMA, pr(t, T.deseamosEn, T.deseamosEn + 0.3, out), T.deseamos, 700)}
    {s1 > 0 && tx(1410, 158, NARANJA, s1, T.saludo[0], 900)}{s2 > 0 && tx(1575, 158, NARANJA, s2, T.saludo[1], 900)}
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}><Defs />{t < 26.7 && <Estela pos={estrella} t={quieta} r={44} dur={0.4} />}<Estrella x={e.x} y={e.y} r={lerp(52, 46, pr(t, 25.75, 26.2))} feliz={t > 21 && (t < 23.6 || t > 25.7)} giro={kf(quieta, [[20.95, 0], [21.5, 360], [22.02, 360], [22.42, 720], [23, 720], [23.5, 1080], [25.75, 1080], [26.2, 1452], [26.45, 1449]])} brillo={0.6} /></svg>
  </>;
};
