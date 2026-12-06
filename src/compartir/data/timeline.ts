/**
 * «Compartir» timeline. All times in seconds — edit here to re-sync.
 * VOICE: public/compartir/audio/voz.mp3 has NOT been delivered yet; scene windows follow the
 * approximate times of the script and subtitle times are spread inside each window by length.
 * When the voice arrives, set VOICE_FILE and replace SCENES/voice windows with the real timings.
 */
export const FPS = 30;
export const VOICE_FILE: string | null = null; // e.g. 'compartir/audio/voz.mp3'
export const MUSIC_FILE = 'compartir/audio/musica.wav';
export const VOICE_END = 60.0; // end of the last spoken word (real audio duration once delivered)
export const TAIL = 2.5;
export const DURATION = VOICE_END + TAIL;
export const DURATION_FRAMES = Math.ceil(DURATION * FPS);

/** Music volume: clearly audible bed; lowered under the voice when there is one. */
export const MUSIC = {withVoice: 0.32, noVoice: 1.0, tail: 0.55};

export type Scene = {id: number; from: number; to: number; badge: string; voice: string; keys: string[]};

export const SCENES: Scene[] = [
  {id: 1, from: 0, to: 8, badge: 'LO COTIDIANO · EN CALMA', voice: '¿Alguna vez has conocido a alguien con quien no necesitas hacer nada especial? Porque solo estar ahí ya se siente suficiente.', keys: ['NADA ESPECIAL', 'ESTAR AHÍ', 'SUFICIENTE']},
  {id: 2, from: 8, to: 17, badge: 'COMPARTIR · CARLA MORRISON', voice: 'De eso nos habla Compartir, de Carla Morrison. Una canción sobre ese tipo de amor que no busca impresionar, sino quedarse.', keys: ['COMPARTIR', 'IMPRESIONAR', 'QUEDARSE']},
  {id: 3, from: 17, to: 26, badge: 'LA RUTINA · DÍA A DÍA', voice: 'Es querer entregarle a alguien tus días normales. Las mañanas con sueño, las tardes en silencio y hasta el cansancio cuando acaba el día.', keys: ['DÍAS NORMALES', 'EN SILENCIO', 'CANSANCIO']},
  {id: 4, from: 26, to: 35, badge: 'EL TIEMPO · JUNTOS', voice: 'Es mirar a esa persona en medio de lo cotidiano y darte cuenta de que el tiempo corre distinto cuando caminan juntos.', keys: ['LO COTIDIANO', 'CORRE DISTINTO', 'JUNTOS']},
  {id: 5, from: 35, to: 44, badge: 'CONFIANZA · SIN MUROS', voice: 'Porque querer de verdad no siempre se trata de grandes promesas. A veces es simplemente bajar la guardia y dejar que alguien entre a tu mundo.', keys: ['GRANDES PROMESAS', 'BAJAR LA GUARDIA', 'TU MUNDO']},
  {id: 6, from: 44, to: 53, badge: 'SILENCIO · HOGAR', voice: 'Es sentir paz en una mirada, sin tener que llenar cada pausa con palabras. Sabiendo que ese lugar se siente como hogar.', keys: ['PAZ', 'UNA MIRADA', 'HOGAR']},
  {id: 7, from: 53, to: DURATION, badge: 'COMPARTIR · SIN PRISA', voice: 'Y quizás amar sea precisamente eso, encontrar a alguien con quien compartir la vida. Sin prisa. Tal como es.', keys: ['COMPARTIR LA VIDA', 'SIN PRISA', 'TAL COMO ES']},
];

export type Cue = {from: number; to: number; words: {text: string; highlight: boolean}[]};

const norm = (s: string) => s.toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-ZÑ ]/g, '');

/** Subtitle cues: 2–4 words, split at punctuation, keywords flagged. */
export const CUES: Cue[] = (() => {
  const out: Cue[] = [];
  SCENES.forEach((sc) => {
    const start = sc.from + 0.35;
    const end = (sc.id === 7 ? VOICE_END : sc.to) - 0.5;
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
    const weight = (g: number[]) => g.reduce((s, i) => s + tokens[i].length + 2, 0) + (/[.?!]$/.test(tokens[g[g.length - 1]]) ? 6 : /,$/.test(tokens[g[g.length - 1]]) ? 3 : 0);
    const total = groups.reduce((s, g) => s + weight(g), 0);
    let t = start;
    groups.forEach((g) => {
      const d = ((end - start) * weight(g)) / total;
      out.push({from: t, to: t + d, words: g.map((i) => ({text: tokens[i].toUpperCase(), highlight: flags[i]}))});
      t += d;
    });
  });
  return out;
})();

export const sceneAt = (t: number) => SCENES.find((s) => t < s.to) ?? SCENES[SCENES.length - 1];
