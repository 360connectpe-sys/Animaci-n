import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {HAND} from '../baile/components/kit';
import {Lyrics} from './Lyrics';
import {BusPass, Backdrop, Bar, Controls, Drop, winRect} from './Player';
import {P, SONG_FILE, T} from './data/timeline';
import {Bus, Defs, INK, N, Sc, bell, heartD, lerp, rnd, sm, starD, useCues} from './kit';
import {Ink, Memory, One, Two, Writing} from './scenes/Cafe';
import {Face, Leave, Puddle, Rise, Stop} from './scenes/Street';

/** Inside the phone: he imagines his chat pinned on top. The pin lets go and becomes the star. */
const List: React.FC<{t: number}> = ({t}) => {
  const up = sm(t, 10.4, 10.78) * (1 - sm(t, 12.2, 12.62));
  if (up <= 0) return null;
  const scroll = -520 * sm(t, 10.6, 11.35) + 36 * Math.sin(t * 3);
  const pin = sm(t, 11.3, 11.62);
  const tw = bell(t, 11.3, 11.75, 0.15);
  const loose = sm(t, 11.95, 12.12);
  const Row: React.FC<{i: number; y: number; me?: boolean}> = ({i, y, me}) => <g transform={`translate(0 ${y})`}><rect x={-268} y={-62} width={536} height={124} rx={22} fill={me ? '#14507E' : '#0B2A48'} stroke={me ? P.cyan : 'none'} strokeWidth={5} /><circle cx={-204} r={42} fill={['#1579B8', '#0F6375', '#5C86A8', '#2B4A6E'][i % 4]} stroke={INK} strokeWidth={5} />{me ? <g><circle cx={-204} r={42} fill="#0F6375" stroke={INK} strokeWidth={5} /><circle cx={-204} cy={6} r={23} fill="#FFF8EF" stroke={INK} strokeWidth={4} /><path d="M -228 0 Q -222 -28 -204 -24 Q -184 -30 -180 0 Q -204 -12 -228 0 Z" fill="#141722" /></g> : <path d={`M -228 26 q 2 -24 24 -24 q 22 0 24 24 Z M -218 -14 a 14 14 0 1 1 28 0 a 14 14 0 1 1 -28 0`} fill={P.sky} opacity={0.8} />}<rect x={-140} y={-28} width={150 + 90 * rnd(i)} height={20} rx={10} fill="#EAF7FF" /><rect x={-140} y={10} width={210 + 90 * rnd(i + 4)} height={15} rx={7} fill="#6FA6CC" /></g>;
  const myY = lerp(420 + scroll + 5 * 142, -478, pin);
  return (
    <g><rect width={1080} height={1920} fill={P.deep} opacity={0.62 * up} />
      <g transform={`translate(540 ${800 + 1500 * (1 - up)}) rotate(${4 * (1 - up) + 1.2 * Math.sin(t * 1.6)})`}><circle r={760} fill="url(#glowC)" opacity={0.35} /><rect x={-318} y={-640} width={636} height={1130} rx={62} fill="#04101E" stroke={INK} strokeWidth={12} /><rect x={-292} y={-614} width={584} height={1078} rx={42} fill="#07213B" /><clipPath id="scr"><rect x={-292} y={-614} width={584} height={1078} rx={42} /></clipPath>
        <g clipPath="url(#scr)">{N(11).map((i) => i !== 5 && <Row key={i} i={i} y={-478 + 142 + (i > 5 ? i - 1 : i) * 142 + scroll + 142 * 0.02} />)}<rect x={-292} y={-614} width={584} height={64} fill="#07213B" /><Row i={2} y={myY} me /></g>
        {/* pin */}
        {pin > 0.4 && t < 12.14 && <g transform={`translate(252 ${-480 + 26 * loose}) rotate(${20 - 60 * loose + 10 * tw}) scale(${1.25 * sm(pin, 0.4, 1) * (1 - 0.5 * loose)})`} stroke={INK} strokeWidth={5} strokeLinejoin="round"><path d="M 0 14 V 44" strokeWidth={9} /><path d="M -22 14 H 22 L 14 -4 V -26 H 20 V -38 H -20 V -26 H -14 V -4 Z" fill={P.cyan} /></g>}
        {/* thumb */}
        <g stroke={INK} strokeLinecap="round"><path d={`M 420 760 Q 330 480 ${190 - 20 * pin} ${230 + 90 * Math.sin(t * 7) * (1 - pin)}`} strokeWidth={62} fill="none" /><path d={`M 420 760 Q 330 480 ${190 - 20 * pin} ${230 + 90 * Math.sin(t * 7) * (1 - pin)}`} strokeWidth={8} stroke="#2C4863" fill="none" transform="translate(-14 -8)" /></g></g></g>
  );
};
/** Everything that lives at full size, by time. */
const World: React.FC<{t: number}> = ({t}) => {
  if (t < 7.5) return <One t={t} />;
  if (t < 9.5) {
    const d = lerp(lerp(1130, 560, sm(t, 7.5, 7.96)), -60, sm(t, 8.78, 9.4));
    return <g><clipPath id="dl"><rect x={-20} width={Math.max(0, d + 20)} height={1920} /></clipPath><clipPath id="dr"><rect x={d} width={1200} height={1920} /></clipPath><g clipPath="url(#dl)">{t < 7.72 ? <One t={t} /> : <Writing t={t} />}</g><g clipPath="url(#dr)"><Two t={t} /></g><rect x={d - 15} y={-20} width={30} height={1960} fill="#0A2238" stroke={INK} strokeWidth={6} /><rect x={d - 9} y={-20} width={6} height={1960} fill={P.cyan} opacity={0.8} /></g>;
  }
  if (t < T.memory + 0.55) {
    const h = sm(t, 19.0, 19.72);
    return <g>{h < 1 && <g><Two t={t} /><List t={t} /><Ink t={t} /></g>}{h > 0 && <g><clipPath id="hc"><path d={heartD(64 + 2600 * h * h)} transform={`translate(560 ${lerp(420, 700, h)})`} /></clipPath><g clipPath="url(#hc)"><Memory t={t} /></g>{h < 1 && <path d={heartD(64 + 2600 * h * h)} transform={`translate(560 ${lerp(420, 700, h)})`} fill="none" stroke={P.amber} strokeWidth={14} opacity={1 - h} />}</g>}</g>;
  }
  if (t < T.street) return <Memory t={t} />;
  // street: one long tilt down to the puddle, one back up to his eyes
  const a = sm(t, 25.72, 26.2);
  const c = sm(t, 28.2, 28.62);
  const page = <clipPath id="page"><rect width={1080} height={1920} /></clipPath>;
  if (t < 26.2) return <g>{page}<g transform={`translate(0 ${-1920 * a})`} clipPath="url(#page)"><Leave t={t} /></g>{a > 0 && <g transform={`translate(0 ${1920 * (1 - a)})`} clipPath="url(#page)"><Puddle t={t} /></g>}{a > 0 && a < 1 && <rect y={1920 * (1 - a) - 330} width={1080} height={660} fill="url(#seam)" />}</g>;
  if (t < T.stop) return <g>{page}{c < 1 && <g transform={`translate(0 ${1920 * c})`} clipPath="url(#page)"><Puddle t={t} /></g>}{c > 0 && <g transform={`translate(0 ${-1920 * (1 - c)})`} clipPath="url(#page)"><Rise t={t} /></g>}{c > 0 && c < 1 && <rect y={1920 * c - 330} width={1080} height={660} fill="url(#seam)" />}</g>;
  const bx = lerp(-3150, 4250, Math.min(1, Math.max(0, (t - T.wipe) / 0.98)));
  const seam = bx;
  return <g>{seam < 1100 ? <Stop t={t} /> : null}{seam > -20 && <g><clipPath id="wc"><rect x={-20} width={Math.max(0, seam + 20)} height={1920} /></clipPath><g clipPath="url(#wc)"><Face t={t} /></g></g>}{bx > -3150 && bx < 4250 && <Bus x={bx} y={1975} s={4.65} t={t} roll={t * 700} />}</g>;
};
export const CientoVideo: React.FC<{music?: boolean}> = ({music = true}) => {
  const {fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const cues = useCues();
  const r = winRect(t);
  const f = Math.floor(t * 12);
  return (
    <AbsoluteFill style={{background: P.deep}}><Defs />
      <Sc>
        {r.k < 1 && <Backdrop t={t} />}
        {r.k < 1 && <rect x={r.x} y={r.y + 16} width={r.w} height={r.h} rx={r.r} fill={INK} opacity={0.35} />}
        <clipPath id="win"><rect x={r.x} y={r.y} width={r.w} height={r.h} rx={r.r} /></clipPath>
        <g clipPath={r.k < 1 ? 'url(#win)' : undefined}><World t={t} /></g>
        {t > 7 && <rect y={1300} width={1080} height={620} fill="url(#botg)" opacity={sm(t, 7, 7.6)} />}<defs><linearGradient id="seam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A2745" stopOpacity={0} /><stop offset="0.38" stopColor="#0A2745" /><stop offset="0.62" stopColor="#0A2745" /><stop offset="1" stopColor="#0A2745" stopOpacity={0} /></linearGradient><linearGradient id="botg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={P.deep} stopOpacity={0} /><stop offset="0.35" stopColor={P.deep} stopOpacity={0.5} /><stop offset="1" stopColor={P.deep} stopOpacity={0.75} /></linearGradient></defs>
        {t < 7.5 && <g><Bar t={t} /><Controls t={t} /><Drop t={t} /><BusPass t={t} /></g>}
        <Lyrics t={t} cues={cues} />
        <text x={540} y={128} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={32} fill="#fff" opacity={0.42}>@terecordehoy</text>
      </Sc>
      <Img src={staticFile('neo2/grain.png')} style={{position: 'absolute', left: -((f * 37) % 200), top: -((f * 53) % 200), width: 1280, height: 2120, opacity: 0.1, mixBlendMode: 'overlay'}} />
      {music && <Audio src={staticFile(SONG_FILE)} />}
    </AbsoluteFill>
  );
};
export {starD};
