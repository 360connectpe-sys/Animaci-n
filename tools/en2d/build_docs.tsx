/** Genera timeline.json, STORYBOARD.md y el SRT a partir de los mismos datos que usa el render. */
import fs from 'fs';
import {SHOTS, FPS, TOTAL} from '../../src/en2d/data/timeline';
import words from '../../src/en2d/data/words.json';
const [docs, ent, evf] = process.argv.slice(2);
const TR: Record<string, string> = {corte: 'corte', iris: 'iris con aro dorado, 0,55 s', empuje: 'empuje lateral, 0,40 s', fundido: 'fundido, 0,80 s'};
type W = [number, number, string];
const W = (words as any[]).flatMap((s) => s.words as W[]);
const es: Record<string, string> = {thud: 'golpe grave', ratchet: 'trinquete', metal: 'metal', creak: 'crujido', pop: 'aparición', ding: 'campana', paper: 'papel', whoosh: 'aire', riser: 'subida', count: 'contador', step: 'pasos', tick: 'clic/reloj', engine: 'motor', amb: 'ambiente', birds: 'aves', noise: 'pala y tierra'};
const ev: [number, string][] = JSON.parse(fs.readFileSync(evf, 'utf8')).map(([t, k]: [number, string]) => [t, es[k]]);
const tl = SHOTS.map((s) => {
  const a = s.start / FPS, b = s.end / FPS, r = s.row;
  return {id: s.id, secuencia: s.seq, inicio_s: +a.toFixed(4), fin_exclusivo_s: +b.toFixed(4), cuadro_inicial: s.start, cuadro_final_exclusivo: s.end, cuadros: s.end - s.start,
    frase: W.filter((w) => (w[0] + w[1]) / 2 >= a && (w[0] + w[1]) / 2 < b).map((w) => w[2].trim()).join(' '),
    personajes: r[5] ? r[5].split(',') : [], entorno: r[6], accion_principal: r[7], accion_secundaria: r[8], camara: r[9], luz: r[10], transicion_entrada: TR[s.tr],
    sonidos: [...new Set(ev.filter((e) => e[0] >= a - 0.1 && e[0] < b - 0.1).map((e) => e[1]))]};
});
tl.forEach((x, i) => {if (x.cuadro_inicial !== (i ? tl[i - 1].cuadro_final_exclusivo : 0)) throw new Error('hueco en ' + x.id);});
if (tl[tl.length - 1].cuadro_final_exclusivo !== TOTAL) throw new Error('total');
fs.writeFileSync(`${docs}/timeline.json`, JSON.stringify({fps: FPS, cuadros: TOTAL, planos: tl}, null, 1));
fs.writeFileSync(`${docs}/STORYBOARD.md`, `# Storyboard · TODO EN 2D EP01\n\n${tl.length} planos en 25 secuencias. Tiempos medidos sobre la voz. Generado por \`tools/en2d/build_docs.tsx\`.\n\n` + [...new Set(tl.map((x) => x.secuencia))].map((q) => `## Secuencia ${q}\n\n| Plano | Inicio | Dur. | Frase | Entorno y acción | Cámara · luz | Entrada |\n|---|---|---|---|---|---|---|\n` + tl.filter((x) => x.secuencia === q).map((x) => `| ${x.id} | ${x.inicio_s.toFixed(2)} | ${(x.cuadros / FPS).toFixed(2)} s | ${x.frase || '(pausa)'} | **${x.entorno}.** ${x.accion_principal}${x.accion_secundaria ? '; ' + x.accion_secundaria : ''} | ${x.camara} · ${x.luz} | ${x.transicion_entrada} |`).join('\n')).join('\n\n') + '\n');
// ---- SRT: correcciones ortográficas de la transcripción; la voz no cambia
const fix = (t: string) => t.replace('Todo en 2D', 'TODO EN 2D').replace('banco Dar y Salam', 'banco Dar es Salaam').replace('Kusay', 'Qusay').replace('1,350', '1.350').replace(/Número (\d)\. /, 'Número $1. ').replace('historias, bueno, en realidad solamente dos, tres robos', 'historias... Bueno, en realidad solamente dos. Tres robos');
type C = {a: number; b: number; w: string[]};
const cues: C[] = [];
for (const s of words as any[]) {
  // dentro de un segmento, el texto corregido se reparte por palabras; las sustituciones conservan el número de palabras
  // une las cifras que el transcriptor parte en dos («1» «.000») y completa la puntuación
  const raw = (s.words as W[]).reduce<W[]>((o, w) => {const k = w[2].trim(); if (/^[.,]\d/.test(k) && o.length) {const q = o[o.length - 1]; o[o.length - 1] = [q[0], w[1], q[2].trim() + k.replace(',', '.')];} else o.push([w[0], w[1], k]); return o;}, []);
  {const z = raw[raw.length - 1]; if (!/[.?!,]$/.test(z[2])) z[2] += /mundo$/.test(z[2]) ? ',' : '.';}
  let toks = fix(raw.map((w) => w[2].trim()).join(' ')).split(' ');
  if (toks.length !== raw.length) throw new Error(`palabras ${raw.length}≠${toks.length}: ${toks.join(' ')}`);
  // 1) frases; 2) si una frase pasa de 74 caracteres, partes equilibradas que prefieren comas y pausas
  const ends: number[] = [];
  toks.forEach((k, i) => {if (i === toks.length - 1 || (/[.?!]$/.test(k) && toks[0] !== 'Número') || (toks[0] === 'Número' && i > 2 && /[.?!]$/.test(k))) ends.push(i + 1);});
  let st = 0;
  for (const en of ends) {
    const L = (i: number, j: number) => toks.slice(i, j).join(' ').length;
    const n = Math.ceil(L(st, en) / 74), ideal = L(st, en) / n;
    const memo = new Map<string, [number, number[]]>();
    const go = (i: number, k: number): [number, number[]] => {
      const cost = (l: number) => ((l - ideal) / 8) ** 2 + (l > 80 ? 500 : 0);
      if (k === 1) return [cost(L(i, en)), [en]];
      const key = i + '/' + k; if (memo.has(key)) return memo.get(key)!;
      let best: [number, number[]] = [1e9, [en]];
      for (let j = i + 1; j <= en - k + 1; j++) {
        const pen = (/,$/.test(toks[j - 1]) ? -14 : 0) - Math.min(8, (raw[j][0] - raw[j - 1][1]) * 25) + (/^(de|del|la|el|los|las|un|una|que|y|a|en|al|su|sus|por|con|para|de\b|más|tres|este|aquel|semejante)$/i.test(toks[j - 1]) ? 14 : 0);
        const r = go(j, k - 1), v = cost(L(i, j)) + pen + r[0];
        if (v < best[0]) best = [v, [j, ...r[1]]];
      }
      memo.set(key, best); return best;
    };
    let i0 = st; for (const j of go(st, n)[1]) {cues.push({a: raw[i0][0], b: raw[j - 1][1], w: toks.slice(i0, j)}); i0 = j;}
    st = en;
  }
}
const ts = (x: number) => {const m = Math.round(x * 1000); const p = (n: number, l = 2) => String(n).padStart(l, '0'); return `${p(Math.floor(m / 3600000))}:${p(Math.floor(m / 60000) % 60)}:${p(Math.floor(m / 1000) % 60)},${p(m % 1000, 3)}`;};
const two = (w: string[]) => {const t = w.join(' '); if (t.length <= 42) return t; let best = 1, d = 1e9; for (let i = 1; i < w.length; i++) {const l = w.slice(0, i).join(' ').length; const e = Math.abs(l - (t.length - l)) - (/[,.?!]$/.test(w[i - 1]) ? 8 : 0) + (/^(de|del|la|el|los|las|un|una|que|y|a|en|al|su|por|con)$/i.test(w[i - 1]) ? 6 : 0); if (e < d) {d = e; best = i;}} return w.slice(0, best).join(' ') + '\n' + w.slice(best).join(' ');};
const out = cues.map((c, i) => {const nx = cues[i + 1]?.a ?? TOTAL / FPS; const e = Math.min(nx - 0.04, Math.max(c.b + 0.25, c.a + 1)); const s = two(c.w); if (s.split('\n').some((l) => l.length > 44)) console.log('larga:', s); return `${i + 1}\n${ts(c.a)} --> ${ts(e)}\n${s}\n`;});
fs.writeFileSync(`${ent}/TODO_EN_2D_EP01.srt`, out.join('\n'));
const cps = cues.map((c, i) => c.w.join(' ').length / Math.max(0.3, Math.min((cues[i + 1]?.a ?? 381) - 0.04, Math.max(c.b + 0.25, c.a + 1)) - c.a));
console.log(tl.length, 'planos;', cues.length, 'subtítulos; máx', Math.max(...cps).toFixed(1), 'car/s; planos sin sonido propio:', tl.filter((x) => !x.sonidos.length).map((x) => x.id).join(' '));
