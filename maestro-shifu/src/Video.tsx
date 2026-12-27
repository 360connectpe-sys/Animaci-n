import React from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp, kf, mix, out, pr, spr} from './m';
import {FASE, camara, enMano, golpe, luzCel, pose} from './Actuacion';
import {Capa, Defs, Fondo, Losa, Rayos, Taburete} from './Fondo';
import {INK, Shifu, TURQ} from './Shifu';
import {GOLPES, METALES, T} from './textos';
const MARFIL = '#FFF3DC', CARBON = '#1B171F', ROJO = '#E5342B';
if (typeof document !== 'undefined') for (const [n, f, w] of [['Anton', 'anton-latin-400-normal', '400'], ['Montserrat', 'montserrat-latin-wght-normal', '100 900'], ['Pirata', 'pirata-one-latin-400-normal', '400']]) {const h = delayRender(n); new FontFace(n, `url(${staticFile(`fuentes/${f}.woff2`)}) format("woff2")`, {weight: w}).load().then((x) => {(document as any).fonts.add(x); continueRender(h);});}
const Txt: React.FC<{x?: number; y: number; s: number; c?: string; f?: string; w?: number; b?: number; o?: number; children: string; a?: 'start' | 'middle'; ls?: number}> = ({x = 540, y, s, c = MARFIL, f = 'Anton', w = 400, b = 0, o = 1, a = 'middle', ls = 0, children}) => <text x={x} y={y} fontSize={s} fontFamily={f} fontWeight={w} fill={c} textAnchor={a} letterSpacing={ls} stroke={b ? INK : 'none'} strokeWidth={b} strokeLinejoin="round" paintOrder="stroke" opacity={o}>{children}</text>;
const Aviso: React.FC<{t: number; de: number; txt: string}> = ({t, de, txt}) => {const k = spr(t, de, 1.6, 9); return <g transform={`translate(${540 + (t < de + 0.45 ? Math.sin(t * 95) * 6 : 0)} ${lerpY(k)})`}><rect x={-440} y={-92} width={880} height={184} rx={44} fill={CARBON} stroke={TURQ} strokeWidth={6} /><circle cx={-338} r={60} fill={ROJO} /><Txt x={-338} y={27} s={74}>V</Txt><Txt x={-250} y={-22} s={40} a="start" f="Montserrat" w={700} c={TURQ}>{T.nombre}</Txt><Txt x={-250} y={48} s={58} a="start" f="Montserrat" w={800}>{txt}</Txt></g>;};
const lerpY = (k: number) => -150 + 470 * k;
const Frase: React.FC<{t: number}> = ({t}) => {const q = T.frases.find((x) => t >= x.de && t < x.a); if (!q) return null; const k = pr(t, q.de, q.de + 0.16, out), w = q.txt.length * 33 + 110; return <g transform={`translate(540 1508) scale(${0.85 + 0.15 * k})`} opacity={k}><rect x={-w / 2} y={-66} width={w} height={126} rx={30} fill={CARBON} opacity={0.93} /><path d={`M${-w / 2 + 34} 60H${w / 2 - 34}`} stroke={ROJO} strokeWidth={8} strokeLinecap="round" /><Txt x={0} y={20} s={58} f="Montserrat" w={800}>{q.txt}</Txt></g>;};
export const nivel = (t: number) => Math.round(kf(t, [[11.72, 100], [12.7, 97], [12.8, 86], [12.94, 86], [13.0, 77], [13.12, 77], [13.2, 68], [13.49, 68], [13.55, 60], [13.67, 60], [13.75, 51], [13.9, 51], [15.48, 0]], (k) => k));
const Medidor: React.FC<{t: number}> = ({t}) => {
  const n = nivel(t), e = golpe(t, METALES, 9) + (t > 13.9 && t < 15.5 ? 0.35 : 0) + golpe(t, [15.48], 6), k = pr(t, 9.3, 9.6, out), c = n > 60 ? TURQ : n > 28 ? '#FFC23E' : ROJO, m = n > 70 ? '#FFFFFF' : MARFIL;
  return <g opacity={k} transform={`translate(${540 + Math.sin(t * 90) * 8 * e} ${212 - (1 - k) * 60})`}><rect x={-450} y={-8} width={900} height={218} rx={36} fill={CARBON} opacity={0.93} /><Txt x={-408} y={74} s={64} a="start">{T.medidor}</Txt><Txt x={330} y={80} s={78 + golpe(t, METALES, 9) * 10} c={n === 0 ? ROJO : m}>{`${n} %`}</Txt><rect x={-410} y={112} width={820} height={58} rx={29} fill="#0C0A10" stroke={MARFIL} strokeWidth={6} />{n > 0 && <rect x={-400} y={122} width={Math.max(38, 8 * n)} height={38} rx={19} fill={c} />}</g>;
};
const Grito: React.FC<{t: number}> = ({t}) => {
  const [a, b] = T.grito, e = golpe(t, GOLPES, 6), s1 = spr(t, 16.72, 1.5, 9), s2 = spr(t, 17.2, 1.5, 9);
  const L = [...b], anc = L.map((c) => (c === 'I' ? 0.27 : c === 'E' || c === 'L' ? 0.39 : 0.475)), tot = anc.reduce((x, y) => x + y, 0), W = 968, S = W / tot;
  let x = 540 - W / 2;
  return <g>
    {s1 > 0 && <g transform={`translate(540 440) rotate(-2) scale(${s1 * (1 + e * 0.03)})`}><Txt x={0} y={0} s={286} b={44} ls={4}>{a}</Txt></g>}
    {s2 > 0 && <g>{L.map((c, i) => {const w = anc[i] * S, cx = x + w / 2; x += w; const u = clamp((i - 6) / 11), sale = i < 7 ? 1 : pr(t, 17.23 + (i - 7) * 0.045, 17.33 + (i - 7) * 0.045, out); if (sale <= 0) return null; const al = 1.42 + u * 0.55 + u * e * 0.6 + u * 0.07 * Math.sin(t * 16 + i), y = 748; return <g key={i} transform={`translate(${cx} ${y}) scale(${(0.55 + 0.45 * sale) * Math.min(1.06, s2)} ${al * sale * Math.min(1.1, s2)})`}><text textAnchor="middle" fontFamily="Anton" fontSize={S * 1.02} fill={MARFIL} stroke={INK} strokeWidth={20} strokeLinejoin="round" paintOrder="stroke">{c}</text></g>;})}</g>}
    {t > 18.34 && <g transform={`translate(540 1650) rotate(-2) scale(${spr(t, 18.34, 1.5, 9) * (1 + e * 0.03)})`}><Txt x={0} s={150} y={0} b={36} c="#FFD23E">{T.favor}</Txt></g>}
  </g>;
};
export const Video: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps, f = FASE(t), c = camara(t), g = f === 5 ? 1 : 0, luz = luzCel(t), p = pose(t), an = f === 5 && t > 19.05 && t < 20.54;
  const noche = f === 2 || f === 3 ? 0.26 * luz : f === 4 ? 0.34 * pr(t, 15.4, 15.6) : 0;
  return <AbsoluteFill style={{backgroundColor: INK, overflow: 'hidden'}}><Audio src={staticFile('Shifu.wav')} />
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}><Defs g={g} />
      <Fondo c={c} t={t} g={g} bajo={g} />
      {noche > 0 && <rect width={1080} height={1920} fill={f === 4 ? '#1A0C1C' : '#0B2C4A'} opacity={noche * 1.6} />}
      {f === 5 && <Rayos t={t} o={an ? 0.3 : 0.62} cy={1110} />}
      <Capa c={c} d={1}><g transform={f === 5 && !an ? 'translate(0 -60) scale(1.12 1)' : undefined}>{f !== 5 && <Taburete t={t} cel={!enMano(t) && (t < 8.9 || t > 22.95)} luz={luz * (t < 3.25 || t > 22.9 || t < 4.1 ? 1 : 0)} />}<Shifu p={p} t={t} celular={enMano(t)} bajo={g} /></g>{f === 5 && <Losa />}</Capa>
      <rect width={1080} height={1920} fill="url(#vin)" />
      {f === 1 && <g><Txt y={345} s={160} b={26} c="#FFD23E">{T.titulo}</Txt><g transform="translate(540 442)"><rect x={-430} y={-52} width={860} height={92} rx={18} fill={CARBON} /><rect x={-430} y={-52} width={224} height={92} rx={18} fill={ROJO} /><Txt x={-318} y={16} s={48}>{T.clase}</Txt><Txt x={112} y={16} s={48}>{T.tema}</Txt></g></g>}
      {T.mensajes.map((m) => t >= m.de && t < m.a && <Aviso key={m.de} t={t} de={m.de} txt={m.txt} />)}
      {t >= T.conexion.de && t < T.conexion.a && <g transform={`translate(540 ${330 - (1 - pr(t, 6.75, 6.97, out)) * 60})`} opacity={pr(t, 6.75, 6.9)}><rect x={-440} y={-92} width={880} height={184} rx={44} fill={CARBON} stroke={TURQ} strokeWidth={6} /><Txt x={-396} y={-22} s={40} a="start" f="Montserrat" w={700} c={TURQ}>{T.nombre}</Txt><Txt x={-396} y={48} s={58} a="start" f="Montserrat" w={800}>{T.conexion.txt}</Txt><circle cx={384} cy={-36} r={15 + 4 * Math.sin(t * 9)} fill="#5CF08A" /></g>}
      {f === 4 && <Medidor t={t} />}{f === 5 && <Grito t={t} />}<Frase t={t} />
      {t >= 16.55 && t < 16.66 && <rect width={1080} height={1920} fill={MARFIL} opacity={0.75 * (1 - pr(t, 16.55, 16.68))} />}
    </svg></AbsoluteFill>;
};
