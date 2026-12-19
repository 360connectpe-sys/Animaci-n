/**
 * «Me acostumbraste a esperarte» — historia de una seguidora — Lo que fuimos (@terecordehoy).
 * Voice: public/esperarte/audio/voz.wav = the original Google AI Studio WAV (78.17 s), untouched.
 * Times are seconds on that file (faster-whisper timings in data/vozWords.ts). Edit here to re-sync.
 */
import {VOZ_WORDS} from './vozWords';

export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const VOICE_FILE = 'esperarte/audio/voz.wav';
/** The song from the video the user sent (0–71.5 s + 15–35 s crossfaded) as the background bed. */
export const MUSIC_FILE = 'esperarte/audio/cancion.wav';
/** Title and artist: NOT confirmed (no cover was sent). Fill these in to show the song credit. */
export const SONG = {title: '', artist: ''};
export const VOICE_END = 78.17;
export const LAST_WORD = 78.1;
export const DURATION = 80.5;
export const DURATION_FRAMES = Math.round(DURATION * FPS);
export const MUSIC = {under: 0.16, pause: 0.26, dance: 0.32, quiet: 0.11, tail: 0.38};

export const HOPE = {gold: '#FFD38A', pink: '#F5A1B8', lavender: '#A18BE8', cream: '#FFF0D8', sky: '#8DD5F5'};
export const PARTY = {magenta: '#E84E9D', violet: '#8054D6', electric: '#387CFF', cyan: '#45DCE5', gold: '#FFC76B'};
export const DOUBT = {petrol: '#204B63', violet: '#453B75', slate: '#73839D', lavender: '#A4A6CE', warm: '#FFC27A'};
export const CALM = {sage: '#8CB8A0', gold: '#FFD6A0', sky: '#A7DDF0', dawn: '#F2B4BE'};
export const KEY = {special: '#F5A1B8', hope: '#FFD38A', time: '#8DD5F5', silence: '#A4A6CE', att: '#E84E9D', free: '#8CB8A0', abs: '#FF6F7F'};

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
  {id: 1, from: 0, to: 8.6, voice: '¿Alguna vez alguien te hizo sentir especial, pero terminó buscándote únicamente cuando tenía ganas de hablar contigo?', keys: [['ESPECIAL,', KEY.special]]},
  {id: 2, from: 8.6, to: 12.9, voice: 'Esta historia nace de la experiencia de una de nuestras seguidoras.', keys: [['NUESTRAS SEGUIDORAS.', KEY.hope]]},
  {id: 3, from: 12.9, to: 22.8, voice: 'Todo comenzó en una academia de baile, entre ensayos y conversaciones. Ella comenzó a ilusionarse con alguien que tenía pareja.', keys: [['ILUSIONARSE', KEY.hope], ['TENÍA PAREJA.', KEY.abs]]},
  {id: 4, from: 22.8, to: 27.7, voice: 'Él coqueteaba con ella y sentía celos cuando la veía con alguien más.', keys: [['CELOS', KEY.att]]},
  {id: 5, from: 27.7, to: 35.9, voice: 'Después de aquella fiesta, comenzaron a hablar diariamente, planeando encuentros que nunca sucedieron.', keys: [['NUNCA SUCEDIERON.', KEY.silence]]},
  {id: 6, from: 35.9, to: 44.2, voice: 'Pero las conversaciones de horas se convirtieron en minutos, los minutos en días y los días en silencio.', keys: [['HORAS', KEY.time], ['MINUTOS,', KEY.time], ['DÍAS', KEY.time], ['SILENCIO.', KEY.silence]]},
  {id: 7, from: 44.2, to: 52.2, voice: 'Él desaparecía y regresaba diciendo que estaba ocupado, pero se molestaba cuando ella ya no lo trataba con el mismo cariño.', keys: [['OCUPADO,', KEY.abs], ['MISMO CARIÑO.', KEY.special]]},
  {id: 8, from: 52.2, to: 60.6, voice: 'Mientras tanto, ella seguía revisando sus redes, preguntándose si alguna vez había significado algo para él,', keys: [['SIGNIFICADO ALGO', KEY.silence]]},
  {id: 9, from: 60.6, to: 63.9, voice: 'hasta que decidió soltarlo,', keys: [['SOLTARLO,', KEY.free]]},
  {id: 10, from: 63.9, to: 71.9, voice: 'porque no mereces vivir esperando la atención de alguien que aparece y desaparece cuando quiere.', keys: [['ATENCIÓN', KEY.att]]},
  {id: 11, from: 71.9, to: DURATION, voice: 'Y tú, ¿cuántas veces perdonaste una ausencia simplemente porque te emocionaba que esa persona volviera?', keys: []},
];
export const FINAL_FROM = 71.9;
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

