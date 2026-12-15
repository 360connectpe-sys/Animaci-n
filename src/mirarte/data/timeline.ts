/**
 * «Volver a mirarte a los ojos» — historia de un seguidor, con «Wo Oh Oh» (Omar Courtz) — Lo que fuimos (@terecordehoy).
 * Voice: public/mirarte/audio/voz.wav = the original Google AI Studio WAV (84.26 s, untouched) with an 8 s pause
 * inserted at 37.4 s (after «…regresaran.») for the requested song fragment. Every word is kept.
 * Times are seconds on that file (faster-whisper timings in data/vozWords.ts). Edit here to re-sync.
 */
import {VOZ_WORDS} from './vozWords';

export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const VOICE_FILE = 'mirarte/audio/voz.wav';
export const SONG = {title: 'WO OH OH', artist: 'OMAR COURTZ'};
export const VOICE_END = 92.26;
export const LAST_WORD = 92.04;
export const DURATION = 95.2;
export const DURATION_FRAMES = Math.round(DURATION * FPS);
/** The requested fragment («Mirándote a los ojos, tú fuiste mi todo en la vida pasada»): a voice-free window. */
export const FRAG = {from: 37.4, to: 45.4};
/** Song fragment audio: the clip the user sent, 35.0–42.6 s (« …mirándote a los ojos, tú fuiste mi todo en la vida pasada / antes de conocerte ya yo te extrañaba»), starting at FRAG_AUDIO. */
export const FRAG_FILE = 'mirarte/audio/fragmento.wav';
export const FRAG_AUDIO = 37.6;
/** Background bed: the same clip, placed so its 35.0 s (the fragment) lands on FRAG_AUDIO; low under the voice, up for the fragment. */
export const BED_FILE = 'mirarte/audio/fondo.wav';
/** Lyric lines inside the fragment window. Synced to the sung words (fragment timings + FRAG_AUDIO). */
export const FRAG_LINES: {text: string; at: number; gold?: boolean}[] = [
  {text: 'Mirándote a los ojos,', at: 37.66},
  {text: 'tú fuiste mi todo', at: 39.84, gold: true},
  {text: 'en la vida pasada', at: 40.78},
];

/** Palettes from the brief. */
export const LOVE = {gold: '#FFD166', sunset: '#FF9A5A', pink: '#FFB3C8', green: '#7BD389', sky: '#8FD8FF'};
export const APART = {petrol: '#16566A', violet: '#6A4FB0', slate: '#5A6A8A', cyan: '#8FE3EE', city: '#FFC27A'};
export const MEET = {night: '#141A48', magenta: '#D94FB0', violet: '#7A4FD8', orange: '#FF9E5A', gold: '#FFDC8A'};
export const HURT = {blue: '#5A6E9A', lavender: '#B8A8E0', warmgrey: '#9A8E8A'};
/** Subtitle colours. */
export const KEY = {eyes: '#FFD166', mem: '#FFB46A', back: '#7FE3F0', fear: '#B98CFF', love: '#FF7FB0', trust: '#8FE3EE', chance: '#FFDC8A'};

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
  {id: 1, from: 0, to: 6.6, voice: '¿Alguna vez volviste a mirar a los ojos a esa persona que pensaste que nunca volverías a ver?', keys: [['OJOS', KEY.eyes], ['NUNCA VOLVERÍAS A VER?', KEY.back]]},
  {id: 2, from: 6.6, to: 10.6, voice: 'Esta historia nace de la petición de uno de ustedes.', keys: [['UNO DE USTEDES.', KEY.mem]]},
  {id: 3, from: 10.6, to: 15.3, voice: 'Él se enamoró de una chica con la que imaginaba compartir toda su vida.', keys: [['ENAMORÓ', KEY.love]]},
  {id: 4, from: 15.3, to: 22.4, voice: 'Juntos construyeron recuerdos, compartieron risas, abrazos y promesas que parecían eternas.', keys: [['RECUERDOS,', KEY.mem], ['PROMESAS', KEY.love]]},
  {id: 5, from: 22.4, to: 27.4, voice: 'Pero un día ella se fue, y cada uno tuvo que continuar con su vida.', keys: [['SE FUE,', KEY.trust]]},
  {id: 6, from: 27.4, to: 33.0, voice: 'Pasó el tiempo, hasta que, cuando menos lo esperaba, volvió a encontrársela.', keys: [['VOLVIÓ', KEY.back]]},
  {id: 7, from: 33, to: 37.4, voice: 'Y bastó con mirarla a los ojos para que todos aquellos recuerdos regresaran.', keys: [['OJOS', KEY.eyes], ['RECUERDOS', KEY.mem]]},
  {id: 8, from: 37.4, to: 45.4, voice: '', keys: []},
  {id: 9, from: 45.4, to: 51.5, voice: 'Por un instante, volvió a sentirse como aquel chico que se enamoró de ella por primera vez.', keys: [['PRIMERA VEZ.', KEY.love]]},
  {id: 10, from: 51.5, to: 57.6, voice: 'Él quería intentarlo nuevamente. Quería demostrarle que esta vez las cosas podían ser diferentes.', keys: [['INTENTARLO', KEY.back], ['DIFERENTES.', KEY.chance]]},
  {id: 11, from: 57.6, to: 59.9, voice: 'Pero ella tenía miedo.', keys: [['MIEDO.', KEY.fear]]},
  {id: 12, from: 59.9, to: 66.55, voice: 'Porque mientras él recordaba lo felices que habían sido, ella también recordaba las noches en las que había llorado.', keys: [['FELICES', KEY.mem], ['LLORADO.', KEY.fear]]},
  {id: 13, from: 66.55, to: 70.7, voice: 'Y quizás ese sea el problema de las segundas oportunidades.', keys: [['SEGUNDAS OPORTUNIDADES.', KEY.chance]]},
  {id: 14, from: 70.7, to: 77.55, voice: 'Que una persona quiere recuperar lo bonito del pasado, mientras la otra tiene miedo de volver a vivir lo que le hizo daño.', keys: [['BONITO', KEY.mem], ['MIEDO', KEY.fear]]},
  {id: 15, from: 77.55, to: 82.8, voice: 'Porque a veces el amor sigue intacto, pero la confianza ya no es la misma.', keys: [['AMOR', KEY.love], ['CONFIANZA', KEY.trust]]},
  {id: 16, from: 82.8, to: 88.6, voice: 'Y tú, si la vida volviera a ponerte frente a esa persona que alguna vez fue tu todo…', keys: [['TU TODO…', KEY.love]]},
  {id: 17, from: 88.6, to: DURATION, voice: '¿Volverías a intentarlo o preferirías quedarte con los recuerdos?', keys: []},
];
export const FINAL_FROM = 88.6;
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
    if (sc.id >= 17 || !sc.voice) return;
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

