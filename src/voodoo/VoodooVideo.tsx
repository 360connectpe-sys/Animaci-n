import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {HAND} from '../baile/components/kit';
import {Lyrics} from './Lyrics';
import {Artwork, Backdrop, Bar, Cards, Controls, Flying, Tear, winRect} from './Player';
import {P, SONG, T} from './data/timeline';
import {Defs, INK, Smoke, bell, sm, useLetra} from './kit';
import {Door, Floor, Sofa, Split} from './scenes/A';
import {Bed, Drop, Exit, Finger, Glass, Hallway, Hers, Janguear, Lens, Message, Pupil, Sew, Under, Vanity} from './scenes/B';
const LIST: [number, React.FC<{t: number}>, number][] = [[6.62, Door, 0], [T.split, Split, 0], [T.floor, Floor, 0.14], [T.sofa, Sofa, 0.16], [T.vanity, Vanity, 0], [T.exit, Exit, 0], [T.glass, Glass, 0], [17.6, Pupil, 0.12], [T.drop, Drop, 0], [T.lens, Lens, 0], [T.hand, Message, 0], [T.hers, Hers, 0], [T.bed, Bed, 0], [T.hall, Hallway, 0.14], [T.finger, Finger, 0], [T.under, Under, 0], [T.sew, Sew, 0.12]];
const World: React.FC<{t: number}> = ({t}) => { let i = 0; LIST.forEach(([a], k) => { if (t >= a) i = k; }); const [a, A, d] = LIST[i]; const k = d ? sm(t, a, a + d) : 1; const B = i ? LIST[i - 1][1] : null; return <>{k < 1 && B && <B t={t} />}<g opacity={k}><A t={t} /></g></>; };
export const VoodooVideo: React.FC<{music?: boolean}> = ({music = true}) => {
  const {fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const letra = useLetra();
  const r = winRect(t);
  const f = Math.floor(t * 12);
  const player = r.k < 1;
  const art = t < 6.62 || t >= 36.45;
  return <AbsoluteFill style={{background: P.night}}><Defs /><svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'hidden'}}>
    {player && <><Backdrop t={t} /><g opacity={1 - r.k}><Cards t={t} /></g>{t < 7 || t > T.fold ? <><Controls t={t} />{t > 6.5 && t < 7 && <Bar t={t} />}{<g opacity={1}><rect x={r.x} y={r.y + 14} width={r.w} height={r.h} rx={r.r} fill={INK} opacity={0.4} /></g>}</> : null}</>}
    <clipPath id="win"><rect x={r.x} y={r.y} width={r.w} height={r.h} rx={r.r} /></clipPath>
    <g clipPath={player ? 'url(#win)' : undefined}>{art ? <Artwork t={t} /> : t > T.fold ? <g transform={`translate(540 ${960 - 414 * (1 - r.k)}) scale(${1 - 0.18 * (1 - r.k)}) translate(-540 -${960 + 60 * (1 - r.k)})`}><World t={t} /></g> : <World t={t} />}
      {t > 36.1 && t < 36.85 && <Smoke k={(t - 36.12) / 0.66} x={r.x} y={r.y} w={r.w} h={r.h} t={t} />}</g>
    {player && <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={r.r} fill="none" stroke={INK} strokeWidth={8 * (1 - r.k)} />}{player && t > 36 && <rect x={r.x + 10} y={r.y + 10} width={r.w - 20} height={r.h - 20} rx={Math.max(0, r.r - 8)} fill="none" stroke={P.red} strokeWidth={9} strokeDasharray="24 15" opacity={(1 - sm(t, 36.95, 37.3)) * (1 - r.k)} />}
    {(t < 7 || t > T.fold) && <>{!(t > 6.5 && t < 7) && <Bar t={t} />}<Tear t={t} /><Flying t={t} /></>}
    {!player && <><rect width={1080} height={1920} fill="url(#vig)" /><rect y={1260} width={1080} height={660} fill="url(#bot)" opacity={sm(t, 7, 7.4)} /></>}
    <Janguear t={t} /><Lyrics t={t} letra={letra} />
    <text x={540} y={player ? 1640 : 150} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={32} fill="#fff" opacity={0.45 * (player ? Math.max(0, 1 - r.k * 4) : 1 - bell(t, 0, 0.1))}>@terecordehoy</text>
  </svg><Img src={staticFile('neo2/grain.png')} style={{position: 'absolute', left: -((f * 37) % 200), top: -((f * 53) % 200), width: 1280, height: 2120, opacity: 0.11, mixBlendMode: 'overlay'}} />
    {music && <Audio src={staticFile(SONG)} />}</AbsoluteFill>;
};
