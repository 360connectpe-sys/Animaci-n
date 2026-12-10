/**
 * «Aquel Nap ZZZZ» (Rauw Alejandro) — Lo que fuimos (@terecordehoy). Times in seconds on
 * public/aquelnap/audio/voz.wav (52.17 s, Google AI Studio voice, untouched). Scene windows start just
 * before each scene's first word (faster-whisper timings in data/vozWords.ts). Edit here to re-sync.
 */
import {VOZ_WORDS} from './vozWords';

export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const VOICE_FILE = 'aquelnap/audio/voz.wav';
export const MUSIC_FILE = 'aquelnap/audio/aquel_nap.m4a'; // song from the reference clip (0–51.4 s) + 10–18 s, 1.6 s crossfade
export const VOICE_END = 52.17;
export const LAST_WORD = 52.1;
export const TAIL = 2.6;
export const DURATION = VOICE_END + TAIL;
export const DURATION_FRAMES = Math.ceil(DURATION * FPS);

/** Palettes from the brief. */
export const PRESENT = {electric: '#246BFD', midnight: '#101C46', violet: '#703CFF', magenta: '#D946EF', turquoise: '#21D4FD', neonPink: '#FF4FA3'};
export const MEMORY = {sunset: '#FF884D', gold: '#FFD166', coral: '#FF7096', peach: '#FFB59A', lilac: '#C8A2FF', warmWhite: '#FFF2D8'};
export const COSMOS = {blue: '#3454FF', purple: '#8A2BE2', fuchsia: '#FF38C7', cyan: '#00E5FF', star: '#FFE082'};
/** Subtitle keyword colours. */
export const KEY = {ella: '#FF4FA3', extranar: '#FFD166', quedarse: '#FF884D', recuerdos: '#C8A2FF', volver: '#21D4FD', futuro: '#FFE082'};

/** Music: under the voice, up in the pauses, takes over after the last word. */
export const MUSIC = {under: 0.2, pause: 0.32, tail: 0.5};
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
  {id: 1, from: 0, to: 6.3, voice: '¿Qué difícil es conocer a otras personas cuando, en el fondo, sigues queriendo que sea ella?', keys: [['ELLA', KEY.ella]]},
  {id: 2, from: 6.3, to: 10.25, voice: 'De ese sentimiento nos habla Aquel Nap, de Rauw Alejandro,', keys: [['AQUEL NAP', KEY.recuerdos]]},
  {id: 3, from: 10.25, to: 17.8, voice: 'de recordar aquella noche en la que todo parecía perfecto y preguntarte por qué tuvo que terminar,', keys: [['RECORDAR', KEY.recuerdos], ['PERFECTO', KEY.extranar]]},
  {id: 4, from: 17.8, to: 24.2, voice: 'de desear que esa persona se hubiera quedado un poquito más, sin imaginar cuánto ibas a extrañarla después.', keys: [['QUEDADO', KEY.quedarse], ['EXTRAÑARLA', KEY.extranar]]},
  {id: 5, from: 24.2, to: 33.2, voice: 'Y aunque existan miles de personas en el mundo, tú sigues queriendo compartir tus noches, tus momentos y tu vida con la misma persona.', keys: [['MISMA PERSONA', KEY.ella]]},
  {id: 6, from: 33.2, to: 40.1, voice: 'No buscas otros labios, otros abrazos, ni otra historia. Simplemente quieres que vuelva a ser ella,', keys: [['VUELVA', KEY.volver], ['ELLA', KEY.ella]]},
  {id: 7, from: 40.1, to: 46.7, voice: 'porque a veces no extrañas solamente lo que vivieron, sino todo lo que todavía querías vivir a su lado.', keys: [['EXTRAÑAS', KEY.extranar], ['QUERÍAS VIVIR', KEY.futuro]]},
  {id: 8, from: 46.7, to: 49.6, voice: 'Y tú,', keys: []},
  {id: 9, from: 49.6, to: DURATION, voice: '¿sigues esperando que sea esa persona, aunque ya no esté contigo?', keys: []},
];
export const FINAL_FROM = 47.5; // the final question takes over from «Y tú»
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

/* ---------- subtitle cues (until «Y tú»): 2–4 words, split at punctuation, keywords coloured */
export type Cue = {from: number; to: number; words: {text: string; color: string | null; at: number}[]};
export const CUES: Cue[] = (() => {
  const out: Cue[] = [];
  let base = 0;
  SCENES.forEach((sc) => {
    const tokens = sc.voice.split(/\s+/);
    const idx = tokens.map((_, i) => base + i);
    base += tokens.length;
    if (sc.id > 7) return;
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
      out.push({from, to: Math.min(next, TIMES.E[idx[g[g.length - 1]]] + 0.8), words: g.map((i) => ({text: tokens[i].toUpperCase(), color: col[i], at: TIMES.S[idx[i]]}))});
    });
  });
  return out;
})();

/* ---------- final question (scenes 8–9): builds word by word, stays to the end */
export const FINAL_LINES: {text: string; at: number; color?: string}[] = [
  {text: 'Y TÚ…', at: wordAt(8, 'y')},
  {text: '¿SIGUES ESPERANDO', at: wordAt(9, 'sigues'), color: KEY.volver},
  {text: 'QUE SEA', at: wordAt(9, 'que')},
  {text: 'ESA PERSONA?', at: wordAt(9, 'esa'), color: KEY.ella},
  {text: 'aunque ya no esté contigo', at: wordAt(9, 'aunque')},
];
