import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Defs, FACE, Fig, INK, N, P, Rec, SANS, SERIF, collar, hoop} from './kit';
import {CREDITS} from './data/timeline';
import {Bulbs, Curtain, Inside, Pic, Solo} from './set';
/** Both in the same booth, parted by the red line of the frame. */
const Duo: React.FC = () => <g><Inside t={2} w={1000} h={1000} open={0.2} k={0.75} bulbs={false} /><circle cx={500} cy={400} r={640} fill="url(#gI)" opacity={0.34} />
  <Fig who="she" t={1.1} still x={262} y={1290} s={1.42} turn={0.12} gaze={{x: 0.95, y: 0}} face={{...FACE.smile, smile: 0.5, lid: 0.1}} pose={{...hoop(1, 1.1), tilt: -3}} dir={1} rimColor={P.red} rim={0.7} /><Fig who="he" t={1.1} still x={742} y={1290} s={1.42} turn={-0.12} gaze={{x: -0.95, y: 0}} face={{...FACE.smile, smile: 0.4, browUp: 0.35}} pose={{...collar(1, 1.1), tilt: 3}} rimColor={P.red} rim={0.7} />
  <path d="M 502 0 V 1000" stroke={INK} strokeWidth={20} /><path d="M 502 0 V 1000" stroke={P.red} strokeWidth={11} /></g>;
export const Portada: React.FC = () => <AbsoluteFill style={{background: P.coal}}><Defs /><svg width={1080} height={1920} style={{position: 'absolute'}}>
  <Curtain x={-20} y={-20} w={1120} h={2000} t={1} k={0.42} /><rect width={1080} height={1920} fill="#08090C" opacity={0.45} /><circle cx={540} cy={800} r={1000} fill="url(#gS)" opacity={0.28} /><Bulbs t={1} r={15} pts={N(12).flatMap((i): [number, number][] => [[50, 90 + i * 160], [1030, 90 + i * 160]])} />
  <g transform="rotate(-3.5 540 800)"><rect x={142} y={-600} width={820} height={2900} fill="#000" opacity={0.45} /><rect x={126} y={-620} width={828} height={2900} fill={P.ivory} stroke={INK} strokeWidth={9} /><Pic x={160} y={-428} s={760}><Solo i={1} /></Pic><Pic x={160} y={366} s={760}><Duo /></Pic><Pic x={160} y={1160} s={760}><Solo i={2} /></Pic></g>
  <rect y={1040} width={1080} height={880} fill="url(#low)" /><rect y={1300} width={1080} height={620} fill="url(#low)" /><Rec x={880} y={312} r={36} k={1} />
  <g transform="rotate(-3.5 540 1400)" textAnchor="middle" paintOrder="stroke" strokeLinejoin="round"><text x={540} y={1370} fontFamily={SERIF} fontWeight={900} fontSize={190} fill={P.ivory} stroke={INK} strokeWidth={30} textLength={900} lengthAdjust="spacingAndGlyphs">Yogurcito</text><text x={540} y={1500} fontFamily={SERIF} fontWeight={900} fontSize={120} fill={P.red} stroke={INK} strokeWidth={24}>remix</text><text x={540} y={1572} fontFamily={SANS} fontWeight={700} fontSize={40} fill={P.ivory} stroke={INK} strokeWidth={12}>{CREDITS}</text></g>
  <text x={540} y={1650} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={28} fill={P.silver}>@terecordehoy</text></svg>
  <Img src={staticFile('neo2/grain.png')} style={{position: 'absolute', width: 1280, height: 2120, opacity: 0.13, mixBlendMode: 'overlay'}} /></AbsoluteFill>;
