/**
 * «Me Jalo» (Fuerza Regida) — «Cinematic 2.5D: A Million Eyes» — Lo que fuimos (@terecordehoy).
 * Voice: public/mejalo/audio/voz.wav = the original Google AI Studio WAV (65.29 s), untouched.
 * Times are seconds on that file (faster-whisper timings in data/vozWords.ts). Edit here to re-sync.
 */
import {VOZ_WORDS} from './vozWords';

export const FPS = 60;
export const W = 1080;
export const H = 1920;
export const VOICE_FILE = 'mejalo/audio/voz.wav';
/** The song from the clip the user sent (0–48.5 s, then 20–44 s crossfaded) as the background bed. */
export const MUSIC_FILE = 'mejalo/audio/cancion.wav';
export const SONG = {title: 'ME JALO', artist: 'FUERZA REGIDA'};
export const LAST_WORD = 65.1;
export const DURATION = 69.5;
export const DURATION_FRAMES = Math.round(DURATION * FPS);
/** Linear gains. The song is mastered loud (about -10 dB RMS), so these sit well under the voice. */
export const MUSIC = {under: 0.13, pause: 0.22, card: 0.24, tail: 0.42};

export const KEY = {now: '#8FE3FF', love: '#FFD18A', rose: '#FFB3C8', dream: '#D9CCFF'};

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
  {id: 1, from: 0, to: 8.1, voice: '¿Cómo se supone que vas a enamorarte de otros ojos, cuando todavía quisieras volver a mirar los suyos?', keys: [['OTROS OJOS,', KEY.now], ['LOS SUYOS?', KEY.love]]},
  {id: 2, from: 8.1, to: 13.6, voice: 'De ese sentimiento nos habla Fuerza Regida en su canción Me Jalo.', keys: [['ME JALO.', KEY.now]]},
  {id: 3, from: 13.6, to: 19.5, voice: 'De recordar aquella mirada que te hacía olvidar todo lo que sucedía a tu alrededor.', keys: [['MIRADA', KEY.love]]},
  {id: 4, from: 19.5, to: 28.1, voice: 'Esos ojos que podrías mirar durante horas y que, sin decir una sola palabra, te hacían sentir tantas cosas.', keys: [['OJOS', KEY.love], ['SENTIR', KEY.rose]]},
  {id: 5, from: 28.1, to: 35.2, voice: 'Y aunque existan millones de personas en el mundo, tú sigues deseando encontrarte con la misma.', keys: [['MILLONES', KEY.now], ['LA MISMA.', KEY.love]]},
  {id: 6, from: 35.2, to: 42.4, voice: 'No quieres conocer otros labios, ni aprenderte otra sonrisa, ni comenzar una historia diferente.', keys: [['SONRISA,', KEY.rose]]},
  {id: 7, from: 42.4, to: 52.2, voice: 'Solo quisieras volver a tenerla frente a ti, mirarla a los ojos y sentir que todavía existe algo entre ustedes.', keys: [['OJOS', KEY.love]]},
  {id: 8, from: 52.2, to: 60.1, voice: 'Porque a veces no extrañas solamente lo que vivieron, sino todo aquello que imaginaste vivir a su lado.', keys: [['IMAGINASTE', KEY.dream]]},
  {id: 9, from: 60.1, to: 62.05, voice: 'Y tú,', keys: []},
  {id: 10, from: 62.05, to: DURATION, voice: '¿Sigues enamorado de esos ojos que ya no te miran como antes?', keys: []},
];
export const FINAL_FROM = 62.05;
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
const FN = new Set(['DE', 'EL', 'LA', 'LAS', 'LOS', 'EN', 'A', 'QUE', 'Y', 'TU', 'TUS', 'UNA', 'UN', 'DEL', 'POR', 'CON', 'SIN', 'SU', 'NO', 'NI', 'AL', 'ESA', 'ESE', 'NOS', 'TE', 'ME', 'LO', 'OTRO', 'OTRA', 'OTROS']);
export type Cue = {from: number; to: number; words: {text: string; color: string | null; at: number}[]};
export const CUES: Cue[] = (() => {
  const out: Cue[] = [];
  let base = 0;
  SCENES.forEach((sc) => {
    const tokens = sc.voice ? sc.voice.split(/\s+/) : [];
    const idx = tokens.map((_, i) => base + i);
    base += tokens.length;
    if (sc.id >= 10 || !sc.voice) return;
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
      if ((punct && cur.length >= 2) || (cur.length >= 4 && !keep && !FN.has(norm(tk)) && !/[.,?!]$/.test(tokens[i + 1] ?? '')) || cur.length >= 6 || /[.?!]$/.test(tk)) {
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

