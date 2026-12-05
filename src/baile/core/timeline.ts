import words from '../../../public/baile/narracion.words.json';

/** Timeline from the real narration (narracion_baile.wav, 54,96 s). Times in seconds. */
export const FPS = 60;
export const DURATION = 54.96;
export const BPM = 120; // automatic estimate, to confirm by ear; drives the salsa count
export const BEAT = 60 / BPM;

/** Scene boundaries aligned to sentences of the transcript. */
export const SCENES = [
  {id: 1, name: 'Gancho', start: 0, end: 5.0, backdrop: 'room'},
  {id: 2, name: 'El futuro imaginado', start: 5.0, end: 11.5, backdrop: 'street'},
  {id: 3, name: 'La ausencia', start: 11.5, end: 18.4, backdrop: 'apartment'},
  {id: 4, name: 'El baile', start: 18.4, end: 29.8, backdrop: 'salon'},
  {id: 5, name: 'La conexión', start: 29.8, end: 37.4, backdrop: 'balcony'},
  {id: 6, name: 'Aceptar', start: 37.4, end: 46.6, backdrop: 'empty'},
  {id: 7, name: 'Reflexión final', start: 46.6, end: DURATION, backdrop: 'garden'},
] as const;

export const KEYWORDS = ['toda', 'vida', 'recuerdos', 'conexión', 'sentir', 'siempre', 'bailar', 'intimidad', 'confianza'];

export type Word = {text: string; start: number; end: number};
export type Chunk = {from: number; to: number; words: Word[]};

/** Subtitle chunks: at most 7 words, split at punctuation or pauses longer than 0.35 s. */
export const CHUNKS: Chunk[] = (() => {
  const w = words as Word[];
  const out: Chunk[] = [];
  let cur: Word[] = [];
  const flush = () => {
    if (cur.length) out.push({from: cur[0].start, to: cur[cur.length - 1].end, words: cur});
    cur = [];
  };
  w.forEach((x, i) => {
    const prev = w[i - 1];
    if (prev && x.start - prev.end > 0.35) flush();
    cur.push(x);
    if (cur.length >= 7 || /[.,;:?!¿¡…]$/.test(x.text)) flush();
  });
  flush();
  return out;
})();
