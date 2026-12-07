/**
 * «Caperuza» timeline. All times in seconds on public/caperuza/audio/voz.wav (58.83 s; last word ends
 * ≈58.8 s). Scene windows start just before each scene's first word; subtitle cues are aligned to the
 * transcribed word timings (data/vozWords.ts). Edit here to re-sync.
 */
import {VOZ_WORDS} from './vozWords';

export const FPS = 30;
export const VOICE_FILE = 'caperuza/audio/voz.wav';
export const MUSIC_FILE = 'caperuza/audio/caperuza.m4a';
export const VOICE_END = 58.83;
export const TAIL = 2.0;
export const DURATION = VOICE_END + TAIL;
export const DURATION_FRAMES = Math.ceil(DURATION * FPS);

/** Music volume: audible bed during the story, rises for the climax (the song's chorus lands at ≈42 s). */
export const MUSIC = {story: 0.24, climax: 0.42, tail: 0.7};

export type Scene = {id: number; from: number; to: number; voice: string; keys: string[]};
export const SCENES: Scene[] = [
  {id: 1, from: 0, to: 5.25, voice: '¿Sabes qué duele realmente de caperuza, de Fuerza Regida?', keys: ['DUELE', 'CAPERUZA', 'FUERZA REGIDA']},
  {id: 2, from: 5.25, to: 14.0, voice: 'Habla de esas noches en las que tú llamas y llamas esperando una respuesta, mientras esa persona ya está en los brazos de alguien más.', keys: ['LLAMAS Y LLAMAS', 'RESPUESTA', 'ALGUIEN MÁS']},
  {id: 3, from: 14.0, to: 22.0, voice: 'De cómo la llama se apaga de un día para otro y a quien tanto amaste le da exactamente igual que nunca vayan a volver.', keys: ['LA LLAMA', 'EXACTAMENTE IGUAL', 'VOLVER']},
  {id: 4, from: 22.0, to: 31.75, voice: 'Pero lo más injusto es cargar con la culpa. Que su familia te mire como el malo de la historia, cuando en realidad fue ella quien te falló.', keys: ['LA CULPA', 'EL MALO', 'TE FALLÓ']},
  {id: 5, from: 31.75, to: 42.0, voice: 'Y aun sabiendo la verdad, te cuesta soltarla. Te preguntas dónde está, aunque por dentro sabes que seguro ya está con otro.', keys: ['SOLTARLA', 'DÓNDE ESTÁ', 'CON OTRO']},
  {id: 6, from: 42.0, to: 51.8, voice: 'Porque hay amores que te rompen antes de enseñarte a soltar. Lo más duro no es que te engañen, es que encima te hagan quedar como el culpable.', keys: []},
  {id: 7, from: 51.8, to: DURATION, voice: '¿Y tú? ¿Alguna vez quedaste como el malo cuando en realidad fuiste a quien traicionaron?', keys: []},
];
export const sceneAt = (t: number) => SCENES.find((s) => t < s.to) ?? SCENES[SCENES.length - 1];
export const CLIMAX = SCENES[5].from;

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
      const nv = n < arr.length ? (arr[n] as number) : VOICE_END;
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

/* ---------- subtitle cues (scenes 1–5): 2–4 words, split at punctuation, keywords flagged */
export type Cue = {from: number; to: number; words: {text: string; highlight: boolean; at: number}[]};
export const CUES: Cue[] = (() => {
  const out: Cue[] = [];
  let base = 0;
  SCENES.forEach((sc) => {
    const tokens = sc.voice.split(/\s+/);
    const idx = tokens.map((_, i) => base + i);
    base += tokens.length;
    if (sc.id > 5) return;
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

/* ---------- climax quotes (scenes 6–7): serif italic lines, each appears with its spoken phrase */
export type Quote = {from: number; to: number; lines: {text: string; at: number; gold?: boolean}[]};
export const QUOTES: Quote[] = [
  {from: wordAt(6, 'hay') - 0.3, to: wordAt(6, 'lo') - 0.25, lines: [{text: 'Hay amores que te rompen', at: wordAt(6, 'hay')}, {text: 'antes de enseñarte a soltar.', at: wordAt(6, 'antes')}]},
  {from: wordAt(6, 'lo') - 0.2, to: SCENES[6].from - 0.1, lines: [{text: '«Lo más duro no es que te engañen…', at: wordAt(6, 'lo')}, {text: 'es que encima te hagan quedar', at: wordAt(6, 'es', 1)}, {text: 'como el culpable.»', at: wordAt(6, 'como')}]},
  {from: SCENES[6].from, to: DURATION, lines: [{text: '¿Y tú?', at: wordAt(7, '¿Y') - 0.05, gold: true}, {text: '¿Alguna vez quedaste como el malo…', at: wordAt(7, '¿Alguna')}, {text: 'cuando en realidad fuiste', at: wordAt(7, 'cuando')}, {text: 'a quien traicionaron?', at: wordAt(7, 'a', 0)}]},
];
