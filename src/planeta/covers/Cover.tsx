import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {Defs, Glyph, HAND, N, Sc, Word, fit, lay} from '../../baile/components/kit';
import {FACE, Her, Inks, rnd} from '../cast';
import {COVER, P} from '../data/timeline';
import {Sky} from '../scenes/One';

/** Vertical cover: she balances on the curve of the U, a planet behind; the song's sleeve sits whole, unaltered. */
export const Portada: React.FC = () => {
  const size = fit('FUERA', 'B', 860, 2);
  const L = lay('FUERA', 'B', size, 2).l;
  const Z = 1250;
  const uy = 1290;
  return (
    <AbsoluteFill style={{background: P.ink}}><Defs t={0} /><Inks />
      <Sc>
        <defs><radialGradient id="cg" cx="0.5" cy="0.42" r="0.75"><stop offset="0" stopColor="#4B3BB0" /><stop offset="0.6" stopColor="#1E1750" /><stop offset="1" stopColor={P.ink} /></radialGradient><clipPath id="pl"><circle cx={540} cy={800} r={400} /></clipPath></defs>
        <rect width={1080} height={1920} fill="url(#cg)" /><Sky t={1.2} planets={false} />
        <g transform="translate(540 800) rotate(-16)"><path d="M -520 0 A 520 124 0 0 1 520 0" fill="none" stroke={P.ink} strokeWidth={34} /><path d="M -520 0 A 520 124 0 0 1 520 0" fill="none" stroke={P.gold} strokeWidth={20} /></g>
        <circle cx={540} cy={800} r={400} fill={P.lime} stroke={P.ink} strokeWidth={12} /><g clipPath="url(#pl)">{N(5).map((i) => <path key={i} d={`M 100 ${500 + i * 150} q 220 ${70 - i * 12} 440 0 t 440 0`} stroke="#B4D838" strokeWidth={34 - i * 3} fill="none" />)}<rect x={100} y={360} width={900} height={900} fill="url(#dots)" opacity={0.1} /><circle cx={690} cy={700} r={420} fill="none" stroke={P.paper} strokeWidth={40} opacity={0.25} /></g>
        <g transform="translate(540 800) rotate(-16)"><path d="M -520 0 A 520 124 0 0 0 520 0" fill="none" stroke={P.ink} strokeWidth={34} /><path d="M -520 0 A 520 124 0 0 0 520 0" fill="none" stroke={P.gold} strokeWidth={20} /></g>
        <g transform={`translate(${540 - 0.086 * Z} ${uy})`}><Glyph c="U" f="B" size={Z} fill={P.ink} stroke={P.ink} sw={40} /><Glyph c="U" f="B" size={Z} fill={P.coral} /></g>
        <Her t={0.4} x={556} y={uy - 10} s={1.02} face={FACE.happy} turn={0.3} wind={2.2} rim={1.2} rimColor={P.gold} pose={{footL: {x: -52, y: -8}, footR: {x: 78, y: -14}, lean: -7, tilt: 7, bob: -14, handL: {x: -176, y: -420}, handR: {x: 150, y: -560}}} />
        {L.map((l) => <g key={l.i} transform={`translate(${540 + l.x} ${1530 + 8 * (rnd(l.i) - 0.5)})`}><Glyph c={l.c} f="B" size={size} fill={P.ink} stroke={P.ink} sw={34} /><Glyph c={l.c} f="B" size={size} fill={P.paper} /></g>)}
        <Word text="DEL PLANETA" f="A" y={1712} w={860} track={6} fill={P.coral} stroke={P.ink} sw={26} />
        <image href={staticFile(COVER)} x={110} y={1752} width={130} height={130} preserveAspectRatio="xMidYMid meet" /><Word text="ELOY Y RANDY" f="A" x={600} y={1846} size={74} track={10} fill={P.paper} />
      </Sc>
      <div style={{position: 'absolute', top: 236, width: '100%', textAlign: 'center', fontFamily: HAND, fontWeight: 700, fontSize: 38, color: P.paper, opacity: 0.6}}>@terecordehoy</div>
    </AbsoluteFill>
  );
};
