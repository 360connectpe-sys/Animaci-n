import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character, EXPR, HER, HIM, Head, POSE_STAND} from '../characters/Character';
import {PAL} from '../core/theme';

/** Review sheet: both characters (him in both outfits) and the nine expressions. */
export const CharacterSheet: React.FC = () => {
  const names = Object.keys(EXPR);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#1b2436, #101827)'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <rect x={0} y={1010} width={1080} height={910} fill="#f1e9dc" />
        <Character uid="cs1" look={{...HIM, beanie: true}} x={190} y={960} pose={{...POSE_STAND, headTurn: 0.15}} e={EXPR.neutral} scale={0.92} />
        <Character uid="cs2" look={{...HIM, outfit: 'elegant'}} x={540} y={960} pose={{...POSE_STAND, armF: [20, 40], headTurn: 0.1}} e={EXPR.empty} scale={0.92} />
        <Character uid="cs3" look={HER} x={890} y={960} facing={-1} pose={{...POSE_STAND, headTurn: 0.15}} e={EXPR.happy} scale={0.92} />
        {names.map((n, i) => {
          const x = 180 + (i % 3) * 360;
          const yy = 1170 + Math.floor(i / 3) * 280;
          return (
            <g key={n}>
              <g transform={`translate(${x} ${yy}) scale(0.85)`}>
                <Head uid={`ex${i}`} look={i % 2 ? HER : HIM} noBackHair={false} e={EXPR[n]} turn={0.1} />
              </g>
              <text x={x} y={yy + 122} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={700} fontSize={26} fill="#3a3f4b">
                {n}
              </text>
            </g>
          );
        })}
        <text x={540} y={70} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={44} fill={PAL.cream}>
          Por Esos Ojos — personajes
        </text>
      </svg>
    </AbsoluteFill>
  );
};
