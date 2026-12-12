/**
 * «1004 KM» (Junior H) — Lo que fuimos (@terecordehoy).
 * Voice: public/km/audio/voz.wav = the original Google AI Studio WAV (80.32 s), untouched.
 * Times are seconds on that file (faster-whisper timings in data/vozWords.ts). Edit here to re-sync.
 */
import {VOZ_WORDS} from './vozWords';

export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const VOICE_FILE = 'km/audio/voz.wav';
/** Reference clip the user sent (TikTok re-upload). Only used in the «con música» export. */
export const MUSIC_FILE = 'km/audio/1004km.m4a';
export const SONG = {title: '1004 KM', artist: 'JUNIOR H'};
export const VOICE_END = 80.32;
export const LAST_WORD = 80.2;
export const DURATION = 82.5;
export const DURATION_FRAMES = Math.round(DURATION * FPS);

/** Palettes from the brief. */
export const NIGHT = {midnight: '#0E1638', petrol: '#0F4C5C', violet: '#6A4FC8', cyan: '#7FE3F0', moon: '#F3F1FF', city: '#FFC27A'};
export const WARM = {sunset: '#FF9A5A', gold: '#FFD166', pink: '#FF8FA8', green: '#6FCF7F', sky: '#8FD3FF', cream: '#FFF1D6'};
export const BOND = {lavender: '#C9B6FF', rose: '#FFC2D4', blue: '#A9D8FF', white: '#FFF8EE'};
export const HOPE = {gold: '#FFD166', dawn: '#FFA05C', pastel: '#A8C8FF'};
/** Cover colours (purple dusk, pink clouds). */
export const COVER = {purple: '#7A4FA8', pink: '#E7A2D4', dusk: '#3A2260', cloud: '#F6E4F4'};
/** Subtitle colours. */
export const KEY = {hug: '#FF8FB8', dist: '#7FE3F0', mem: '#FFD166', safe: '#FFC27A', special: '#C9B6FF', pain: '#FF7A7A'};

/** Music («con música» export only): very low under the voice (≈6 %), fades in/out. */
export const MUSIC = {under: 0.06, pause: 0.08, tail: 0.14};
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
  {id: 1, from: 0, to: 5.9, voice: '¿Alguna vez necesitaste un abrazo de la única persona que no podía estar contigo?', keys: [['ABRAZO', KEY.hug], ['NO PODÍA ESTAR CONTIGO', KEY.special]]},
  {id: 2, from: 5.9, to: 11.35, voice: 'De ese sentimiento nos habla Junior H en su canción 1004 kilómetros,', keys: [['JUNIOR H', KEY.mem], ['1004 KILÓMETROS,', KEY.dist]]},
  {id: 3, from: 11.35, to: 16.1, voice: 'de lo difícil que es tener lejos a esa persona que te conoce mejor que nadie,', keys: [['LEJOS', KEY.dist], ['ESA PERSONA', KEY.special]]},
  {id: 4, from: 16.1, to: 21.9, voice: 'esa persona que sabía cuándo estabas mal, incluso cuando intentabas aparentar que todo estaba bien,', keys: [['ESTABAS MAL,', KEY.pain]]},
  {id: 5, from: 21.9, to: 30.8, voice: 'y es que la distancia duele mucho más cuando estás pasando por un mal momento y lo único que deseas es tener a alguien a tu lado.', keys: [['DISTANCIA', KEY.dist], ['A TU LADO.', KEY.hug]]},
  {id: 6, from: 30.8, to: 40.9, voice: 'Puedes llamarla, escribirle y contarle cómo estuvo tu día, pero ninguna pantalla puede reemplazar la tranquilidad de sentir su abrazo.', keys: [['PANTALLA', KEY.dist], ['SU ABRAZO.', KEY.hug]]},
  {id: 7, from: 40.9, to: 48.8, voice: 'Entonces empiezas a recordar todos aquellos momentos juntos y a preguntarte por qué no aprovechaste más el tiempo cuando todavía podías hacerlo,', keys: [['MOMENTOS JUNTOS', KEY.mem], ['TIEMPO', KEY.special]]},
  {id: 8, from: 48.8, to: 53.95, voice: 'porque cuando tienes cerca a alguien, muchas veces no eres consciente de lo afortunado que eres,', keys: [['CERCA', KEY.hug], ['AFORTUNADO', KEY.mem]]},
  {id: 9, from: 53.95, to: 58.6, voice: 'hasta que la distancia convierte un simple abrazo en tu mayor deseo.', keys: [['DISTANCIA', KEY.dist], ['ABRAZO', KEY.hug]]},
  {id: 10, from: 58.6, to: 66.6, voice: 'Y quizás lo más difícil no sean los kilómetros que los separan, sino tener tanto amor para dar y no poder estar juntos,', keys: [['KILÓMETROS', KEY.dist], ['TANTO AMOR', KEY.hug]]},
  {id: 11, from: 66.6, to: 72.8, voice: 'porque hay personas que, por muy lejos que estén, siguen siendo nuestro lugar seguro.', keys: [['LUGAR SEGURO.', KEY.safe]]},
  {id: 12, from: 72.8, to: 77.9, voice: 'Y tú, ¿a cuántos kilómetros está la persona que quisieras abrazar en este momento?', keys: []},
  {id: 13, from: 77.9, to: DURATION, voice: 'Cuéntame, ¿qué canción interpretamos después?', keys: []},
];
export const FINAL_FROM = 72.8; // the final question takes over from «Y tú»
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
    const tokens = sc.voice.split(/\s+/);
    const idx = tokens.map((_, i) => base + i);
    base += tokens.length;
    if (sc.id >= 12) return;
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

