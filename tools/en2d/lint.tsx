/** Busca atributos SVG inválidos (NaN, undefined, tamaños negativos) en todos los planos, sin navegador. */
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {Shot} from '../../src/en2d/Film';
import {SHOTS} from '../../src/en2d/data/timeline';
const step = Number(process.argv[2] ?? 6);
const bad = new Map<string, number>();
let n = 0;
SHOTS.forEach((s, i) => {
  for (let f = s.start; f < s.end + 48; f += step) {
    n++;
    const h = renderToStaticMarkup(<svg><Shot i={i} f={f} /></svg>);
    for (const m of h.matchAll(/<(\w+)[^>]*?\s([\w-]+)="([^"]*(?:NaN|undefined|Infinity)[^"]*|-[\d.]+(?:e-?\d+)?)"/g)) {
      if (/^-/.test(m[3]) && !['r', 'rx', 'ry', 'width', 'height'].includes(m[2])) continue;
      const k = `${s.id} <${m[1]}> ${m[2]}=${m[3].slice(0, 60).replace(/[\d.]+/g, '#')}`;
      bad.set(k, (bad.get(k) ?? 0) + 1);
    }
    for (const m of h.matchAll(/ d="([^"]*)"/g)) if (!/^\s*[Mm]/.test(m[1]) && m[1]) bad.set(`${s.id} d=${m[1].slice(0, 40)}`, 1);
    for (const m of h.matchAll(/<(rect|circle|ellipse)[^>]*? (r|rx|ry|width|height)="(-[^"]*)"/g)) bad.set(`${s.id} <${m[1]}> ${m[2]} negativo`, 1);
  }
});
console.log(`${n} cuadros revisados, ${bad.size} problemas`);
bad.forEach((c, k) => console.log(c, k));
process.exit(bad.size ? 1 : 0);
