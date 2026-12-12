import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, Plane} from '../../colapso/scenes/Stage';
import {FACE} from '../../colapso/components/ParamFace';
import {Her, Him} from '../../aquelnap/components/Cast';
import {Glow, ROOF_Y, Rooftop} from '../../aquelnap/env/World';
import {MONT} from '../../aquelnap/fonts';
import {Blanket, HisRoom, ROOM} from '../../alasnoches/env/Rooms';
import {Band, Dissolve} from '../../alasnoches/scenes/common';
import {Sparkles} from '../../fuerza/env/Club';
import {BOND, COVER, KEY, NIGHT, SONG} from '../data/timeline';
import {DistanceMap} from '../env/World';
import {JACKET, Seam} from '../scenes/PartA';

/** TikTok covers 1080×1920; title, characters and phrase stay inside y 240–1680 (3:4 profile crop). */
const st = {WebkitTextStroke: '11px #170C2C', paintOrder: 'stroke fill'} as const;
const Titles: React.FC<{phrase: [string, string?][]; phraseTop?: number}> = ({phrase, phraseTop = 1340}) => (
  <>
    <div style={{position: 'absolute', top: 240, left: 0, right: 0, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 176, letterSpacing: 6, color: '#fff', ...st, textShadow: `0 10px 0 #170C2C, 0 0 60px ${COVER.pink}`}}>{SONG.title}</div>
    <div style={{position: 'absolute', top: 450, left: 0, right: 0, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 46, letterSpacing: 18, color: COVER.pink, textShadow: '0 4px 14px rgba(10,4,40,0.95)'}}>{SONG.artist}</div>
    <div style={{position: 'absolute', top: phraseTop, left: 50, right: 50, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 68, lineHeight: 1.1}}>
      {phrase.map(([txt, c], i) => (
        <div key={i} style={{color: c ?? '#fff', ...st, textShadow: `0 8px 0 #170C2C, 0 0 30px ${c ?? 'rgba(255,255,255,0.4)'}`}}>
          {txt}
        </div>
      ))}
    </div>
    <div style={{position: 'absolute', top: 1600, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20}}>
      <Img src={staticFile('km/images/portada.jpg')} style={{width: 96, height: 96, borderRadius: 14, border: '3px solid rgba(255,255,255,0.85)', boxShadow: '0 10px 24px rgba(0,0,0,0.6)'}} />
      <div style={{fontFamily: MONT, color: '#fff', textShadow: '0 3px 12px rgba(10,4,40,0.95)'}}>
        <div style={{fontWeight: 900, fontSize: 36, letterSpacing: 6}}>LO QUE FUIMOS</div>
        <div style={{fontWeight: 800, fontSize: 26, color: BOND.white}}>@terecordehoy</div>
      </div>
    </div>
  </>
);
const Shade: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,6,30,0.8) 0%, rgba(10,6,30,0) 32%, rgba(10,6,30,0) 62%, rgba(10,6,30,0.85) 100%)'}} />;

/** A — the hug you need most: two places, two hands that almost meet, the dotted 1004 km line. */
export const CoverA: React.FC = () => {
  const t = useCurrentFrame() / 30 + 2.4;
  return (
    <AbsoluteFill style={{background: '#070A26'}}>
      <Plane cam={C(540, 1000, 1.0)}>
        <DistanceMap t={t} line={1} label={0} />
      </Plane>
      <AbsoluteFill style={{clipPath: 'polygon(0 33%, 47% 33%, 47% 100%, 0 100%)'}}>
        <Plane cam={C(560, 1180, 1.25)}>
          <HisRoom t={t} v={0} clock="2:14" lamp={0.8} monitor={0.1} />
          <Him x={380} y={ROOM.feetY} t={t} seed={3} face={{...FACE.wistful, smile: 0.1}} gaze={{x: 0.8, y: 0}} pose={{tilt: 5, handR: {x: 250, y: -470}}} rim={2} rimColor={NIGHT.cyan} lightSide={1} />
        </Plane>
      </AbsoluteFill>
      <AbsoluteFill style={{clipPath: 'polygon(53% 33%, 100% 33%, 100% 100%, 53% 100%)'}}>
        <Plane cam={C(520, 1180, 1.25)}>
          <Rooftop t={t} dawn={0.1} />
          <Her x={700} y={ROOF_Y} t={t} seed={7} face={{...FACE.wistful, smile: 0.15}} gaze={{x: -0.8, y: 0}} pose={{tilt: -5, handL: {x: -250, y: -470}}} rim={2} rimColor={BOND.rose} lightSide={-1} />
        </Plane>
      </AbsoluteFill>
      {/* the luminous gap between their hands */}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <rect x={507} y={634} width={66} height={1286} fill={BOND.lavender} opacity={0.35} filter="blur(18px)" />
        <rect x={536} y={634} width={8} height={1286} fill="#fff" opacity={0.9} />
        <circle cx={540} cy={1180} r={90} fill="#fff" opacity={0.35} filter="blur(26px)" />
      </svg>
      <Shade />
      <Titles phrase={[['EL ABRAZO QUE', '#fff'], ['MÁS NECESITAS', KEY.hug]]} />
    </AbsoluteFill>
  );
};

/** B — my safe place is far away: he holds an imagined hug that dissolves into light. */
export const CoverB: React.FC = () => {
  const t = useCurrentFrame() / 30 + 3.4;
  return (
    <AbsoluteFill style={{background: '#070A26'}}>
      <Plane cam={C(620, 1130, 1.3)}>
        <HisRoom t={t} v={0} clock="2:14" lamp={0.8} monitor={0.1} warm={0.5} />
        <Glow x={735} y={1250} r={320} c={BOND.lavender} o={0.5} />
        <g opacity={0.55}>
          <Her x={735} y={ROOM.feetY} t={t} seed={7} face={FACE.tender} closeEyes={1} gaze={{x: -0.7, y: 0}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: -10, headX: -16, handL: {x: -300, y: -560}}} rim={2.4} rimColor={BOND.lavender} lightSide={-1} shadow={false} />
        </g>
        <Him x={540} y={ROOM.feetY} t={t} seed={3} face={{...FACE.tender, smile: 0.3}} closeEyes={1} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 10, headX: 10, handR: {x: 220, y: -560}}} rim={1.6} rimColor="#FFD166" lightSide={1} shadow={false} />
        <Blanket t={t} y={70} warm={0.5} />
        <Dissolve x={735} y={ROOM.feetY - 380} w={320} h={640} k={0.75} t={t} color={BOND.lavender} />
      </Plane>
      <Plane cam={C(540, 960, 1)}>
        <Sparkles t={t} n={24} colors={['#FFFFFF', BOND.lavender, COVER.pink]} />
      </Plane>
      <Shade />
      <Titles phrase={[['MI LUGAR SEGURO', '#fff'], ['ESTÁ LEJOS', KEY.safe]]} />
    </AbsoluteFill>
  );
};

/** C — so far, yet so present: the same moon from two cities. */
export const CoverC: React.FC = () => {
  const t = useCurrentFrame() / 30 + 1.2;
  return (
    <AbsoluteFill style={{background: '#070A26'}}>
      <Band top={0} height={958}>
        <Plane cam={C(ROOM.x, 1250, 1.45)}>
          <HisRoom t={t} v={0} clock="0:40" lamp={0.3} monitor={0} />
          <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={{...FACE.tender, smile: 0.2}} gaze={{x: 0.4, y: 0.8}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 4}} jacket={JACKET} rim={2} rimColor={NIGHT.moon} lightSide={1} shadow={false} />
        </Plane>
      </Band>
      <Band top={962} height={958}>
        <Plane cam={C(560, 982, 1.35)}>
          <Rooftop t={t} dawn={0} />
          <Her x={560} y={ROOF_Y} t={t} seed={7} face={{...FACE.tender, smile: 0.2}} gaze={{x: 0.1, y: -0.8}} pose={{tilt: 4, handL: {x: -110, y: -330}, handR: {x: 110, y: -330}}} rim={2} rimColor={NIGHT.moon} lightSide={1} />
        </Plane>
      </Band>
      <Seam y={960} t={t} c={BOND.white} />
      {/* one moon on the seam, shared by both */}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <circle cx={800} cy={960} r={220} fill="#EDE6FF" opacity={0.3} filter="blur(30px)" />
        <circle cx={800} cy={960} r={120} fill={NIGHT.moon} />
        <circle cx={770} cy={930} r={20} fill="#DCD4F4" />
        <circle cx={835} cy={995} r={14} fill="#DCD4F4" />
      </svg>
      <Shade />
      <Titles phrase={[['TAN LEJOS,', '#fff'], ['PERO TAN PRESENTE', BOND.lavender]]} />
    </AbsoluteFill>
  );
};
