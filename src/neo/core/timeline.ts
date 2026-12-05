import words from '../../../public/neo/narracion.words.json';

/** Timeline from the real narration (61,27 s). Times in seconds. */
export const FPS = 60;
export const DURATION = 61.27;

export const PAL = {
  night: '#101321',
  deep: '#252B45',
  muted: '#535779',
  lavender: '#9385A6',
  rose: '#D5A38B',
  cream: '#F1D5B5',
};

/** Scene boundaries aligned with the sentences of the transcript. */
export const SCENES = [
  {id: 1, name: 'Extrañar a alguien', start: 0, end: 9.6},
  {id: 2, name: 'Cuando era tu todo', start: 9.6, end: 15.6},
  {id: 3, name: 'La última despedida', start: 15.6, end: 20.8},
  {id: 4, name: 'El mensaje que nunca envió', start: 20.8, end: 27.0},
  {id: 5, name: 'Un aroma familiar', start: 27.0, end: 34.7},
  {id: 6, name: 'Dejar ir', start: 34.7, end: 47.4},
  {id: 7, name: 'Aprender a vivir con el recuerdo', start: 47.4, end: DURATION},
] as const;

export const KEYWORDS = ['extrañado', 'vida', 'todo', 'pasado', 'despedida', 'definitiva', 'mensaje', 'borras', 'perfume', 'quererlo', 'lado', 'recordar', 'nostalgia', 'feliz', 'neo', 'roneo'];

export type Word = {text: string; start: number; end: number};
export type Chunk = {from: number; to: number; words: Word[]};

/** Subtitle chunks: at most 6 words, split at punctuation or pauses over 0.35 s. */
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
    if (cur.length >= 6 || /[.,;:?!¿¡…]$/.test(x.text)) flush();
  });
  flush();
  return out;
})();
