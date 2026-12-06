import React from 'react';
import {AbsoluteFill} from 'remotion';
import {lerp, prog} from '../../por-esos-ojos/core/anim';
import {Partner, Protagonist} from '../components/Toon';
import {Rooftop} from '../env/Places';
import {C, Stage} from './Stage';

/** 7 — Closing: sitting together on a rooftop under the stars (frontal faces); very slow zoom out, then fade to black. */
export const Scene7: React.FC<{t: number; lt: number; dur: number}> = ({t, lt, dur}) => {
  const z = lerp(1.06, 1.0, prog(lt, 0, dur));
  const lean = prog(lt, 1.5, 3.0);
  const seat = {seated: true, seatH: 150};
  return (
    <AbsoluteFill>
      <Stage cam={C(540, 1180, z)} grade="#2a2f60" gradeAmt={0.15}>
        <Rooftop t={t} />
        {/* wooden bench they share */}
        <rect x={290} y={1392} width={520} height={34} rx={10} fill="#5a3f33" stroke="#0E0E16" strokeWidth={7} />
        <rect x={300} y={1400} width={500} height={8} rx={4} fill="#7a5644" opacity={0.7} />
        {[330, 740].map((x) => <rect key={x} x={x} y={1424} width={30} height={118} rx={6} fill="#3e2b24" stroke="#0E0E16" strokeWidth={6} />)}
        <ellipse cx={550} cy={1546} rx={300} ry={18} fill="#000" opacity={0.3} />
        <Protagonist x={420} y={1540} t={t} seed={14} shadow={false} expression={lt > 3 ? 'calm' : 'smile'} facing={lt < 3 ? 'up' : 'front'} warmLight={0.3} pose={{...seat, tilt: 4 * lean, headX: 6 * lean}} />
        <Partner x={680} y={1540} t={t} seed={15} shadow={false} expression={lt > 3 ? 'tender' : 'smile'} facing={lt < 3 ? 'up' : 'front'} warmLight={0.3} pose={{...seat, tilt: -9 * lean, headX: -22 * lean, lean: -3 * lean}} />
      </Stage>
      <AbsoluteFill style={{background: '#000', opacity: prog(lt, dur - 1.6, dur - 0.1)}} />
    </AbsoluteFill>
  );
};
