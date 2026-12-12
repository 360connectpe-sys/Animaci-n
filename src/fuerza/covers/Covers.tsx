import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, Plane} from '../../colapso/scenes/Stage';
import {FACE} from '../../colapso/components/ParamFace';
import {AVENUE_Y, Glow, NeonAvenue, ROOF_Y, Rooftop} from '../../aquelnap/env/World';
import {MONT} from '../../aquelnap/fonts';
import {KEY, PARTY, ROMANCE, SONG} from '../data/timeline';
import {Ex, Friend, Him, dancePose} from '../components/Cast';
import {CLUB, Club, Sparkles, clubHue} from '../env/Club';
import {ClubCrowd} from '../scenes/PartA';

/**
 * TikTok covers 1080×1920. Title, character and phrase stay inside y 240–1680 so the cover still
 * reads when the profile grid crops it to 3:4.
 */
const P = PARTY;
const R = ROMANCE;
const JACKET = {k: 1, color: '#2B6CFF', shade: '#1E4FC4'};
const stroke = {WebkitTextStroke: '11px #120A26', paintOrder: 'stroke fill'} as const;

const Titles: React.FC<{phrase: [string, string?][]; phraseTop?: number; accent?: string}> = ({phrase, phraseTop = 1330, accent = '#FFB46A'}) => (
  <>
    <div style={{position: 'absolute', top: 230, left: 0, right: 0, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 168, letterSpacing: 6, color: '#fff', ...stroke, textShadow: `0 10px 0 #120A26, 0 0 60px ${accent}`}}>{SONG.title}</div>
    <div style={{position: 'absolute', top: 430, left: 0, right: 0, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 46, letterSpacing: 16, color: accent, textShadow: '0 4px 14px rgba(10,4,40,0.95)'}}>{SONG.artist}</div>
    <div style={{position: 'absolute', top: phraseTop, left: 50, right: 50, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 70, lineHeight: 1.1}}>
      {phrase.map(([txt, c], i) => (
        <div key={i} style={{color: c ?? '#fff', ...stroke, textShadow: `0 8px 0 #120A26, 0 0 30px ${c ?? 'rgba(255,255,255,0.4)'}`}}>
          {txt}
        </div>
      ))}
    </div>
    <div style={{position: 'absolute', top: 1600, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20}}>
      <Img src={staticFile('fuerza/images/portada.jpg')} style={{width: 96, height: 96, borderRadius: 14, border: '3px solid rgba(255,255,255,0.85)', boxShadow: '0 10px 24px rgba(0,0,0,0.6)'}} />
      <div style={{fontFamily: MONT, color: '#fff', textShadow: '0 3px 12px rgba(10,4,40,0.95)'}}>
        <div style={{fontWeight: 900, fontSize: 36, letterSpacing: 6}}>LO QUE FUIMOS</div>
        <div style={{fontWeight: 800, fontSize: 26, color: R.cream}}>@terecordehoy</div>
      </div>
    </div>
  </>
);

/** A — between two lives: the club on the left, a sunset love on the right, him in the middle. */
export const CoverA: React.FC = () => {
  const t = useCurrentFrame() / 30 + 3.2;
  return (
    <AbsoluteFill style={{background: '#070520'}}>
      <AbsoluteFill style={{clipPath: 'polygon(0 0, 58% 0, 42% 100%, 0 100%)'}}>
        <Plane cam={C(-160, 1250, 1.05)}>
          <Club t={t} sign={false} />
          <ClubCrowd t={t} gap={[-999, -998]} />
        </Plane>
      </AbsoluteFill>
      <AbsoluteFill style={{clipPath: 'polygon(58% 0, 100% 0, 100% 100%, 42% 100%)'}}>
        <Plane cam={C(900, 1200, 1.05)}>
          <Rooftop t={t} dawn={0.75} />
          <Glow x={1240} y={1150} r={360} c={R.orange} o={0.45} />
          <Him x={1160} y={ROOF_Y - 40} s={0.72} t={t} seed={3} face={FACE.tender} closeEyes={1} pose={{tilt: 7, headX: 12, handR: {x: 240, y: -460}}} rim={2} rimColor={R.orange} />
          <Ex x={1315} y={ROOF_Y - 40} s={0.72} t={t} seed={7} face={FACE.tender} closeEyes={1} pose={{tilt: -8, headX: -12, handL: {x: -240, y: -440}}} rim={2} rimColor={R.yellow} lightSide={-1} />
        </Plane>
      </AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <path d="M 626 0 L 454 1920" stroke="#FFF2D8" strokeWidth={8} opacity={0.85} />
        <path d="M 626 0 L 454 1920" stroke="#FFD166" strokeWidth={30} opacity={0.25} />
      </svg>
      <Plane cam={C(540, 1180, 1.12)}>
        <Glow x={540} y={1250} r={360} c={P.violet} o={0.35} />
        <Him x={540} y={1900} s={1.05} t={t} seed={3} face={{...FACE.wistful, smile: 0.1}} gaze={{x: 0.55, y: -0.1}} pose={{tilt: 5}} jacket={JACKET} rim={2.2} rimColor={R.orange} lightSide={1} />
      </Plane>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,4,26,0.8) 0%, rgba(8,4,26,0) 30%, rgba(8,4,26,0) 62%, rgba(8,4,26,0.85) 100%)'}} />
      <Titles phrase={[['NO DEJÉ DE CREER'], ['EN EL AMOR', KEY.love]]} phraseTop={1360} />
    </AbsoluteFill>
  );
};

/** B — freedom: confident, in front of a neon city. */
export const CoverB: React.FC = () => {
  const t = useCurrentFrame() / 30 + 1.4;
  return (
    <AbsoluteFill style={{background: '#070520'}}>
      <Plane cam={C(540, 1250, 1.0)} blur={2}>
        <NeonAvenue t={t} />
      </Plane>
      <Plane cam={C(540, 1250, 1.0)}>
        <Glow x={540} y={1300} r={420} c={P.fuchsia} o={0.3} />
        <Him x={540} y={AVENUE_Y + 120} s={1.25} t={t} seed={3} face={{...FACE.smile, smile: 0.7, browUp: 0.1}} gaze={{x: 0.15, y: 0}} pose={{tilt: -4, handL: {x: -80, y: -250}, handR: {x: 80, y: -250}}} jacket={JACKET} rim={2.4} rimColor={P.cyan} lightSide={-1} />
      </Plane>
      <Plane cam={C(540, 960, 1)}>
        <Sparkles t={t} n={30} />
      </Plane>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,4,26,0.8) 0%, rgba(8,4,26,0) 30%, rgba(8,4,26,0) 62%, rgba(8,4,26,0.85) 100%)'}} />
      <Titles phrase={[['MIENTRAS LLEGA'], ['MI PERSONA FAVORITA', KEY.love]]} phraseTop={1360} accent={P.cyan} />
    </AbsoluteFill>
  );
};

/** C — hidden feelings: everyone dances, he is somewhere else. */
export const CoverC: React.FC = () => {
  const t = useCurrentFrame() / 30 + 5.1;
  return (
    <AbsoluteFill style={{background: '#070520'}}>
      <Plane cam={C(540, 1200, 1.15)} blur={5}>
        <Club t={t} dim={0.25} sign={false} />
        <ClubCrowd t={t} gap={[300, 780]} />
      </Plane>
      <Plane cam={C(540, 1200, 1.15)}>
        <Friend i={3} x={230} y={CLUB.feetY} t={t} seed={24} face={FACE.happy} talk={0.4} pose={dancePose(t, 7)} gaze={{x: 0.4, y: 0}} rim={1.6} rimColor={clubHue(t, 3)} />
        <Friend i={0} x={860} y={CLUB.feetY} t={t} seed={21} face={FACE.happy} talk={0.4} pose={dancePose(t, 2)} gaze={{x: -0.4, y: 0}} rim={1.6} rimColor={clubHue(t, 1)} lightSide={-1} />
        <Him x={540} y={CLUB.feetY + 60} s={1.12} t={t} seed={3} face={{...FACE.wistful, lid: 0.25, wet: 0.3}} gaze={{x: 0.1, y: 0.55}} pose={{tilt: 6}} jacket={JACKET} rim={2} rimColor={P.violet} lightSide={-1} />
      </Plane>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 52%, rgba(0,0,0,0) 30%, rgba(8,4,26,0.55) 75%)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,4,26,0.8) 0%, rgba(8,4,26,0) 30%, rgba(8,4,26,0) 62%, rgba(8,4,26,0.85) 100%)'}} />
      <Titles phrase={[['¿LIBERTAD', KEY.free], ['O DISTRACCIÓN?', KEY.soul]]} phraseTop={1360} accent={P.fuchsia} />
    </AbsoluteFill>
  );
};
