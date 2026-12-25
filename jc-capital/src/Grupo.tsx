import React from 'react';
import {kf, lerp, pr, out} from './m';
import {Estrella} from './Objetos';
import {Cam, Capa, Fondo, Primer} from './Fondo';
import {Persona, Pose, camina, Id} from './Persona';
/** El dibujo de la postal: los cinco compañeros se juntan y saludan. */
const CX = 620;
const SITIO: [Id, number, number, number][] = [['A', -286, -40, 1], ['C', 0, -60, 1], ['B', 286, -40, 1], ['E', -132, 96, 1.04], ['D', 146, 104, 1.02]];
export const Grupo: React.FC<{t: number}> = ({t: real}) => {
  const VIVE = 19.62, t = Math.max(real, VIVE), k = pr(t, 19.7, 20.35), sal = pr(t, 20.75, 21.1);
  const c: Cam = {x: CX, y: -455, z: kf(t, [[19.7, 1.14], [21.1, 1.21]])};
  return (
    <g>
      <Fondo c={c} t={t} arbol={CX + 10} />
      <Capa c={c} d={1}>
        {SITIO.map(([id, x, y, s], i) => {
          const abierto = x * 1.32 + (x > 0 ? 26 : x < 0 ? -26 : 0), px = CX + lerp(abierto, x, k), dir = x > 0 ? -1 : 1, anda = k > 0 && k < 1 && x !== 0;
          const L = i !== 2 && i !== 4, ola = Math.sin(t * 10.5 + i * 0.9) * 26, lado = L ? -1 : 1;
          const alto = {x: lado * (168 + ola), y: -640 - Math.abs(ola) * 0.3};
          const mano = (q: number) => ({x: q * 134, y: -290});
          const sube = pr(t, 20.7 + i * 0.05, 21.05 + i * 0.05, out);
          const p: Pose = {yaw: lerp(dir * 0.35 * (x === 0 ? 0 : 1), 0, k), tilt: Math.sin(t * 3 + i) * 2 + (x === 0 ? 0 : dir * 3 * k), lean: anda ? dir * 3 : dir * 1.5 * k * (x === 0 ? 0 : 1), boca: k > 0.6 || i % 2 ? 'risa' : 'dientes', ojos: (t > 20.45 + i * 0.03 && t < 20.7) || i === 1 && sal > 0.5 ? 'felices' : 'abiertos', ceja: 0.4,
            hl: L ? {x: lerp(-134, alto.x, sube), y: lerp(-290, alto.y, sube)} : mano(-1), hr: L ? mano(1) : {x: lerp(134, alto.x, sube), y: lerp(-290, alto.y, sube)}, ml: L && sube > 0.4 ? 'abierta' : 'puno', mr: !L && sube > 0.4 ? 'abierta' : 'puno', ...(anda ? camina(Math.abs(px - CX - abierto), dir, 58) : {})};
          return <Persona key={id} id={id} x={px} y={y} s={s} t={t} p={p} />;
        })}
        {real < 21.0 && <Estrella x={CX} y={-905 + Math.sin(t * 4) * 6} r={46} feliz={t > 20.4} giro={Math.sin(t * 3) * 6} brillo={0.9} />}
      </Capa>
      <Primer c={c} t={t} />
      {real < 20.1 && <g opacity={1 - pr(real, 19.55, 20.05)}><rect width={1080} height={1920} fill="#F3DDB4" opacity={0.42} /><path d="M0 0H1080V1920H0Z" fill="none" stroke="#FFF3DD" strokeWidth={70} /></g>}
      <rect width={1080} height={1920} fill="#FFF6E0" opacity={real > 20.42 && real < 20.75 ? 0.5 * (1 - pr(real, 20.48, 20.75)) : 0} />
    </g>
  );
};
