import React from 'react';
import {clamp, inn, io, kf, lerp, out, pr, spr} from './m';
import {ALTO_ESTRELLA, BolsaArbol, BolsaGuitarras, BolsaLazo, BolsaNieve, Estela, Estrella, HOJA, LAZO, Postal} from './Objetos';
import {Cam, Capa, Fondo, Primer} from './Fondo';
import {Grupo} from './Grupo';
import {Persona, Pose, camina, loc, mezcla} from './Persona';
/** Posiciones en el mundo (u). Un solo local, los cinco en fila; la cámara sigue a la estrella. */
const X = {A: 0, B: 214, C: 622, D: 1062, E: 1446};
const BOLSA_CD = {x: 842, y: -338}, BOLSA_BC = {x: 418, y: -330}, NARIZ = {x: 208, y: -588};
const oferta = (t: number) => pr(t, 11.25, 11.75) - pr(t, 12.35, 12.95);
const bolsaCD = (t: number) => {const o = oferta(t), q = 1 + o * 0.34; return {x: BOLSA_CD.x + o * 6, y: BOLSA_CD.y - o * 44, s: q};};
const postal = (t: number) => {
  const b = bolsaCD(t);
  return {x: kf(t, [[14.9, b.x], [15.65, 1212], [16.45, 1212], [17.0, 1424], [18.25, 1424], [18.8, 1254]]), y: kf(t, [[14.2, b.y + 172], [14.8, -500], [14.95, -500], [15.65, -455], [16.45, -455], [17.0, -432], [18.25, -432], [18.8, -462]]), g: kf(t, [[14.2, 0], [14.6, -5], [15.6, 6], [16.5, 6], [17, 14], [18.3, 14], [18.8, 0]]), s: kf(t, [[14.2, 0.72], [18.3, 0.72], [18.85, 1]])};
};
type Tr = [number, number, number, number, number]; // inicio, fin, x, y, arco
const VUELO: Tr[] = [[1.0, 1.75, 872, -286, 10], [3.42, 3.62, 872, -322, 0], [3.62, 3.82, 872, -286, 0], [3.95, 4.52, NARIZ.x, NARIZ.y, 230], [5.92, 6.45, 330, -790, 60], [7.05, 7.62, BOLSA_BC.x + LAZO.x, BOLSA_BC.y + LAZO.y - 34, 90], [9.16, 10.1, BOLSA_CD.x, BOLSA_CD.y + ALTO_ESTRELLA, 560], [14.4, 14.75, 905, -690, 60], [15.0, 15.7, 1254, -830, 60], [18.3, 18.85, 1254, -608, 20]];
export const posEstrella = (t: number) => {
  let p = {x: BOLSA_CD.x, y: BOLSA_CD.y + ALTO_ESTRELLA};
  for (const [a, b, x, y, h] of VUELO) {if (t < a) break; const k = pr(t, a, b, h > 200 ? (q) => q * q * (3 - 2 * q) : io); p = {x: lerp(p.x, x, k), y: lerp(p.y, y, k) - Math.sin(Math.PI * k) * h};}
  if (t > 10.1 && t < 14.4) {const b = bolsaCD(t); p = {x: b.x, y: b.y + ALTO_ESTRELLA * b.s};}
  const flota = t > 1.75 && t < 3.4 ? 1 : (t > 6.45 && t < 7.05) || (t > 14.75 && t < 15) || (t > 15.7 && t < 18.3) ? 1 : 0;
  if (flota) p = {x: p.x, y: p.y + Math.sin(t * 5) * (t < 4 ? 2 : 9)};
  if (t > 7.62 && t < 9.16) p.y += hundir(t) * 22;
  return p;
};
const hundir = (t: number) => (t < 7.6 || t > 9.5 ? 0 : t < 8.85 ? 0.42 + 0.58 * Math.exp(-5 * (t - 7.6)) * Math.cos((t - 7.6) * 15) : t < 9.16 ? lerp(0.42, 1, pr(t, 8.85, 9.1)) : Math.exp(-9 * (t - 9.16)) * Math.cos((t - 9.16) * 26));
export const camara = (t: number): Cam => ({
  x: kf(t, [[0, 842], [3.85, 848], [4.5, 70], [5.85, 80], [6.75, 418], [9.25, 426], [10.1, 842], [14.85, 850], [15.6, 1252], [19.2, 1254], [19.95, 1254]]),
  y: kf(t, [[0, -168], [3.85, -176], [4.5, -430], [5.85, -440], [6.75, -372], [9.25, -372], [9.7, -470], [10.15, -350], [14.0, -345], [14.85, -400], [15.6, -390], [18.3, -390], [19.2, -462]]),
  z: kf(t, [[0, 4.7], [2.6, 4.45], [3.85, 4.2], [4.5, 1.9], [5.85, 1.98], [6.75, 1.72], [9.2, 1.8], [9.65, 1.5], [10.15, 1.7], [11.2, 1.72], [12, 1.86], [12.9, 1.72], [14.0, 1.82], [14.9, 1.72], [15.6, 1.72], [17.3, 1.84], [18.4, 1.78], [19.2, 2.3], [19.95, 1080 / HOJA.w]], io),
});
export const Escena: React.FC<{t: number}> = ({t}) => {
  const c = camara(t), e = posEstrella(t), b = bolsaCD(t), pc = postal(t);
  const mira = (x: number, y: number) => ({gx: clamp((e.x - x) / 200, -1, 1), gy: clamp((e.y - y) / 220, -1, 1)});
  // ---- A y B
  const susto = pr(t, 4.42, 4.6, out) - pr(t, 5.0, 5.2), risa = pr(t, 4.98, 5.2), giro = pr(t, 5.9, 6.6), bote = risa * Math.abs(Math.sin((t - 5) * 11)) * 7 * (1 - giro);
  const pA: Pose = {yaw: 0.35, tilt: 4 - risa * 6, lean: 2 - risa * 4, ceja: susto * 1.4, abre: 0.95 + susto * 0.35, boca: risa > 0.4 ? 'risa' : susto > 0.3 ? 'o' : 'dientes', ojos: risa > 0.4 && t < 6.6 ? 'felices' : 'abiertos', ...mira(0, -600), hl: {x: -120, y: -350 - bote}, ml: 'agarra', hr: {x: 112, y: -300}, nod: bote};
  const manoB = {x: lerp(-88, 330, giro), y: lerp(-492, -330, giro)};
  const h = hundir(t);
  const pB: Pose = {yaw: lerp(-0.12, 0.62, giro) - 0.5 * pr(t, 9.3, 9.8) * 0, tilt: lerp(-3 + risa * 7, 3, giro), lean: lerp(risa * -3, 4, giro), ceja: susto * 1.5 + pr(t, 7.5, 7.7) * 0.8, abre: 0.95 + susto * 0.3, ojos: t > 4.5 && t < 5.0 ? 'bizcos' : (risa > 0.3 && t < 5.9) || (t > 8.1 && t < 9.1) ? 'felices' : 'abiertos', boca: t > 4.45 && t < 4.95 ? 'o' : risa > 0.2 && t < 6.2 ? 'risa' : t > 7.6 && t < 7.95 ? 'o' : 'dientes', ...mira(214, -600), nod: bote * 0.8, hl: giro > 0 ? loc('B', X.B, {x: lerp(-88, BOLSA_BC.x - 88, giro), y: lerp(-492, BOLSA_BC.y + 70 + h * 6, giro)}) : loc('B', X.B, manoB), hr: giro > 0.02 ? loc('B', X.B, {x: lerp(334, BOLSA_BC.x - 24, giro), y: lerp(-290, BOLSA_BC.y - 14 + h * 6, giro)}) : undefined, mr: 'agarra', ml: giro > 0.5 ? 'plana' : 'plana', al: giro < 0.5 ? 160 : 10, ar: giro > 0.5 ? 80 : undefined};
  // ---- C
  const cx = X.C + 150 * (1 - pr(t, 5.6, 6.7, (k) => k * (2 - k))) * (t > 4.6 ? 1 : 0), vuelta = pr(t, 9.2, 9.95);
  const andaC = t > 5.6 && t < 6.7 ? camina((X.C + 150 - cx) / 1.08, -1) : {};
  const cBC: Pose = {yaw: -0.5, tilt: -3, lean: -2, boca: t > 7.6 && t < 7.95 ? 'o' : 'dientes', ojos: t > 8.2 && t < 9.1 ? 'felices' : 'abiertos', ceja: pr(t, 7.5, 7.7) * 0.8, ...mira(622, -690), hl: loc('C', cx, {x: BOLSA_BC.x + 26 + cx - X.C, y: BOLSA_BC.y - 14 + h * 6}), ml: 'agarra', al: 95, hr: undefined, ...andaC};
  const sorp = pr(t, 14.2, 14.5);
  const cCD: Pose = {yaw: lerp(0.5, 0.12, clamp(oferta(t))), tilt: 3, lean: 2, boca: sorp > 0.5 && t < 15 ? 'o' : t > 11.4 && t < 12.6 ? 'risa' : 'dientes', ojos: 'abiertos', ceja: 0.2 + sorp + pr(t, 13.2, 13.5) * 0.4, gx: lerp(0.9, 0, clamp(oferta(t))), gy: lerp(0.55, 0, clamp(oferta(t))) - sorp * 1.0, hr: loc('C', X.C, {x: b.x - 17 * b.s, y: b.y + 10 * b.s}), mr: 'agarra', ar: 95, hl: undefined};
  const pC = mezcla(cBC, cCD, t < 4.3 ? 1 : vuelta);
  // ---- D
  const habla = pr(t, 10.2, 10.45) - pr(t, 11.1, 11.35), saca = pr(t, 14.15, 14.4), aE = pr(t, 14.95, 15.5), abrazo = pr(t, 16.55, 17.1) - pr(t, 18.2, 18.7), abre = pr(t, 18.4, 18.8);
  const dx = kf(t, [[16.45, X.D], [17.05, 1158], [18.2, 1158], [18.75, 1090]]), ex = kf(t, [[16.4, X.E], [17.05, 1364], [18.2, 1364], [18.75, 1470]]);
  const luz = pr(t, 13.05, 14.2, (k) => k);
  let pD: Pose = {yaw: lerp(-0.45, 0, clamp(oferta(t))), tilt: Math.sin(t * 5) * 3 * habla, lean: -1, boca: habla > 0.3 ? (Math.sin(t * 13) > -0.2 ? 'risa' : 'dientes') : t > 11.4 && t < 12.5 ? 'risa' : t > 14.2 && t < 14.75 ? 'o' : 'dientes', ceja: 0.2 + habla * 0.5 + pr(t, 13.1, 13.4) * 0.5 * (1 - aE) + sorp * 0.6 * (1 - aE), gx: lerp(-0.85, 0, clamp(oferta(t))), gy: lerp(0.5, 0, clamp(oferta(t))) - sorp * 0.6, abre: 1 + sorp * 0.2 * (1 - aE),
    hl: loc('D', dx, {x: b.x + 17 * b.s, y: b.y + 10 * b.s}), ml: 'agarra', al: 85, hr: habla > 0 ? {x: lerp(134, 176 + Math.sin(t * 6.5) * 26, habla), y: lerp(-290, -470 + Math.cos(t * 6.5) * 30, habla)} : oferta(t) > 0 ? {x: lerp(134, 160, oferta(t)), y: lerp(-290, -400, oferta(t))} : undefined, mr: habla > 0.3 || oferta(t) > 0.3 ? 'abierta' : 'puno'};
  const suelto = pr(t, 19.12, 19.5);
  const agarre = {x: pc.x - 6, y: pc.y + 70 * pc.s};
  if (saca > 0) pD = {...pD, hl: loc('D', dx, {x: lerp(b.x + 17, Math.min(agarre.x - 20, 1100), saca), y: lerp(b.y + 10, agarre.y, saca)}), al: -90};
  if (aE > 0) pD = mezcla(pD, {yaw: 0.5, tilt: -2, lean: 2 * abrazo, boca: 'dientes', gx: 0.8, gy: 0, ceja: 0.4, hl: loc('D', dx, {x: dx - 118, y: -300}), hr: loc('D', dx, {x: pc.x - 30, y: agarre.y}), mr: 'agarra', ml: 'puno'}, aE);
  if (abrazo > 0) pD = mezcla(pD, {yaw: 0.55, tilt: 8, lean: 3, boca: 'sonrisa', ojos: 'felices', ceja: 0.4, hl: loc('D', dx, {x: ex - 58, y: -360}), hr: loc('D', dx, {x: ex + 50, y: -420}), mr: 'plana', ar: 25}, abrazo);
  if (t > 18.35) pD = mezcla(pD, {yaw: 0.4, tilt: 4, lean: 3, boca: 'risa', gx: 0.7, gy: 0.75, ceja: 0.7, hl: loc('D', dx, {x: pc.x - HOJA.w / 2 - 4 - 40 * pr(t, 18.9, 19.3), y: pc.y + 74}), ml: 'agarra', hr: loc('D', dx, {x: lerp(pc.x - 40, dx + 76, suelto), y: lerp(pc.y + 104, -285, suelto)}), mr: 'agarra'}, abre);
  pD = {...pD, ...(t > 16.45 && t < 17.05 ? camina(dx - X.D, 1, 60) : t > 18.2 && t < 18.75 ? camina(1158 - dx, -1, 60) : {}), crouch: 0};
  // ---- E: se vuelve como en el clip 14
  const ve = pr(t, 15.2, 15.85);
  const nieve = {x: lerp(ex - 14, ex + 88, pr(t, 16.0, 16.5)), y: lerp(-316, -262, pr(t, 16.0, 16.5))};
  let pE: Pose = {yaw: lerp(0.85, -0.5, ve), tilt: lerp(4, -3, ve), boca: ve > 0.7 ? 'risa' : 'sonrisa', ojos: 'abiertos', gx: lerp(0.8, -0.8, ve), ceja: ve * 0.6, hr: loc('E', ex, {x: nieve.x + 8, y: nieve.y + 6}), mr: 'agarra', ar: 90, hl: loc('E', ex, {x: ex - 20, y: -310}), ml: 'agarra', al: 90};
  const suelta = pr(t, 16.0, 16.4);
  if (suelta > 0) pE = mezcla(pE, {...pE, hl: loc('E', ex, {x: ex - 150, y: -440}), ml: 'abierta', al: undefined, lean: -2}, suelta);
  if (abrazo > 0) pE = mezcla(pE, {...pE, yaw: -0.55, tilt: -8, lean: -3, boca: 'sonrisa', ojos: 'felices', hl: loc('E', ex, {x: dx - 38, y: -400}), ml: 'plana', al: 165}, abrazo);
  if (t > 18.35) pE = mezcla(pE, {...pE, yaw: -0.4, tilt: -4, lean: -3, boca: 'risa', ojos: 'abiertos', gx: -0.7, gy: 0.6, ceja: 0.8, hl: loc('E', ex, {x: lerp(pc.x + HOJA.w / 2 + 4, ex - 122, suelto), y: lerp(pc.y + 104, -285, suelto)}), ml: 'agarra', al: undefined}, abre);
  pE = {...pE, ...(t > 16.4 && t < 17.05 ? camina((X.E - ex) / 0.89, -1, 64) : t > 18.2 && t < 18.75 ? camina((ex - 1364) / 0.89, 1, 64) : {})};
  const enAbrazo = t > 16.5 && t < 18.5, conC = t < 4.3 || t > 9.6;
  // ---- estrella
  const inclina = pr(t, 2.85, 3.1) - pr(t, 3.2, 3.42), pega = 1 - pr(t, 1.0, 1.5);
  const rE = kf(t, [[1, 30], [1.6, 33], [2.85, 33], [3.1, 40], [3.45, 36], [3.9, 34], [4.5, 19], [6, 19], [6.4, 30], [9.2, 34], [10.1, 30]]) * (t > 10.1 && t < 14.4 ? b.s : 1);
  const caida = (a: number) => (t > a ? Math.exp(-7 * (t - a)) * Math.cos((t - a) * 24) : 0);
  const sq = 1 - 0.32 * caida(4.52) - 0.34 * caida(7.62) - 0.25 * caida(10.1) + (t > 3.3 && t < 3.45 ? -0.15 : 0) - (t > 8.85 && t < 9.16 ? 0.3 * pr(t, 8.85, 9.1) : 0);
  const vuela = VUELO.some(([a, z, , , q]) => q >= 60 && t > a && t < z), giroE = VUELO.reduce((g, [a, z, , , q]) => g + (q >= 60 ? 360 * pr(t, a, z) : 0), 0) + inclina * 16 + Math.sin(t * 3) * 4 * (1 - pega);
  const estrella = <><Estela pos={posEstrella} t={t} r={rE} dur={t < 5 ? 0.42 : 0.55} /><Estrella x={e.x} y={e.y + inclina * 7} r={rE} giro={giroE} sq={sq * (1 - inclina * 0.12)} ojos={kf(t, [[0.35, 0], [0.55, 1.05], [0.72, 0.1], [0.86, 1]])} feliz={vuela || inclina > 0.5 || (t > 8.0 && t < 8.7) || (t > 16.8 && t < 18.2)} doblez={Math.sin(pr(t, 0.95, 1.6) * Math.PI)} brillo={0.45 + 0.5 * pr(t, 14.0, 14.3)} gx={t > 11 && t < 14 ? 0 : t < 4 ? 0 : t < 6 ? 0 : 0.6} /></>;
  const zPostal = <g transform={`translate(${pc.x} ${pc.y}) rotate(${pc.g}) scale(${pc.s})`}><Postal abre={pr(t, 18.95, 19.4)} cinta={1 - pr(t, 18.72, 18.95)}>
    <clipPath id="hoja"><rect x={-HOJA.w / 2} y={-HOJA.h / 2} width={HOJA.w} height={HOJA.h} /></clipPath><g clipPath="url(#hoja)"><g transform={`scale(${HOJA.w / 1080}) translate(-540 -960)`}><Grupo t={t} /></g></g></Postal></g>;
  const bolsaD = <g transform={`translate(${b.x} ${b.y}) scale(${b.s})`}><BolsaArbol luz={luz} t={t} /></g>;
  const D = <Persona id="D" x={dx} t={t} p={pD} sin={enAbrazo ? ['R'] : []} />;
  return (
    <g>
      <Fondo c={c} t={t} />
      <Capa c={c} d={1}>
        {t < 9.9 && <>
          <Persona id="B" x={X.B} t={t} p={pB} atras={['L']} sin={giro > 0.5 ? ['L', 'R'] : ['R']} />
          <Persona id="A" x={X.A} t={t} p={pA} atras={['R']} enL={<BolsaGuitarras />} />
          {giro < 0.35 && <Persona id="B" x={X.B} t={t} p={pB} solo="manoL" />}
          {giro <= 0.5 && <Persona id="B" x={X.B} t={t} p={pB} solo="R" />}
        </>}
        <Persona id="C" x={cx} t={t} p={pC} sin={conC ? ['R'] : ['L']} />
        {t < 10.2 && t > 4.4 && <g transform={`translate(${BOLSA_BC.x + cx - X.C} ${BOLSA_BC.y + h * 6}) rotate(${h * -2})`}><BolsaLazo h={h} t={t} /></g>}
        {t < 9.9 && giro > 0.5 && <><Persona id="B" x={X.B} t={t} p={pB} solo="L" /><Persona id="B" x={X.B} t={t} p={pB} solo="R" /></>}
        {!conC && <Persona id="C" x={cx} t={t} p={pC} solo="L" />}
        {t < 15.0 && D}
        {t > 14.15 && t < 15.0 && zPostal}
        {bolsaD}
        {conC && <Persona id="C" x={cx} t={t} p={pC} solo="R" />}
        {t < 15 && <Persona id="D" x={dx} t={t} p={pD} solo="L" />}
        {t >= 15.0 && <>
          {t < 15.7 && <Persona id="D" x={dx} t={t} p={pD} solo="L" />}
          {D}
          {t < 18.7 && zPostal}{enAbrazo && <Persona id="D" x={dx} t={t} p={pD} solo="R" />}{!enAbrazo && t < 18.7 && <Persona id="D" x={dx} t={t} p={pD} solo="manoR" />}
          <Persona id="E" x={ex} t={t} p={pE} sin={['L']} enR={<g transform={`rotate(${Math.sin(t * 3) * 2}) translate(-4 2)`}><BolsaNieve /></g>} />
          {t >= 18.7 && zPostal}
          {t >= 18.7 && <Persona id="D" x={dx} t={t} p={pD} solo="manoR" />}
          {!enAbrazo && t > 18.7 && <Persona id="D" x={dx} t={t} p={pD} solo="manoL" />}
          <Persona id="E" x={ex} t={t} p={pE} solo="L" />
        </>}
        {estrella}
      </Capa>
      <Primer c={c} t={t} />
    </g>
  );
};
