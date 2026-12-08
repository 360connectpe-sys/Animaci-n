/**
 * «Tu Boda» timeline. All times in seconds on public/tuboda/audio/voz.wav (61.92 s; last word ends
 * ≈61.6 s). Scene windows start just before each scene's first word; subtitle cues are aligned to the
 * transcribed word timings (data/vozWords.ts). Edit here to re-sync.
 */
import {VOZ_WORDS} from './vozWords';

export const FPS = 30;
export const VOICE_FILE = 'tuboda/audio/voz.wav';
export const MUSIC_FILE = 'tuboda/audio/tu_boda.m4a'; // song extended to 64 s (23–30 s repeated with a 2 s crossfade)
export const VOICE_END = 61.92;
export const LAST_WORD = 61.6;
export const TAIL = 1.8;
export const DURATION = VOICE_END + TAIL;
export const DURATION_FRAMES = Math.ceil(DURATION * FPS);

/** Music volume: audible bed during the story, rises for the climax, swells after the last word. */
export const MUSIC = {story: 0.24, climax: 0.42, tail: 0.72};

export type Scene = {id: number; from: number; to: number; voice: string; keys: string[]};
export const SCENES: Scene[] = [
  {id: 1, from: 0, to: 6.3, voice: '¿Te imaginas seguir amando a alguien… el mismo día en que le promete su vida a otra persona?', keys: ['OTRA PERSONA']},
  {id: 2, from: 6.3, to: 17.3, voice: 'Eso es lo que esconde realmente Tu Boda, de Óscar Maydon y Fuerza Regida. Ese vacío frío que te queda cuando alguien se va y se lleva tu corazón.', keys: ['TU BODA', 'VACÍO FRÍO', 'CORAZÓN']},
  {id: 3, from: 17.3, to: 26.8, voice: 'Pasas noches enteras sin poder dormir, dándole vueltas a la cabeza, sintiendo que te vuelves loco de tanto pensar que ella era para ti.', keys: ['DORMIR', 'LOCO', 'TI']},
  {id: 4, from: 26.8, to: 37.3, voice: 'Porque duele ver cómo todos celebran frente al altar, mientras tú sigues atrapado imaginando un último baile donde solo existen ustedes dos.', keys: ['ALTAR', 'BAILE', 'DOS']},
  {id: 5, from: 37.3, to: 45.4, voice: 'No es solo celos… es la impotencia de ver a alguien más ocupar el lugar que alguna vez juraste que sería tuyo.', keys: ['LUGAR', 'TUYO']},
  {id: 6, from: 45.4, to: 55.9, voice: 'Porque hay amores que ni el tiempo ni un vestido blanco logran borrar. Lo más duro no es perderla… es verla jurarle amor eterno a quien no eres tú.', keys: []},
  {id: 7, from: 55.9, to: DURATION, voice: '¿Y tú? ¿Podrías ver casarse al amor de tu vida… o te rompería para siempre?', keys: []},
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
  {from: wordAt(6, 'hay') - 0.35, to: wordAt(6, 'lo') - 0.25, lines: [{text: 'Hay amores que ni el tiempo', at: wordAt(6, 'hay')}, {text: 'ni un vestido blanco', at: wordAt(6, 'ni', 1)}, {text: 'logran borrar.', at: wordAt(6, 'logran')}]},
  {from: wordAt(6, 'lo') - 0.2, to: SCENES[6].from - 0.1, lines: [{text: '«Lo más duro no es perderla…', at: wordAt(6, 'lo')}, {text: 'es verla jurarle amor eterno', at: wordAt(6, 'verla') - 0.2}, {text: 'a quien no eres tú.»', at: wordAt(6, 'quien')}]},
  {from: SCENES[6].from, to: DURATION, lines: [{text: '¿Y tú?', at: wordAt(7, '¿Y') - 0.05, gold: true}, {text: '¿Podrías ver casarse', at: wordAt(7, '¿Podrías')}, {text: 'al amor de tu vida…', at: wordAt(7, 'al')}, {text: 'o te rompería para siempre?', at: wordAt(7, 'o')}]},
];
