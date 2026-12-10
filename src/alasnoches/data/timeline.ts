/**
 * «A Las Noches» (Junior H) — Lo que fuimos (@terecordehoy).
 * Voice: public/alasnoches/audio/voz.wav = the original Google AI Studio WAV (102.30 s) played 1.04x
 * with pitch preserved (ffmpeg atempo) so the short stays under 100 s. No word is cut.
 * Times are seconds on that file (faster-whisper timings in data/vozWords.ts). Edit here to re-sync.
 */
import {VOZ_WORDS} from './vozWords';

export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const VOICE_FILE = 'alasnoches/audio/voz.wav';
export const MUSIC_FILE = 'alasnoches/audio/a_las_noches.m4a'; // reference clip 0.3–58.2 s + 6–54 s (2.5 s crossfade)
export const VOICE_END = 98.37;
export const LAST_WORD = 98.1;
export const DURATION = 99.9;
export const DURATION_FRAMES = Math.round(DURATION * FPS);

/** Palettes from the brief. */
export const NIGHT = {electric: '#245BFF', violet: '#783BFF', magenta: '#D946EF', midnight: '#101A3D', cyan: '#21D4FD', pink: '#FF438D'};
export const WARM = {sunset: '#FF8743', gold: '#FFD166', coral: '#FF7096', peach: '#FFB59A', lilac: '#D5A6FF', white: '#FFF1D6'};
export const GARDEN = {emerald: '#087F5B', leaf: '#50D890', marble: '#E8E6E1', halo: '#FFE6A7', deep: '#34204D', slate: '#526780'};
/** Subtitle colours: nostalgia, love, hope, loneliness, pain (moderate red). */
export const KEY = {nost: '#FFD166', love: '#FF5FA2', hope: '#21D4FD', alone: '#B98CFF', pain: '#FF5A5F'};

/** Music: under the voice, a little up in the pauses, up after the last word. */
export const MUSIC = {under: 0.18, pause: 0.3, tail: 0.5};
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
  {id: 1, from: 0, to: 5.6, voice: '¿Cuánto tiempo más vas a esperar a alguien que quizás ya dejó de pensar en ti?', keys: [['ESPERAR', KEY.hope], ['YA DEJÓ DE PENSAR EN TI', KEY.alone]]},
  {id: 2, from: 5.6, to: 10.3, voice: 'De ese sentimiento nos habla A Las Noches, de Junior H,', keys: [['A LAS NOCHES', KEY.alone]]},
  {id: 3, from: 10.3, to: 17.6, voice: 'de cuando ha pasado tanto tiempo desde que esa persona se fue, pero tú sigues viviendo en aquellos recuerdos,', keys: [['TANTO TIEMPO', KEY.alone], ['RECUERDOS', KEY.nost]]},
  {id: 4, from: 17.6, to: 26.6, voice: 'mientras los días avanzan, una parte de ti sigue esperando que regrese, que te escriba o que simplemente te diga que también te extraña.', keys: [['REGRESE', KEY.hope], ['TAMBIÉN TE EXTRAÑA', KEY.love]]},
  {id: 5, from: 26.6, to: 32.3, voice: 'Y aunque estás cansado de ilusionarte, todavía no consigues acostumbrarte a su ausencia.', keys: [['CANSADO', KEY.alone], ['SU AUSENCIA', KEY.alone]]},
  {id: 6, from: 32.3, to: 41.3, voice: '¿Te preguntas por qué sigues pensando tanto en alguien que alguna vez te hizo sentir querido, pero que hoy ya no está contigo?', keys: [['QUERIDO', KEY.love], ['YA NO ESTÁ CONTIGO', KEY.alone]]},
  {id: 7, from: 41.3, to: 55.7, voice: 'Y quizás no extrañas solamente a esa persona. Extrañas las llamadas hasta quedarse dormidos, los abrazos, la intimidad, los pequeños detalles y todos esos planes que nunca llegaron a cumplirse.', keys: [['LLAMADAS', KEY.nost], ['ABRAZOS', KEY.love], ['PLANES', KEY.nost]]},
  {id: 8, from: 55.7, to: 61.8, voice: 'Incluso llegas a preguntarte qué podrías hacer para que vuelva a sentir por ti lo mismo que sentía antes.', keys: [['VUELVA', KEY.hope]]},
  {id: 9, from: 61.8, to: 67.7, voice: 'Imaginas que vuelve a buscarte, que te desea y que quiere estar contigo una vez más.', keys: [['VUELVE', KEY.hope], ['UNA VEZ MÁS', KEY.love]]},
  {id: 10, from: 67.7, to: 71.45, voice: 'Pero sabes que todo eso solamente está sucediendo en tu cabeza.', keys: [['EN TU CABEZA', KEY.pain]]},
  {id: 11, from: 71.45, to: 76.6, voice: 'Porque por mucho que ames a alguien, no puedes cambiar lo que siente por ti.', keys: [['NO PUEDES CAMBIAR', KEY.pain], ['LO QUE SIENTE', KEY.pain]]},
  {id: 12, from: 76.6, to: 85.9, voice: 'Y esa es una de las partes más dolorosas de extrañar. Saber que no puedes hacer nada para que regrese, pero seguir deseando que lo haga.', keys: [['DOLOROSAS', KEY.pain], ['EXTRAÑAR', KEY.nost], ['DESEANDO', KEY.hope]]},
  {id: 13, from: 85.9, to: 92.3, voice: 'Porque aquellas noches que antes compartían, ahora son las mismas noches en las que más te hace falta.', keys: [['AQUELLAS NOCHES', KEY.nost], ['TE HACE FALTA', KEY.alone]]},
  {id: 14, from: 92.3, to: DURATION, voice: 'Y tú, si pudieras tener a esa persona a tu lado por una última noche, ¿qué le dirías?', keys: []},
];
export const FINAL_FROM = 92.45; // the final question takes over from «Y tú»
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
export type Cue = {from: number; to: number; words: {text: string; color: string | null; at: number}[]};
export const CUES: Cue[] = (() => {
  const out: Cue[] = [];
  let base = 0;
  SCENES.forEach((sc) => {
    const tokens = sc.voice.split(/\s+/);
    const idx = tokens.map((_, i) => base + i);
    base += tokens.length;
    if (sc.id > 13) return;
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
      if ((punct && cur.length >= 2) || (cur.length >= 4 && !keep) || cur.length >= 6 || /[.?!]$/.test(tk)) {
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

/* ---------- final question (scene 14): builds with the voice, stays to the end */
export const FINAL_LINES: {text: string; at: number; color?: string; size?: number}[] = [
  {text: 'Y TÚ…', at: wordAt(14, 'y'), size: 54},
  {text: 'SI VOLVIERA', at: wordAt(14, 'si')},
  {text: 'POR UNA ÚLTIMA NOCHE…', at: wordAt(14, 'por'), color: KEY.nost},
  {text: '¿QUÉ LE DIRÍAS?', at: wordAt(14, '¿qué'), color: KEY.love, size: 84},
];
