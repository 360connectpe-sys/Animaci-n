/**
 * «EXCESOS» (Fuerza Regida) — Lo que fuimos (@terecordehoy).
 * Voice: public/fuerza/audio/voz.wav = the original Google AI Studio WAV (116.05 s), untouched.
 * Times are seconds on that file (faster-whisper timings in data/vozWords.ts). Edit here to re-sync.
 */
import {VOZ_WORDS} from './vozWords';

export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const VOICE_FILE = 'fuerza/audio/voz.wav';
/** Reference clip the user sent (TikTok re-upload). Only used in the «con música» export; see README note. */
export const MUSIC_FILE = 'fuerza/audio/excesos.m4a';
export const SONG = {title: 'EXCESOS', artist: 'FUERZA REGIDA'};
export const VOICE_END = 116.05;
export const LAST_WORD = 115.72;
export const DURATION = 118.5;
export const DURATION_FRAMES = Math.round(DURATION * FPS);

/** Palettes from the brief. */
export const PARTY = {violet: '#8A2BFF', neon: '#2E6BFF', fuchsia: '#FF2FB4', red: '#FF3B4E', cyan: '#21E4FF', gold: '#FFC94A', deep: '#0C0626'};
export const ROMANCE = {orange: '#FF9A5A', pink: '#FFB3C8', yellow: '#FFE08A', cream: '#FFF0D6'};
export const REFLECT = {midnight: '#0E1638', violet: '#5A3FA8', moon: '#EEF0FF', city: '#FFB86B'};
export const FREE = {sky: '#7FD4FF', green: '#5BD68A', gold: '#FFD166', dawn: '#FF9E5E'};
/** Subtitle colours. */
export const KEY = {party: '#FF4FD8', love: '#FF6FA5', hope: '#2FE0FF', free: '#62E68F', gold: '#FFD166', pain: '#FF5A5F', soul: '#B98CFF'};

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
  {id: 1, from: 0, to: 8.55, voice: '¿Y si esa persona que ahora vive entre fiestas, excesos y relaciones pasajeras, alguna vez solo quiso estar con alguien para toda la vida?', keys: [['FIESTAS', KEY.party], ['EXCESOS', KEY.party], ['PARA TODA LA VIDA', KEY.love]]},
  {id: 2, from: 8.55, to: 12.3, voice: 'De ese sentimiento nos habla Fuerza Regida en esta canción.', keys: [['FUERZA REGIDA', KEY.gold]]},
  {id: 3, from: 12.3, to: 18.6, voice: 'De cuando una decepción amorosa cambia por completo tu manera de ver el amor y las relaciones.', keys: [['DECEPCIÓN AMOROSA', KEY.pain], ['AMOR', KEY.love]]},
  {id: 4, from: 18.6, to: 25.6, voice: 'Antes imaginabas un futuro al lado de alguien, pero hoy prefieres disfrutar del presente sin comprometer tus sentimientos.', keys: [['FUTURO', KEY.gold], ['PRESENTE', KEY.hope]]},
  {id: 5, from: 25.6, to: 33.6, voice: 'Sales de fiesta, conoces nuevas personas, disfrutas con tus amigos y haces planes sin tener que darle explicaciones a nadie.', keys: [['FIESTA', KEY.party], ['AMIGOS', KEY.gold]]},
  {id: 6, from: 33.6, to: 40.55, voice: 'Ya no tienes prisa por enamorarte ni quieres ilusionarte con alguien que mañana podría desaparecer de tu vida.', keys: [['PRISA', KEY.hope], ['ENAMORARTE', KEY.love]]},
  {id: 7, from: 40.55, to: 47.95, voice: 'Y aunque muchas personas puedan pensar que dejaste de creer en el amor, la realidad podría ser completamente diferente.', keys: [['AMOR', KEY.love], ['DIFERENTE', KEY.soul]]},
  {id: 8, from: 47.95, to: 56.65, voice: 'Porque detrás de las fiestas, los excesos y esa actitud despreocupada, todavía puede existir el deseo de encontrar a alguien especial.', keys: [['EXCESOS', KEY.party], ['ALGUIEN ESPECIAL', KEY.love]]},
  {id: 9, from: 56.65, to: 64.85, voice: 'Alguien que llegue sin tener que buscarlo, que te devuelva las ganas de enamorarte y con quien puedas construir algo verdadero.', keys: [['ENAMORARTE', KEY.love], ['ALGO VERDADERO', KEY.gold]]},
  {id: 10, from: 64.85, to: 77.2, voice: 'Pero mientras eso sucede, prefieres seguir disfrutando de tu libertad. Y no necesariamente porque sigas sufriendo por alguien del pasado, sino porque entendiste que tu felicidad no tiene que depender de una relación.', keys: [['LIBERTAD', KEY.free], ['FELICIDAD', KEY.gold]]},
  {id: 11, from: 77.2, to: 85.75, voice: 'Quizás simplemente estás viviendo una etapa diferente de tu vida, conociendo personas, creando recuerdos y disfrutando de tu independencia.', keys: [['RECUERDOS', KEY.gold], ['INDEPENDENCIA', KEY.free]]},
  {id: 12, from: 85.75, to: 93.5, voice: 'Aunque también existe la posibilidad de que estés utilizando las distracciones para evitar volver a sentir aquello que alguna vez te lastimó.', keys: [['DISTRACCIONES', KEY.soul], ['TE LASTIMÓ', KEY.pain]]},
  {id: 13, from: 93.5, to: 103.8, voice: 'Porque no todas las personas que disfrutan de la soltería han dejado de creer en el amor. Algunas simplemente dejaron de perseguirlo y decidieron esperar a que llegue naturalmente.', keys: [['AMOR', KEY.love], ['PERSEGUIRLO', KEY.gold]]},
  {id: 14, from: 103.8, to: 108.2, voice: 'Y mientras llega su persona favorita, prefieren vivir a su manera.', keys: [['PERSONA FAVORITA', KEY.love]]},
  {id: 15, from: 108.2, to: DURATION, voice: '¿Te identificaste con esta canción? Cuéntame en los comentarios. ¿Qué canción quieres que interpretemos en el próximo video de Lo que fuimos?', keys: []},
];
export const FINAL_FROM = 108.2; // the final composition takes over from «¿Te identificaste?»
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
    if (sc.id >= 15) return;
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

