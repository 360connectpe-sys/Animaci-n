import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, ease, prog} from '../../por-esos-ojos/core/anim';
import {Partner, Protagonist} from '../components/Toon';
import {Room, SOFA, TABLE, Table} from '../env/Places';
import {C, Stage, camKf} from './Stage';

/** 3 — Normal days: (a) sleepy morning coffee at the table, (b) tired sunset on the sofa. */
export const Scene3: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const k = ease(clamp((lt - 5.8) / 0.8));
  const lean = prog(lt, 7.8, 8.6);
  const seatT = {seated: true, seatH: TABLE.seatH};
  const seatS = {seated: true, seatH: SOFA.seatH};
  const lap = (x: number) => ({handL: {x: -46, y: -150}, handR: {x: 46, y: -150}, ...(x ? {} : {})});
  return (
    <AbsoluteFill>
      {k < 1 && (
        <AbsoluteFill>
          <Stage cam={camKf(lt, [[0, C(540, 1330, 1.12)], [6.6, C(540, 1320, 1.18)]])} grade="#fff2d6" gradeAmt={0.15}>
            <Room t={t} mood="morning" furniture="none" />
            <Protagonist x={390} y={TABLE.feetY} t={t} seed={3} cup expression="sleepy" pose={seatT} closeEyes={0.15 * Math.max(0, Math.sin(t * 0.8))} />
            <Partner x={690} y={TABLE.feetY} t={t} seed={6} cup expression={lt > 2.6 ? 'calm' : 'sleepy'} facing="front" pose={seatT} />
            <Table t={t} />
          </Stage>
        </AbsoluteFill>
      )}
      {k > 0 && (
        <AbsoluteFill style={{opacity: k}}>
          <Stage cam={camKf(lt, [[5.8, C(545, 1360, 1.15)], [10.3, C(545, 1340, 1.25)]])} grade="#ff9a5e" gradeAmt={0.2}>
            <Room t={t} mood="sunset" furniture="sofa" />
            <Protagonist x={400} y={SOFA.feetY} t={t} seed={4} expression={lt > 8.0 ? 'sleepy' : 'calm'} pose={{...seatS, ...lap(0), tilt: 3 * lean, headX: 6 * lean}} warmLight={0.7} />
            <Partner x={690} y={SOFA.feetY} t={t} seed={7} expression="calm" pose={{...seatS, ...lap(1), tilt: -10 * lean, headX: -36 * lean, lean: -3 * lean}} warmLight={0.7} lightSide={-1} />
          </Stage>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
