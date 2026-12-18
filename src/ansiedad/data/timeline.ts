/**
 * «Ansiedad» (Fuerza Regida) — «Una doble vida emocional» — Lo que fuimos (@terecordehoy).
 * Voice: public/ansiedad/audio/voz.wav = the original Google AI Studio WAV (93.03 s), untouched.
 * Times are seconds on that file (faster-whisper timings in data/vozWords.ts). Edit here to re-sync.
 */
import {VOZ_WORDS} from './vozWords';

export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const VOICE_FILE = 'ansiedad/audio/voz.wav';
/** The song from the video the user sent (0–54.3 s, then 2–48 s crossfaded) as the background bed. */
export const MUSIC_FILE = 'ansiedad/audio/ansiedad.wav';
export const SONG = {title: 'ANSIEDAD', artist: 'FUERZA REGIDA'};
export const VOICE_END = 93.03;
export const LAST_WORD = 92.9;
export const DURATION = 96.5;
export const DURATION_FRAMES = Math.round(DURATION * FPS);
export const MUSIC = {under: 0.22, pause: 0.38, party: 0.42, room: 0.18, tail: 0.5};

export const SHOW = {magenta: '#E83E8C', electric: '#397BFF', cyan: '#38D9E6', orange: '#FF9A56', violet: '#8054D6'};
export const ALONE = {midnight: '#101B38', petrol: '#19465B', lavender: '#8D91BD', slate: '#53677F', warm: '#FFC27A'};
export const MEM = {gold: '#FFD28A', pink: '#F5A3A8', green: '#79B89B', cream: '#FFF0D5', sky: '#9AD9EF'};
export const KEY = {fake: '#E83E8C', notif: '#38D9E6', void: '#8D91BD', love: '#F5A3A8', back: '#FFD28A', hope: '#9AD9EF', no: '#FF5A6E'};

export const silenceAt = (t: number) => {
  let d = Infinity;
  for (const [a, b] of VOZ_WORDS) {
    if (t >= a - 0.1 && t <= b + 0.15) return 0;
    d = Math.min(d, Math.abs(t - a), Math.abs(t - b));
  }
  return d;
};

export type Scene = {id: number; from: number; to: number; voice: string; keys: [string, string][]};
export const SCENES: Scene[] = [
  {id: 1, from: 0, to: 8.0, voice: '¿Cuántas veces dijiste que ya no te importaba esa persona, cuando en realidad seguías esperando que te escribiera?', keys: [['YA NO TE IMPORTABA', KEY.fake], ['SEGUÍAS ESPERANDO', KEY.notif]]},
  {id: 2, from: 8.0, to: 14.9, voice: '¿Empezaste a salir más, a conocer otras personas y a sonreír como si nada hubiera pasado?', keys: [['SONREÍR', KEY.fake]]},
  {id: 3, from: 14.9, to: 19.1, voice: 'Y quizás todos pensaron que finalmente habías logrado superarla,', keys: [['SUPERARLA,', KEY.fake]]},
  {id: 4, from: 19.1, to: 26.0, voice: 'pero nadie sabía lo que sucedía cuando regresabas a casa y te quedabas a solas con tus pensamientos.', keys: [['A SOLAS', KEY.void]]},
  {id: 5, from: 26.0, to: 32.6, voice: 'Seguías mirando el celular, esperando una notificación que probablemente nunca llegaría.', keys: [['NOTIFICACIÓN', KEY.notif]]},
  {id: 6, from: 32.6, to: 38.7, voice: 'Intentabas encontrar en otras personas aquello que solamente sentías cuando estabas con ella,', keys: [['CON ELLA,', KEY.love]]},
  {id: 7, from: 38.7, to: 46.4, voice: 'pero ninguna conversación, ninguna salida y ningún abrazo conseguían llenar ese vacío.', keys: [['VACÍO.', KEY.void]]},
  {id: 8, from: 46.4, to: 55.0, voice: 'Lo más triste era que, si esa persona volvía a buscarte, probablemente olvidarías todas las veces que prometiste no volver,', keys: [['VOLVÍA', KEY.back], ['NO VOLVER,', KEY.no]]},
  {id: 9, from: 55.0, to: 61.0, voice: 'porque todavía la amabas, aunque estuvieras cansado de sufrir por ella.', keys: [['TODAVÍA LA AMABAS,', KEY.love]]},
  {id: 10, from: 61.0, to: 68.1, voice: 'Te dolía tenerla cerca, pero también te dolía imaginar una vida en la que ya no estuviera.', keys: [['TE DOLÍA', KEY.no]]},
  {id: 11, from: 68.1, to: 75.6, voice: 'Y así terminaste viviendo, entre las ganas de olvidarla y la esperanza de que algún día regresara,', keys: [['OLVIDARLA', KEY.void], ['ESPERANZA', KEY.hope]]},
  {id: 12, from: 75.6, to: 87.0, voice: 'porque a veces no extrañamos solamente a una persona, también extrañamos aquella versión de nosotros mismos que era feliz cuando estaba a su lado.', keys: [['VERSIÓN DE NOSOTROS MISMOS', KEY.back], ['FELIZ', KEY.love]]},
  {id: 13, from: 87.0, to: DURATION, voice: 'Y tú, si esa persona te escribiera esta noche, ¿tendrías el valor de no responderle?', keys: []},
];
export const FINAL_FROM = 87.0;
export const sceneAt = (t: number) => SCENES.find((s) => t < s.to) ?? SCENES[SCENES.length - 1];

const norm = (s: string) => s.toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-ZÑ ]/g, '');

/* ---------- align every script token to a voice time (LCS on normalised words, interpolate the rest) */
const TOKENS: {scene: number; text: string}[] = SCENES.flatMap((sc) => (sc.voice ? sc.voice.split(/\s+/) : []).map((text) => ({scene: sc.id, text})));
const TIMES = (() => {
  const A = TOKENS.map((x) => norm(x.text));
  const B = VOZ_WORDS.map((w) => norm(w[2]));
  const L = Array.from({length: A.length + 1}, () => new Array<number>(B.length + 1).fill(0));
  for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const st: (number | null)[] = A.map(() => null);
  const en: (number | null)[] = A.map(() => null);
  for (let i = 0, j = 0; i < A.length && j < B.length; ) {
    if (A[i] === B[j]) {
      st[i] = VOZ_WORDS[j][0];
      en[i] = VOZ_WORDS[j][1];
      i++;
      j++;
    } else if (L[i + 1][j] >= L[i][j + 1]) i++;
    else j++;
  }
  const fill = (arr: (number | null)[]) =>
    arr.map((v, i) => {
      if (v !== null) return v;
      let p = i - 1;
      while (p >= 0 && arr[p] === null) p--;
      let n = i + 1;
      while (n < arr.length && arr[n] === null) n++;
      const pv = p >= 0 ? (arr[p] as number) : 0;
      const nv = n < arr.length ? (arr[n] as number) : LAST_WORD;
      return pv + ((nv - pv) * (i - p)) / (n - p);
    });
  return {S: fill(st), E: fill(en)};
})();
/** Start time of the n-th occurrence of a word inside a scene's script. */
export const wordAt = (scene: number, word: string, nth = 0) => {
  let c = 0;
  for (let i = 0; i < TOKENS.length; i++)
    if (TOKENS[i].scene === scene && norm(TOKENS[i].text) === norm(word)) {
      if (c === nth) return TIMES.S[i];
      c++;
    }
  throw new Error(`wordAt: «${word}» #${nth} not in scene ${scene}`);
};
/** Time at which the voice says the token ending a scene phrase (end time). */
export const wordEnd = (scene: number, word: string, nth = 0) => {
  let c = 0;
  for (let i = 0; i < TOKENS.length; i++)
    if (TOKENS[i].scene === scene && norm(TOKENS[i].text) === norm(word)) {
      if (c === nth) return TIMES.E[i];
      c++;
    }
  throw new Error(`wordEnd: «${word}» not in scene ${scene}`);
};

/* ---------- subtitle cues (until «Y tú»): 2–4 words, split at punctuation, keywords coloured */
const FN = new Set(['DE', 'EL', 'LA', 'LAS', 'LOS', 'EN', 'A', 'QUE', 'Y', 'TU', 'TUS', 'UNA', 'UN', 'DEL', 'POR', 'CON', 'SIN', 'SU', 'NO', 'NI', 'AL', 'ESA', 'ESE']);
export type Cue = {from: number; to: number; words: {text: string; color: string | null; at: number}[]};
export const CUES: Cue[] = (() => {
  const out: Cue[] = [];
  let base = 0;
  SCENES.forEach((sc) => {
    const tokens = sc.voice ? sc.voice.split(/\s+/) : [];
    const idx = tokens.map((_, i) => base + i);
    base += tokens.length;
    if (sc.id >= 13 || !sc.voice) return;
    const col: (string | null)[] = tokens.map(() => null);
    sc.keys.forEach(([k, c]) => {
      const kw = norm(k).split(' ');
      for (let i = 0; i + kw.length <= tokens.length; i++) if (kw.every((w, j) => norm(tokens[i + j]) === w)) for (let j = 0; j < kw.length; j++) col[i + j] = c;
    });
    const groups: number[][] = [];
    let cur: number[] = [];
    tokens.forEach((tk, i) => {
      cur.push(i);
      const punct = /[.,?!]$/.test(tk);
      const keep = col[i] && col[i + 1];
      if ((punct && cur.length >= 2) || (cur.length >= 4 && !keep && !FN.has(norm(tk))) || cur.length >= 6 || /[.?!]$/.test(tk)) {
        groups.push(cur);
        cur = [];
      }
    });
    if (cur.length) {
      if (cur.length === 1 && groups.length) groups[groups.length - 1].push(...cur);
      else groups.push(cur);
    }
    groups.forEach((g, gi) => {
      const from = TIMES.S[idx[g[0]]] - 0.06;
      const next = gi + 1 < groups.length ? TIMES.S[idx[groups[gi + 1][0]]] - 0.06 : sc.to;
      out.push({from, to: Math.min(next, TIMES.E[idx[g[g.length - 1]]] + 0.8), words: g.map((i) => ({text: tokens[i].toUpperCase(), color: col[i], at: TIMES.S[idx[i]]}))});
    });
  });
  return out;
})();

