/**
 * «La Canción» (Bad Bunny & J Balvin) — 2D PROYECTADAS. All times in seconds on
 * public/lacancion/audio/voz.wav (46.98 s, Google AI Studio voice, untouched). Scene windows start just
 * before each scene's first word (faster-whisper timings in data/vozWords.ts). Edit here to re-sync.
 */
import {VOZ_WORDS} from './vozWords';

export const FPS = 30;
export const VOICE_FILE = 'lacancion/audio/voz.wav';
export const MUSIC_FILE = 'lacancion/audio/la_cancion.m4a'; // song from the reference clip (0–46.2 s) + 8–16 s, 1.8 s crossfade
export const VOICE_END = 46.98;
export const LAST_WORD = 46.9;
export const TAIL = 2.4;
export const DURATION = VOICE_END + TAIL;
export const DURATION_FRAMES = Math.ceil(DURATION * FPS);

/** Music: 20 % under the voice, up in the pauses, takes over after the last word. */
export const MUSIC = {under: 0.2, pause: 0.32, tail: 0.5};
/** Distance (s) from t to the nearest spoken word: 0 while talking. Drives the music ducking. */
export const silenceAt = (t: number) => {
  let d = Infinity;
  for (const [a, b] of VOZ_WORDS) {
    if (t >= a - 0.1 && t <= b + 0.15) return 0;
    d = Math.min(d, Math.abs(t - a), Math.abs(t - b));
  }
  return d;
};

export type Scene = {id: number; from: number; to: number; voice: string; keys: string[]};
export const SCENES: Scene[] = [
  {id: 1, from: 0, to: 5.7, voice: '¿Sabes qué significa realmente La Canción, de Bad Bunny y J Balvin?', keys: ['REALMENTE', 'LA CANCIÓN']},
  {id: 2, from: 5.7, to: 9.75, voice: 'Esta canción habla de alguien que pensaba haber superado a esa persona,', keys: ['SUPERADO', 'ESA PERSONA']},
  {id: 3, from: 9.75, to: 13.7, voice: 'hasta que comenzó a recordar todo lo que vivieron juntos.', keys: ['RECORDAR', 'JUNTOS']},
  {id: 4, from: 13.7, to: 15.75, voice: 'Aquellas noches a escondidas,', keys: ['A ESCONDIDAS']},
  {id: 5, from: 15.75, to: 21.5, voice: 'los besos, las risas y esa complicidad que solamente existía entre ellos.', keys: ['BESOS', 'RISAS', 'COMPLICIDAD']},
  {id: 6, from: 21.5, to: 25.5, voice: 'Aunque sabe que lo suyo terminó y que quizás ambos están mejor separados,', keys: ['TERMINÓ', 'SEPARADOS']},
  {id: 7, from: 25.5, to: 28.25, voice: 'hay recuerdos que todavía lo hacen sonreír.', keys: ['RECUERDOS', 'SONREÍR']},
  {id: 8, from: 28.25, to: 33.15, voice: 'Ya hasta se ríe de sí mismo porque estaba tan convencido de haberlo olvidado.', keys: ['OLVIDADO']},
  {id: 9, from: 33.15, to: 37.3, voice: 'Pero bastó una canción para volver a sentirlo todo.', keys: ['UNA CANCIÓN', 'SENTIRLO TODO']},
  {id: 10, from: 37.3, to: DURATION, voice: 'Porque superar a alguien no significa dejar de recordarlo. Y tú, ¿ya superaste a esa persona o simplemente hace tiempo que no escuchas su canción?', keys: []},
];
export const FINAL_SCENE = 10;
export const sceneAt = (t: number) => SCENES.find((s) => t < s.to) ?? SCENES[SCENES.length - 1];

const norm = (s: string) => s.toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-ZÑ ]/g, '');

/* ---------- align every script token to a voice time (LCS on normalised words, interpolate the rest) */
const TOKENS: {scene: number; text: string}[] = SCENES.flatMap((sc) => sc.voice.split(/\s+/).map((text) => ({scene: sc.id, text})));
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
  return SCENES[scene - 1].from;
};

/* ---------- subtitle cues (scenes 1–9): 2–4 words, split at punctuation, keywords flagged */
export type Cue = {from: number; to: number; words: {text: string; highlight: boolean; at: number}[]};
export const CUES: Cue[] = (() => {
  const out: Cue[] = [];
  let base = 0;
  SCENES.forEach((sc) => {
    const tokens = sc.voice.split(/\s+/);
    const idx = tokens.map((_, i) => base + i);
    base += tokens.length;
    if (sc.id > FINAL_SCENE - 1) return;
    const flags = tokens.map(() => false);
    sc.keys.forEach((k) => {
      const kw = norm(k).split(' ');
      for (let i = 0; i + kw.length <= tokens.length; i++) if (kw.every((w, j) => norm(tokens[i + j]) === w)) for (let j = 0; j < kw.length; j++) flags[i + j] = true;
    });
    const groups: number[][] = [];
    let cur: number[] = [];
    tokens.forEach((tk, i) => {
      cur.push(i);
      const punct = /[.,?!]$/.test(tk);
      const keep = flags[i] && flags[i + 1];
      if ((punct && cur.length >= 2) || (cur.length >= 4 && !keep) || /[.?!]$/.test(tk)) {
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
      out.push({from, to: Math.min(next, TIMES.E[idx[g[g.length - 1]]] + 0.8), words: g.map((i) => ({text: tokens[i].toUpperCase(), highlight: flags[i], at: TIMES.S[idx[i]]}))});
    });
  });
  return out;
})();

/* ---------- final reflection (scene 10): lines build up word-synced and stay readable to the end */
export type Line = {text: string; at: number; gold?: string[]};
export type Block = {from: number; to: number; lines: Line[]};
export const FINAL: Block[] = [
  {from: wordAt(10, 'porque') - 0.2, to: wordAt(10, 'y') - 0.15, lines: [{text: 'Porque superar a alguien', at: wordAt(10, 'porque')}, {text: 'no significa', at: wordAt(10, 'no')}, {text: 'dejar de RECORDARLO.', at: wordAt(10, 'dejar'), gold: ['RECORDARLO.']}]},
  {from: wordAt(10, 'y') - 0.1, to: DURATION, lines: [{text: 'Y tú…', at: wordAt(10, 'y')}, {text: '¿ya SUPERASTE', at: wordAt(10, 'ya'), gold: ['SUPERASTE']}, {text: 'a esa persona…', at: wordAt(10, 'a', 1)}, {text: 'o simplemente hace tiempo', at: wordAt(10, 'o')}, {text: 'que no escuchas', at: wordAt(10, 'que')}, {text: 'SU CANCIÓN?', at: wordAt(10, 'su'), gold: ['SU', 'CANCIÓN?']}]},
];
