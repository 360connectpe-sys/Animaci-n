import React from 'react';
import {AbsoluteFill} from 'remotion';
import {HAND} from '../baile/components/kit';
import {Defs, Fig, Pack, SERIF, Wing, faceAt, hb} from './kit';
import {P} from './data/timeline';
import {FX, G, HX, SC, SEAT, SY, Shot, Yard} from './set';
/** Thumbnail: the free seat, the bag held up, the promise. Title and faces stay inside the centre crop of the profile grid. */
export const PortadaSolito: React.FC = () => { const t = 4.4; const c = {x: 500, y: 760, z: 1.24}; const bag = {x: FX + 0, y: SY - 128}; return <AbsoluteFill style={{background: P.deep}}><Defs /><svg width={1080} height={1920} style={{position: 'absolute', overflow: 'hidden'}}>
  <Shot cam={c}><Yard t={t} cam={c} m={0} rain={0.7} leaves={false} glow={0.55} sun={0.5} front={<><Pack x={bag.x} y={bag.y} s={1.05} r={-5} taut={1} /><Fig who="him" t={t} x={HX} y={G} s={SC} shadow turn={0.35} gaze={{x: 0.8, y: 0.5}} pose={{...SEAT, handR: hb(bag.x - 8, bag.y - 204, HX, G, SC), handL: {x: -78, y: -166}, tilt: 4}} face={faceAt(0, [[0, 'wistful', {smile: -0.12, wet: 0.5}]])} /></>} /></Shot>
  <rect width={1080} height={900} fill="url(#bot)" transform="translate(0 900) scale(1 -1)" /><rect width={1080} height={1920} fill="url(#vig)" /><rect y={1300} width={1080} height={620} fill="url(#bot)" />
  <g opacity={0.9} transform="translate(540 440) scale(1.25)"><g opacity={0.35}><Wing side={-1} c={P.cyan} w={20} /><Wing side={1} c={P.cyan} w={20} /></g><Wing side={-1} c={P.ivory} w={6} /><Wing side={1} c={P.ivory} w={6} /></g>
  <g fontFamily={SERIF} fontWeight={900} textAnchor="middle" fill={P.ivory} stroke="#051A24" strokeWidth={18} paintOrder="stroke" strokeLinejoin="round"><text x={540} y={400} fontSize={124}>Nunca te voy</text><text x={540} y={530} fontSize={124}>a dejar <tspan fill={P.cyan}>solito</tspan></text></g>
  <text x={540} y={1650} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={46} fill={P.ivory} opacity={0.85}>@terecordehoy</text></svg></AbsoluteFill>; };
