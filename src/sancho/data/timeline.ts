/**
 * «Tu Sancho» (Fuerza Regida) — Lo que fuimos (@terecordehoy).
 * Voice: public/sancho/audio/voz.wav = the original Google AI Studio WAV (66.43 s) at 1.12x with pitch kept
 * (ffmpeg atempo) so the short fits in 60 s. No word is cut.
 * Times are seconds on that file (faster-whisper timings in data/vozWords.ts). Edit here to re-sync.
 */
import {VOZ_WORDS} from './vozWords';

export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const VOICE_FILE = 'sancho/audio/voz.wav';
/** The song, from the video the user sent (0.2–59.5 s), used as the background bed in the «con música» version. */
export const MUSIC_FILE = 'sancho/audio/tusancho.wav';
export const SONG = {title: 'TU SANCHO', artist: 'FUERZA REGIDA'};
export const VOICE_END = 59.31;
export const LAST_WORD = 59.2;
export const DURATION = 60.0;
export const DURATION_FRAMES = Math.round(DURATION * FPS);
/** Music bed gains: under the voice, in pauses, featured (song card), romance montage, deep reflection. */
export const MUSIC = {under: 0.22, pause: 0.38, card: 0.55, reflect: 0.17, tail: 0.5};

export const DUSK = {orange: '#FFAB65', pink: '#F48FA7', violet: '#7761C9', blue: '#426FA8'};
export const NEON = {magenta: '#C94D9A', electric: '#367BE8', cyan: '#4DD9E8', gold: '#FFC66D', violet: '#6650A4'};
export const LOVE = {gold: '#FFD166', orange: '#FFB070', pink: '#FFB8CC', green: '#7BD389', sky: '#8FD8FF'};
export const DOUBT = {petrol: '#1F5A6E', violet: '#45307A', slate: '#5A6A8A', lavender: '#B8A8E0', warm: '#FFC27A'};
export const KEY = {pareja: '#FF6F7F', ilusion: '#FFD166', aventura: '#4DD9E8', sentir: '#FF8FB8', amor: '#FF6FA5', refugio: '#B98CFF', corazon: '#FF5A6E'};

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
  {id: 1, from: 0, to: 4.0, voice: '¿Alguna vez te enamoraste de alguien que ya tenía pareja?', keys: [['PAREJA?', KEY.pareja]]},
  {id: 2, from: 4.0, to: 8.05, voice: 'De ese sentimiento nos habla Fuerza Regida en su canción Tu Sancho,', keys: [['TU SANCHO,', KEY.ilusion]]},
  {id: 3, from: 8.05, to: 14.8, voice: 'de llegar a la vida de alguien cuando su relación ya no funciona y convertirte en esa persona que le devuelve la ilusión.', keys: [['ILUSIÓN.', KEY.ilusion]]},
  {id: 4, from: 14.8, to: 20.4, voice: 'Al principio, quizás solo eran conversaciones, miradas y encuentros a escondidas,', keys: [['A ESCONDIDAS,', KEY.aventura]]},
  {id: 5, from: 20.4, to: 25.9, voice: 'pero lo que parecía una aventura terminó convirtiéndose en sentimientos reales.', keys: [['AVENTURA', KEY.aventura], ['SENTIMIENTOS REALES.', KEY.sentir]]},
  {id: 6, from: 25.9, to: 31.4, voice: 'Comenzaste a desear que dejara a su pareja, convencido de que contigo podría ser más feliz.', keys: [['PAREJA,', KEY.pareja], ['MÁS FELIZ.', KEY.ilusion]]},
  {id: 7, from: 31.4, to: 38.3, voice: 'Sin embargo, mientras tú imaginabas un futuro juntos, seguías ocupando un lugar que nunca terminaba de pertenecerte,', keys: [['NUNCA', KEY.refugio]]},
  {id: 8, from: 38.3, to: 45.6, voice: 'porque una cosa es ser la aventura de alguien y otra muy diferente es terminar enamorándote de esa persona.', keys: [['AVENTURA', KEY.aventura], ['ENAMORÁNDOTE', KEY.amor]]},
  {id: 9, from: 45.6, to: 48.2, voice: 'Y ahí comienza el verdadero conflicto.', keys: [['CONFLICTO.', KEY.refugio]]},
  {id: 10, from: 48.2, to: 54.4, voice: 'No sabes si eres el amor que llegó en el momento equivocado o simplemente el refugio de una relación que está fracasando.', keys: [['AMOR', KEY.amor], ['REFUGIO', KEY.refugio]]},
  {id: 11, from: 54.4, to: DURATION, voice: 'Y tú, ¿arriesgarías tu corazón por alguien que todavía no ha elegido estar contigo?', keys: []},
];
export const FINAL_FROM = 54.4;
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

