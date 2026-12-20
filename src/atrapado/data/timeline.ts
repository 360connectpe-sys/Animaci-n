/**
 * «Atrapado en un sueño» (Junior H) — «Entre la realidad y los sueños» — Lo que fuimos (@terecordehoy).
 * Voice: public/atrapado/audio/voz.wav = the original Google AI Studio WAV (70.9 s), untouched.
 * Times are seconds on that file (faster-whisper timings in data/vozWords.ts). Edit here to re-sync.
 */
import {VOZ_WORDS} from './vozWords';

export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const VOICE_FILE = 'atrapado/audio/voz.wav';
/** The song from the video the user sent (0–54.3 s + 6–32 s crossfaded) as the background bed. */
export const MUSIC_FILE = 'atrapado/audio/cancion.wav';
export const SONG = {title: 'ATRAPADO EN UN SUEÑO', artist: 'JUNIOR H'};
export const VOICE_END = 70.9;
export const LAST_WORD = 70.8;
export const DURATION = 73.8;
export const DURATION_FRAMES = Math.round(DURATION * FPS);
/** The song is loud on its own (≈ -12 dB): keep it well under the voice. */
export const MUSIC = {under: 0.1, pause: 0.16, card: 0.26, dream: 0.2, tail: 0.3};

export const REAL = {blue: '#426A92', orange: '#F5A65B', slate: '#64748B', petrol: '#285E61', cream: '#F3E5CD'};
export const SOCIAL = {magenta: '#E84E9D', electric: '#397BFF', cyan: '#45DCE5', gold: '#FFC76B', violet: '#8054D6'};
export const NIGHTC = {midnight: '#101B38', violet: '#44366F', petrol: '#19465B', lavender: '#9298C7', warm: '#FFC27A'};
export const DREAM = {sky: '#8DDDF4', pink: '#F5B4D0', emerald: '#58BFA1', gold: '#FFD38A', lavender: '#B5A3F2', white: '#FFF4E0'};
export const DAWN = {blue: '#8FB8E8', orange: '#FFB27A', gold: '#FFD38A', sage: '#9CC2A8', pink: '#F5B8C4'};
export const KEY = {young: '#FFC76B', tired: '#9298C7', dream: '#8DDDF4', fake: '#E84E9D', worry: '#B5A3F2', calm: '#58BFA1', life: '#FFD38A'};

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
  {id: 1, from: 0, to: 6.6, voice: '¿Alguna vez has sentido que eres demasiado joven para estar tan cansado de la vida?', keys: [['JOVEN', KEY.young], ['CANSADO', KEY.tired]]},
  {id: 2, from: 6.6, to: 13.2, voice: 'De ese sentimiento nos habla Junior H en su canción Atrapado en un sueño.', keys: [['ATRAPADO EN UN SUEÑO.', KEY.dream]]},
  {id: 3, from: 13.2, to: 24.6, voice: 'Tienes metas, sueños y muchas cosas que quieres conseguir, pero últimamente ni siquiera sabes cómo sentirte bien.', keys: [['METAS,', KEY.young], ['SUEÑOS', KEY.dream], ['SENTIRTE BIEN.', KEY.calm]]},
  {id: 4, from: 24.6, to: 30.8, voice: 'Sales, sonríes, haces bromas y aparentas que nada te afecta.', keys: [['APARENTAS', KEY.fake]]},
  {id: 5, from: 30.8, to: 36.8, voice: 'Pero cuando llega la noche, tu mente se convierte en tu peor compañía.', keys: [['PEOR COMPAÑÍA.', KEY.worry]]},
  {id: 6, from: 36.8, to: 47.8, voice: 'Empiezas a imaginar una vida diferente, donde no existen las decepciones, las preocupaciones, ni esa sensación de no ser suficiente.', keys: [['PREOCUPACIONES,', KEY.worry], ['SUFICIENTE.', KEY.young]]},
  {id: 7, from: 47.8, to: 54.6, voice: 'Un lugar donde puedas sentirte tranquilo, sin tener que demostrarle nada a nadie.', keys: [['TRANQUILO,', KEY.calm]]},
  {id: 8, from: 54.6, to: 58.2, voice: 'Y no es que hayas dejado de soñar con tu futuro.', keys: [['SOÑAR', KEY.dream]]},
  {id: 9, from: 58.2, to: 63.9, voice: 'Es que también estás cansado de sufrir en el presente.', keys: [['PRESENTE.', KEY.tired]]},
  {id: 10, from: 63.9, to: 66.7, voice: 'Quizás no quieres escapar de la vida.', keys: [['VIDA.', KEY.life]]},
  {id: 11, from: 66.7, to: DURATION, voice: 'Solo quieres encontrar una vida de la que no necesites escapar.', keys: []},
];
export const FINAL_FROM = 66.7;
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
    if (sc.id >= 11 || !sc.voice) return;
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

