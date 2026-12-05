import React from 'react';
import words from '../../../public/neo/narracion.words.json';
import {clamp, ease} from '../../por-esos-ojos/core/anim';

type W = {text: string; start: number; end: number};

/** Phrases chosen by meaning (not by word count); each maps to consecutive words of the transcript. */
const PHRASES = [
  '¿Alguna vez has extrañado a alguien',
  'sabiendo que ya no debería volver a tu vida?',
  'De eso nos habla Neo Roneo,',
  'una canción que refleja',
  'lo difícil que es aceptar',
  'que alguien que alguna vez fue tu todo',
  'hoy forma parte de tu pasado,',
  'es recordar aquella última despedida',
  'sin saber que sería la definitiva.',
  'Son esas noches en las que',
  'escribes un mensaje,',
  'lo borras y te quedas con las ganas',
  'de saber cómo está.',
  'Es encontrarte con su perfume',
  'en cualquier lugar',
  'y sentir que por un instante',
  'todo vuelve a ser como antes.',
  'Y es que dejar ir a alguien',
  'no significa dejar de quererlo.',
  'A veces significa aceptar',
  'que su lugar ya no está a tu lado,',
  'aunque una parte de ti',
  'todavía desee que esté ahí.',
  'Porque hay personas que dejamos de ver',
  'pero que nunca dejamos de recordar',
  'y quizás la nostalgia sea precisamente eso.',
  'Extrañar algo que sabes que ya no volverá',
  'pero que por un momento',
  'te hizo inmensamente feliz.',
];
const KEY = ['extrañado', 'vida', 'neo', 'roneo', 'todo', 'pasado', 'despedida', 'definitiva', 'mensaje', 'borras', 'perfume', 'antes', 'dejar ir', 'quererlo', 'lado', 'ahí', 'recordar', 'nostalgia', 'feliz'];

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zñ]/g, '');

type Chunk = {from: number; to: number; lines: string[][]};
const CHUNKS: Chunk[] = (() => {
  const w = words as W[];
  const out: {words: W[]; text: string}[] = [];
  let i = 0;
  for (const ph of PHRASES) {
    const target = norm(ph);
    let acc = '';
    const ws: W[] = [];
    while (i < w.length && acc.length < target.length) {
      ws.push(w[i]);
      acc += norm(w[i].text);
      i++;
    }
    out.push({words: ws, text: ph});
  }
  return out.map((c, k) => {
    const from = c.words[0].start - 0.08;
    const lastEnd = c.words[c.words.length - 1].end;
    const next = out[k + 1]?.words[0].start ?? lastEnd + 1.2;
    const to = Math.min(next - 0.04, lastEnd + 0.9);
    // balance two lines by characters
    const tokens = c.text.split(' ');
    let best = [tokens];
    if (c.text.length > 24) {
      let bestD = 1e9;
      for (let s = 1; s < tokens.length; s++) {
        const a = tokens.slice(0, s).join(' ').length;
        const b = tokens.slice(s).join(' ').length;
        const d = Math.abs(a - b) + (a < b ? 0 : 2);
        if (d < bestD) {
          bestD = d;
          best = [tokens.slice(0, s), tokens.slice(s)];
        }
      }
    }
    return {from, to, lines: best};
  });
})();

export const Subtitles: React.FC<{t: number}> = ({t}) => {
  const c = CHUNKS.find((x) => t >= x.from && t < x.to);
  if (!c) return null;
  const out = 1 - clamp((t - (c.to - 0.12)) / 0.12);
  return (
    <div style={{position: 'absolute', left: 80, right: 160, top: 1420, textAlign: 'center', fontFamily: "'Inter Display', Inter, Arial, sans-serif", fontWeight: 800, fontSize: 58, lineHeight: 1.18, opacity: out, letterSpacing: 0.2}}>
      {c.lines.map((line, r) => {
        const k = ease(clamp((t - c.from - r * 0.07) / 0.22));
        return (
          <div key={r} style={{overflow: 'hidden', paddingBottom: 6}}>
            <div style={{transform: `translateY(${(1 - k) * 100}%)`, opacity: k}}>
              {line.map((w, i) => {
                const isKey = KEY.some((kw) => norm(w) === norm(kw) || (kw.includes(' ') && norm(c.lines.flat().join(' ')).includes(norm(kw)) && kw.split(' ').some((p) => norm(p) === norm(w))));
                return (
                  <span key={i} style={{color: isKey ? '#F2C14E' : '#FFFFFF', WebkitTextStroke: '5px #0d0e18', paintOrder: 'stroke fill', textShadow: '0 4px 14px rgba(0,0,0,0.6)', margin: '0 7px', display: 'inline-block'}}>
                    {w}
                  </span>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
