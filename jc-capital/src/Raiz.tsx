import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame} from 'remotion';
import {Persona} from './Persona';
import {Video} from './Video';
const Hoja: React.FC = () => {const t = useCurrentFrame() / 30; return <AbsoluteFill><svg viewBox="0 0 1920 1080"><rect width={1920} height={1080} fill="#25304f" />{(['A', 'B', 'C', 'D', 'E'] as const).map((id, i) => <Persona key={id} id={id} x={220 + i * 370} y={960} s={1.15} t={t + 1} p={[{boca: 'dientes'}, {}, {yaw: 0.5, mr: 'abierta', hr: {x: 170, y: -560}, boca: 'risa', ojos: 'felices'}, {boca: 'dientes'}, {yaw: -0.4, boca: 'risa', hl: {x: -150, y: -600}, ml: 'abierta'}][i] as any} />)}</svg></AbsoluteFill>;};
export const Raiz: React.FC = () => <><Composition id="NavidadJCCapital" component={Video} width={1080} height={1920} fps={30} durationInFrames={900} /><Composition id="Hoja" component={Hoja} width={1920} height={1080} fps={30} durationInFrames={1} /></>;
