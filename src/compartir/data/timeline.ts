/**
 * «Compartir» timeline. All times in seconds — edit here to re-sync.
 * Voice: public/compartir/audio/voz.wav (66.07 s, last sound at 65.77 s). Scene windows start just
 * before each scene's first spoken word; subtitle cues are aligned to the transcribed word timings.
 */
export const FPS = 30;
export const VOICE_FILE: string | null = 'compartir/audio/voz-mezcla.wav'; // voz.wav normalised (~-18 LUFS, -1.5 dBTP) (original kept)
export const MUSIC_FILE = 'compartir/audio/musica.wav';
export const VOICE_END = 65.8; // end of the last spoken word
export const TAIL = 2.5;
export const DURATION = VOICE_END + TAIL;
export const DURATION_FRAMES = Math.ceil(DURATION * FPS);

/** Music volume: clearly audible bed; lowered under the voice when there is one. */
export const MUSIC = {withVoice: 0.4, noVoice: 1.0, tail: 0.8};

export type Scene = {id: number; from: number; to: number; badge: string; voice: string; keys: string[]};

export const SCENES: Scene[] = [
  {id: 1, from: 0, to: 8.2, badge: 'LO COTIDIANO · EN CALMA', voice: '¿Alguna vez has conocido a alguien con quien no necesitas hacer nada especial? Porque solo estar ahí ya se siente suficiente.', keys: ['NADA ESPECIAL', 'ESTAR AHÍ', 'SUFICIENTE']},
  {id: 2, from: 8.2, to: 18.4, badge: 'COMPARTIR · CARLA MORRISON', voice: 'De eso nos habla Compartir, de Carla Morrison. Una canción sobre ese tipo de amor que no busca impresionar, sino quedarse.', keys: ['COMPARTIR', 'IMPRESIONAR', 'QUEDARSE']},
  {id: 3, from: 18.4, to: 28.7, badge: 'LA RUTINA · DÍA A DÍA', voice: 'Es querer entregarle a alguien tus días normales. Las mañanas con sueño, las tardes en silencio y hasta el cansancio cuando acaba el día.', keys: ['DÍAS NORMALES', 'EN SILENCIO', 'CANSANCIO']},
  {id: 4, from: 28.7, to: 37.1, badge: 'EL TIEMPO · JUNTOS', voice: 'Es mirar a esa persona en medio de lo cotidiano y darte cuenta de que el tiempo corre distinto cuando caminan juntos.', keys: ['LO COTIDIANO', 'CORRE DISTINTO', 'JUNTOS']},
  {id: 5, from: 37.1, to: 47.7, badge: 'CONFIANZA · SIN MUROS', voice: 'Porque querer de verdad no siempre se trata de grandes promesas. A veces es simplemente bajar la guardia y dejar que alguien entre a tu mundo.', keys: ['GRANDES PROMESAS', 'BAJAR LA GUARDIA', 'TU MUNDO']},
  {id: 6, from: 47.7, to: 57.3, badge: 'SILENCIO · HOGAR', voice: 'Es sentir paz en una mirada, sin tener que llenar cada pausa con palabras. Sabiendo que ese lugar se siente como hogar.', keys: ['PAZ', 'UNA MIRADA', 'HOGAR']},
  {id: 7, from: 57.3, to: DURATION, badge: 'COMPARTIR · SIN PRISA', voice: 'Y quizás amar sea precisamente eso, encontrar a alguien con quien compartir la vida. Sin prisa. Tal como es.', keys: ['COMPARTIR LA VIDA', 'SIN PRISA', 'TAL COMO ES']},
];

import {VOZ_WORDS} from './vozWords';

export type Cue = {from: number; to: number; words: {text: string; highlight: boolean}[]};

const norm = (s: string) => s.toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-ZÑ ]/g, '');

/** Subtitle cues: 2–4 words, split at punctuation, keywords flagged. */
export const CUES: Cue[] = (() => {
  const out: Cue[] = [];
  const scTokens: string[] = [];
  const scGroups: number[][] = [];
  SCENES.forEach((sc) => {
    const base = scTokens.length;
    const tokens = sc.voice.split(/\s+/);
    // keyword flags (multi-word phrases)
    const flags = tokens.map(() => false);
    sc.keys.forEach((k) => {
      const kw = norm(k).split(' ');
      for (let i = 0; i + kw.length <= tokens.length; i++) {
        if (kw.every((w, j) => norm(tokens[i + j]) === w)) for (let j = 0; j < kw.length; j++) flags[i + j] = true;
      }
    });
    // group 2–4 words, prefer breaking after punctuation, never splitting a keyword phrase
    const groups: number[][] = [];
    let cur: number[] = [];
    tokens.forEach((tk, i) => {
      cur.push(i);
      const punct = /[.,?!]$/.test(tk);
      const nextKeyCont = flags[i] && flags[i + 1];
      if ((punct && cur.length >= 2) || (cur.length >= 4 && !nextKeyCont) || (cur.length >= 3 && punct)) {
        groups.push(cur);
        cur = [];
      }
    });
    if (cur.length) {
      if (cur.length === 1 && groups.length) groups[groups.length - 1].push(...cur);
      else groups.push(cur);
    }
    groups.forEach((g) => out.push({from: base + g[0], to: 0, words: g.map((i) => ({text: tokens[i].toUpperCase(), highlight: flags[i]}))}));
    scTokens.push(...tokens);
    scGroups.push(...groups.map((g) => g.map((i) => base + i)));
  });
  // map every script token to a voice time (LCS alignment on normalized words, interpolate the rest)
  const A = scTokens.map(norm);
  const B = VOZ_WORDS.map((w) => norm(w[2]));
  const L = Array.from({length: A.length + 1}, () => new Array<number>(B.length + 1).fill(0));
  for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const st: (number | null)[] = A.map(() => null);
  const en: (number | null)[] = A.map(() => null);
  for (let i = 0, j = 0; i < A.length && j < B.length; ) {
    if (A[i] === B[j]) { st[i] = VOZ_WORDS[j][0]; en[i] = VOZ_WORDS[j][1]; i++; j++; }
    else if (L[i + 1][j] >= L[i][j + 1]) i++;
    else j++;
  }
  const fill = (arr: (number | null)[]) => arr.map((v, i) => {
    if (v !== null) return v;
    let p = i - 1; while (p >= 0 && arr[p] === null) p--;
    let n = i + 1; while (n < arr.length && arr[n] === null) n++;
    const pv = p >= 0 ? (arr[p] as number) : 0;
    const nv = n < arr.length ? (arr[n] as number) : VOICE_END;
    return pv + ((nv - pv) * (i - p)) / (n - p);
  });
  const S = fill(st);
  const E = fill(en);
  out.forEach((c, k) => {
    const g = scGroups[k];
    c.from = Math.max(0, S[g[0]] - 0.08);
    const next = k + 1 < out.length ? Math.max(0, S[scGroups[k + 1][0]] - 0.08) : VOICE_END + 0.6;
    c.to = Math.min(next, E[g[g.length - 1]] + 0.9);
  });
  return out;
})();

export const sceneAt = (t: number) => SCENES.find((s) => t < s.to) ?? SCENES[SCENES.length - 1];
