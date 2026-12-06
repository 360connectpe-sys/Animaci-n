import React from 'react';
import {Bush, Grass, Leaves, Rain, Silhouette, Splashes, Tree, TreePal, blob, mixC, proj, quad, rng} from './kit';

const OL = '#141522';

/* ============================== GOLDEN PARK (scenes 2, 5-memory, 6) ============================== */
/** Sunset park in one-point perspective. `zc` scrolls the world toward the camera (walking),
 *  `cold` turns the memory into the cold present (0 warm .. 1 cold night). */
export const ParkGolden: React.FC<{t: number; zc?: number; cold?: number}> = ({t, zc = 0, cold = 0}) => {
  const vp = {x: 540, y: 1120};
  const GY = 640;
  const C = (w: string, c: string) => mixC(w, c, cold);
  const pal: TreePal = {dark: C('#3f5a3a', '#141a2c'), mid: C('#6f8a45', '#1f2840'), light: C('#c9b45a', '#3a4466'), trunk: C('#4a3428', '#161420'), trunkD: C('#2e1f18', '#0c0b12')};
  const palFar: TreePal = {dark: C('#8a6a6a', '#1c2238'), mid: C('#a47c70', '#252c48'), light: C('#d9a682', '#2f3756'), trunk: C('#6a4e48', '#1a1d30'), trunkD: C('#5a4040', '#141628')};
  const trees: {X: number; d: number; seed: number}[] = [];
  for (let i = -6; i < 16; i++) trees.push({X: (i % 2 ? 1 : -1) * (700 + (((i + 20) * 97) % 160)), d: 1.15 + i * 0.62, seed: 70 + i});
  const lamps = Array.from({length: 9}).map((_, i) => ({X: (i % 2 ? 1 : -1) * 380, d: -1.4 + i * 1.5}));
  const vis = (d: number) => d - zc;
  const items = [
    ...trees.map((tr) => ({kind: 'tree' as const, z: vis(tr.d), ...tr})),
    ...lamps.map((l, i) => ({kind: 'lamp' as const, z: vis(l.d), X: l.X, d: l.d, seed: i})),
    {kind: 'bench' as const, z: vis(2.4), X: 520, d: 2.4, seed: 0},
  ]
    .filter((it) => it.z > 0.45 && it.z < 12)
    .sort((a, b) => b.z - a.z);
  const r = rng(3);
  return (
    <g>
      <defs>
        <linearGradient id="pg-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C('#3c3a63', '#0b0f1f')} />
          <stop offset="0.45" stopColor={C('#9a6f88', '#1a1f38')} />
          <stop offset="0.8" stopColor={C('#e8a77a', '#2b3358')} />
          <stop offset="1" stopColor={C('#f6d29a', '#3c4466')} />
        </linearGradient>
        <radialGradient id="pg-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff3cf" stopOpacity={0.95} />
          <stop offset="0.25" stopColor="#ffd28a" stopOpacity={0.55} />
          <stop offset="1" stopColor="#ffb070" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="pg-grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C('#a69a58', '#1a2234')} />
          <stop offset="1" stopColor={C('#4f6a3a', '#10162a')} />
        </linearGradient>
        <linearGradient id="pg-path" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C('#e8c79a', '#2c3350')} />
          <stop offset="1" stopColor={C('#b48b66', '#1c2138')} />
        </linearGradient>
        <linearGradient id="pg-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C('#f6d29a', '#3c4466')} stopOpacity={0} />
          <stop offset="1" stopColor={C('#f6d29a', '#3c4466')} stopOpacity={0.75} />
        </linearGradient>
      </defs>
      <rect x={-800} y={-800} width={2700} height={1930} fill="url(#pg-sky)" />
      <g opacity={1 - cold}>
        <circle cx={640} cy={1060} r={360} fill="url(#pg-sun)" />
        <circle cx={640} cy={1080} r={64} fill="#fff1c8" />
        {/* soft god rays */}
        {[-0.5, -0.2, 0.15, 0.45].map((a, i) => (
          <path key={i} d={`M 640 1080 L ${640 + Math.sin(a) * 1600 - 60} ${1080 - Math.cos(a) * 1600} L ${640 + Math.sin(a) * 1600 + 60} ${1080 - Math.cos(a) * 1600} Z`} fill="#fff1c8" opacity={0.05 + 0.02 * Math.sin(t * 0.7 + i)} />
        ))}
      </g>
      {/* clouds lit from below */}
      {[[200, 420, 260, 40], [820, 300, 300, 46], [480, 640, 220, 30], [-60, 760, 260, 34]].map(([x, y, w, h], i) => (
        <g key={i} transform={`translate(${Math.sin(t * 0.05 + i) * 20} 0)`}>
          <path d={blob(x, y, w, h, 80 + i, 12, 0.35)} fill={C('#c98a86', '#1d2340')} opacity={0.85} />
          <path d={blob(x + 10, y + h * 0.4, w * 0.8, h * 0.4, 90 + i, 10, 0.3)} fill={C('#f3bf8e', '#2a3150')} opacity={0.8} />
        </g>
      ))}
      {/* far city silhouette */}
      <g fill={C('#9b7f9a', '#1f2540')} opacity={0.85}>
        {[[-200, 160], [-110, 240], [-40, 190], [40, 300], [120, 220], [200, 170], [700, 200], [770, 280], [850, 230], [930, 330], [1010, 210], [1090, 260], [1180, 180]].map(([x, h], i) => (
          <g key={i}>
            <rect x={x} y={1120 - h} width={76} height={h} />
            {i === 3 && <path d={`M ${x + 38} ${1120 - h - 60} L ${x + 38} ${1120 - h}`} stroke={C('#9b7f9a', '#1f2540')} strokeWidth={6} />}
            {i === 9 && <path d={`M ${x} ${1120 - h} Q ${x + 38} ${1120 - h - 60} ${x + 76} ${1120 - h} Z`} />}
          </g>
        ))}
      </g>
      {/* far tree line */}
      {Array.from({length: 18}).map((_, i) => (
        <path key={i} d={blob(-300 + i * 100, 1110, 80, 40 + (i % 3) * 14, 200 + i, 9, 0.3)} fill={C('#8f7470', '#1a2036')} />
      ))}
      <rect x={-800} y={900} width={2700} height={240} fill="url(#pg-haze)" />
      {/* ground */}
      <rect x={-800} y={1118} width={2700} height={1400} fill="url(#pg-grass)" />
      {/* path */}
      {(() => {
        const a = proj(vp, -300, GY, 0.45);
        const b = proj(vp, 300, GY, 0.45);
        const c = proj(vp, 300, GY, 40);
        const d = proj(vp, -300, GY, 40);
        return <path d={quad([a, b, c, d])} fill="url(#pg-path)" />;
      })()}
      {/* paving joints scroll with the walk */}
      {Array.from({length: 40}).map((_, k) => {
        const z = 0.45 + ((((k * 0.32 - zc) % 12.8) + 12.8) % 12.8);
        if (z > 12) return null;
        const a = proj(vp, -300, GY, z);
        const b = proj(vp, 300, GY, z);
        return <path key={k} d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`} stroke={C('#9a7556', '#151a2e')} strokeWidth={Math.max(0.6, 4 / z)} opacity={0.7} />;
      })}
      {[-150, 0, 150].map((X) => {
        const a = proj(vp, X, GY, 0.45);
        const b = proj(vp, X, GY, 40);
        return <path key={X} d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`} stroke={C('#9a7556', '#151a2e')} strokeWidth={3} opacity={0.4} />;
      })}
      {/* path edging stones */}
      {[-1, 1].map((s) => {
        const a = proj(vp, s * 300, GY, 0.45);
        const b = proj(vp, s * 300, GY, 40);
        return <path key={s} d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`} stroke={C('#7d6a52', '#151a2e')} strokeWidth={10} />;
      })}
      {/* objects in depth order */}
      {items.map((it, i) => {
        const p = proj(vp, it.X, GY, it.z);
        const sc = 1 / it.z;
        if (it.kind === 'tree') {
          const sh = proj(vp, it.X * 0.75, GY, Math.max(0.46, it.z - 0.9));
          return (
            <g key={`t${it.seed}`}>
              <path d={`M ${p.x - 30 * sc} ${p.y} L ${p.x + 30 * sc} ${p.y} L ${sh.x + 60 * sc} ${sh.y} L ${sh.x - 60 * sc} ${sh.y} Z`} fill="#000" opacity={0.18 * (1 - cold)} />
              <Tree x={p.x} y={p.y} h={1200 * sc} seed={it.seed} t={t} pal={it.z > 5 ? palFar : pal} lit={p.x > 540 ? -1 : 1} detail={it.z < 5} />
              <Grass x0={p.x - 160 * sc} x1={p.x + 160 * sc} y={p.y + 4 * sc} h={46 * sc} seed={it.seed} t={t} color={pal.mid} color2={pal.dark} n={14} />
            </g>
          );
        }
        if (it.kind === 'lamp') {
          return (
            <g key={`l${i}`} transform={`translate(${p.x} ${p.y}) scale(${sc})`}>
              <rect x={-9} y={-640} width={18} height={640} fill={C('#2b2a30', '#0f1120')} />
              <rect x={-20} y={-30} width={40} height={30} fill={C('#2b2a30', '#0f1120')} />
              <path d="M -34 -640 L 34 -640 L 24 -700 L -24 -700 Z" fill={C('#2b2a30', '#0f1120')} />
              <ellipse cx={0} cy={-668} rx={16} ry={20} fill={C('#ffe0a0', '#c9d6ff')} opacity={0.55 - 0.25 * cold} />
              {cold > 0.3 && <circle cx={0} cy={-668} r={120} fill="#9fb4ff" opacity={0.12 * cold} />}
            </g>
          );
        }
        return (
          <g key="bench" transform={`translate(${p.x} ${p.y}) scale(${sc})`}>
            <ellipse cx={0} cy={6} rx={260} ry={20} fill="#000" opacity={0.25} />
            {[-200, 200].map((x) => (
              <path key={x} d={`M ${x} 0 L ${x} -150 M ${x - 10} -150 Q ${x} -190 ${x + 10} -150 M ${x} -150 L ${x - 6} -300`} stroke={C('#2b2a30', '#0f1120')} strokeWidth={12} fill="none" />
            ))}
            {[0, 1, 2].map((k) => (
              <rect key={k} x={-240} y={-300 + k * 40} width={480} height={28} rx={5} fill={C('#8a5a3e', '#2a2438')} stroke={OL} strokeWidth={3} />
            ))}
            <rect x={-250} y={-160} width={500} height={34} rx={6} fill={C('#9a6a48', '#2f2a40')} stroke={OL} strokeWidth={3} />
          </g>
        );
      })}
      {/* foreground bushes and leaves */}
      <Bush x={-60} y={2010} w={460} h={300} seed={7} t={t} pal={pal} lit={1} />
      <Bush x={1140} y={2020} w={480} h={320} seed={8} t={t} pal={pal} lit={-1} />
      <Leaves t={t} n={cold > 0.6 ? 6 : 22} x={-200} y={300} w={1500} h={1700} seed={9} colors={[C('#e0a45a', '#535779'), C('#c97a46', '#3c4466'), C('#f0c26a', '#535779')]} size={11} />
    </g>
  );
};

/* ============================== NIGHT STREET (scene 5) ============================== */
type Bld = {side: number; d0: number; d1: number; H: number; c: string; seed: number; shop: string; sign: string};
const SHOPS = [
  ['#ffcf8a', 'CAFÉ'],
  ['#ff9f8a', 'FLORES'],
  ['#ffd9a0', 'LIBROS'],
  ['#9fe3c0', 'FARMACIA'],
  ['#ffb3c6', 'PANADERÍA'],
  ['#ffcf8a', 'BAR'],
  ['#c9d6ff', 'LAVANDERÍA'],
  ['#ffd9a0', 'MERCADO'],
];

/** Rainy pedestrian street in one-point perspective. `zc` moves the world (the camera walks back with him). */
export const Street: React.FC<{t: number; zc: number; warm?: number; t0?: number; sunset?: number; lampsOn?: number}> = ({t, zc, warm = 0, t0 = 27, sunset = 0, lampsOn = 1}) => {
  const vp = {x: 540, y: 1080};
  const GY = 640;
  const XW = 560;
  const r = rng(31);
  const blds: Bld[] = [];
  [-1, 1].forEach((side) => {
    let d = -4.5;
    let k = side > 0 ? 3 : 0;
    while (d < 14) {
      const len = 1.1 + r() * 1.2;
      const [sc, sign] = SHOPS[k % SHOPS.length];
      blds.push({side, d0: d, d1: d + len, H: -(1600 + r() * 1300), c: ['#2a2f4c', '#33395a', '#2d2a44', '#383352', '#283048'][k % 5], seed: k * 13 + 1, shop: sc, sign});
      d += len;
      k++;
    }
  });
  const Z = (d: number) => d - zc;
  const P = (X: number, Y: number, d: number) => proj(vp, X, Y, Math.max(0.3, Z(d)));
  const lampsD = Array.from({length: 13}).map((_, i) => ({side: i % 2 ? 1 : -1, d: -3 + i * 1.3}));
  const people = [
    {X: -260, d: 6.5, s: 1.0, c: '#1e2238', u: '#3a3552', sp: -0.25},
    {X: 230, d: 8.0, s: 1.0, c: '#20243a', u: '#535779', sp: 0.2},
    {X: -120, d: 10.5, s: 1.0, c: '#252a44', u: '', sp: -0.15},
    {X: 330, d: 4.6, s: 1.0, c: '#1b1f33', u: '#9385a6', sp: -0.3},
  ];
  return (
    <g>
      <defs>
        <linearGradient id="sv-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mixC('#0a0d1c', '#3a4a8a', sunset)} />
          <stop offset="1" stopColor={mixC('#3a4070', '#f39a6a', sunset)} />
        </linearGradient>
        <linearGradient id="sv-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mixC('#3c4268', '#b9806a', sunset)} />
          <stop offset="0.25" stopColor={mixC('#20253f', '#6a5060', sunset)} />
          <stop offset="1" stopColor={mixC('#121528', '#3a3048', sunset)} />
        </linearGradient>
        <radialGradient id="sv-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd59a" stopOpacity={0.5} />
          <stop offset="1" stopColor="#ffd59a" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="sv-refl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd59a" stopOpacity={0.45} />
          <stop offset="1" stopColor="#ffd59a" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={-800} y={-800} width={2700} height={1900} fill="url(#sv-sky)" />
      {/* street end: cross street with lit facades and haze */}
      {(() => {
        const zEnd = Math.max(1, 14.5 - zc);
        const a = proj(vp, -XW, -2200, zEnd);
        const b = proj(vp, XW, GY, zEnd);
        return (
          <g>
            <rect x={a.x} y={a.y} width={b.x - a.x} height={b.y - a.y} fill="#2b3156" />
            {Array.from({length: 18}).map((_, i) => (
              <rect key={i} x={a.x + 6 + (i % 6) * ((b.x - a.x) / 6)} y={a.y + 10 + Math.floor(i / 6) * ((b.y - a.y) / 4)} width={(b.x - a.x) / 10} height={(b.y - a.y) / 9} fill={i % 3 ? '#ffcf8a' : '#3a4166'} opacity={0.7} />
            ))}
            <ellipse cx={vp.x} cy={b.y} rx={(b.x - a.x) * 0.9} ry={(b.y - a.y) * 0.35} fill="#ffd59a" opacity={0.18} />
          </g>
        );
      })()}
      {/* ground: wet cobbles */}
      {(() => {
        const a = P(-XW, GY, zc + 0.3);
        const b = P(XW, GY, zc + 0.3);
        const c = proj(vp, XW, GY, 14.5 - zc);
        const d = proj(vp, -XW, GY, 14.5 - zc);
        return <path d={quad([a, b, c, d])} fill="url(#sv-ground)" />;
      })()}
      {Array.from({length: 60}).map((_, k) => {
        const z = 0.3 + ((((k * 0.22 - zc) % 13.2) + 13.2) % 13.2);
        const a = proj(vp, -XW, GY, z);
        const b = proj(vp, XW, GY, z);
        return <path key={k} d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`} stroke="#0f1222" strokeWidth={Math.max(0.5, 3.2 / z)} opacity={0.8} />;
      })}
      {Array.from({length: 15}).map((_, i) => {
        const X = -XW + (i + 0.5) * ((2 * XW) / 15);
        const a = proj(vp, X, GY, 0.3);
        const b = proj(vp, X, GY, 14.5);
        return <path key={i} d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`} stroke="#0f1222" strokeWidth={2} opacity={0.6} />;
      })}
      {/* puddles */}
      {[[-200, 2.2, 160], [180, 3.4, 220], [-60, 5.1, 200], [260, 1.4, 140]].map(([X, d, w], i) => {
        const z = Z(d);
        if (z < 0.35) return null;
        const p = proj(vp, X, GY, z);
        return <ellipse key={i} cx={p.x} cy={p.y} rx={w / z} ry={w / z / 6} fill="#5a628f" opacity={0.35} />;
      })}
      {/* facades, far to near */}
      {[...blds]
        .filter((b) => Z(b.d1) > 0.3 && Z(b.d0) < 14)
        .sort((a, b) => b.d0 - a.d0)
        .map((b) => {
          const X = b.side * XW;
          const d0 = Math.max(b.d0, zc + 0.3);
          const f = [P(X, GY, d0), P(X, GY, b.d1), P(X, b.H, b.d1), P(X, b.H, d0)];
          const rr = rng(b.seed);
          const floors = Math.floor((GY - 420 - b.H) / 340);
          const cols = Math.max(1, Math.floor((b.d1 - b.d0) / 0.55));
          const shopTop = GY - 420;
          return (
            <g key={`${b.side}-${b.seed}`}>
              <path d={quad(f)} fill={b.c} stroke="#121426" strokeWidth={2} />
              {/* cornice */}
              <path d={quad([P(X, b.H, d0), P(X, b.H, b.d1), P(X - b.side * 40, b.H + 40, b.d1), P(X - b.side * 40, b.H + 40, d0)])} fill="#4a4f74" />
              {/* drainpipe */}
              {(() => {
                const a = P(X, b.H + 40, b.d1 - 0.03);
                const c = P(X, GY, b.d1 - 0.03);
                return <path d={`M ${a.x} ${a.y} L ${c.x} ${c.y}`} stroke="#1a1d30" strokeWidth={Math.max(1, 8 / Math.max(0.5, Z(b.d1)))} />;
              })()}
              {/* upper windows with frames, some lit, some with balconies */}
              {Array.from({length: floors}).map((_, fl) =>
                Array.from({length: cols}).map((__, cI) => {
                  const dd0 = b.d0 + ((cI + 0.25) * (b.d1 - b.d0)) / cols;
                  const dd1 = b.d0 + ((cI + 0.75) * (b.d1 - b.d0)) / cols;
                  if (Z(dd0) < 0.32) return null;
                  const y0 = shopTop - 90 - fl * 340 - 200;
                  const y1 = shopTop - 90 - fl * 340;
                  const lit = rr() > 0.55;
                  const balcony = rr() > 0.7 && fl < 3;
                  const fr = [P(X, y0, dd0), P(X, y0, dd1), P(X, y1, dd1), P(X, y1, dd0)];
                  const inner = [P(X, y0 + 14, dd0 + 0.03), P(X, y0 + 14, dd1 - 0.03), P(X, y1 - 14, dd1 - 0.03), P(X, y1 - 14, dd0 + 0.03)];
                  const mid = [P(X, (y0 + y1) / 2, dd0 + 0.03), P(X, (y0 + y1) / 2, dd1 - 0.03)];
                  const vm = [P(X, y0 + 14, (dd0 + dd1) / 2), P(X, y1 - 14, (dd0 + dd1) / 2)];
                  return (
                    <g key={`${fl}-${cI}`}>
                      <path d={quad(fr)} fill="#555a80" />
                      <path d={quad(inner)} fill={lit ? '#ffcf8a' : '#161a30'} opacity={lit ? 0.85 : 1} />
                      {lit && rr() > 0.5 && <path d={quad([inner[0], P(X, y0 + 14, dd0 + 0.1), P(X, y1 - 14, dd0 + 0.1), inner[3]])} fill="#b0503f" opacity={0.7} />}
                      <path d={`M ${mid[0].x} ${mid[0].y} L ${mid[1].x} ${mid[1].y} M ${vm[0].x} ${vm[0].y} L ${vm[1].x} ${vm[1].y}`} stroke="#555a80" strokeWidth={Math.max(1, 6 / Math.max(0.5, Z(dd0)))} />
                      <path d={quad([P(X, y1, dd0 - 0.02), P(X, y1, dd1 + 0.02), P(X - b.side * 26, y1 + 14, dd1 + 0.02), P(X - b.side * 26, y1 + 14, dd0 - 0.02)])} fill="#6a6f94" />
                      {balcony && (
                        <g>
                          <path d={quad([P(X, y1 + 14, dd0 - 0.06), P(X, y1 + 14, dd1 + 0.06), P(X - b.side * 90, y1 + 14, dd1 + 0.06), P(X - b.side * 90, y1 + 14, dd0 - 0.06)])} fill="#3a3f62" />
                          {Array.from({length: 7}).map((___, bi) => {
                            const dd = dd0 - 0.06 + (bi / 6) * (dd1 - dd0 + 0.12);
                            const a = P(X - b.side * 90, y1 + 14, dd);
                            const c = P(X - b.side * 90, y1 - 70, dd);
                            return <path key={bi} d={`M ${a.x} ${a.y} L ${c.x} ${c.y}`} stroke="#0f1222" strokeWidth={Math.max(0.8, 4 / Math.max(0.5, Z(dd)))} />;
                          })}
                          {(() => {
                            const a = P(X - b.side * 90, y1 - 70, dd0 - 0.06);
                            const c = P(X - b.side * 90, y1 - 70, dd1 + 0.06);
                            return <path d={`M ${a.x} ${a.y} L ${c.x} ${c.y}`} stroke="#0f1222" strokeWidth={Math.max(1, 6 / Math.max(0.5, Z(dd0)))} />;
                          })()}
                        </g>
                      )}
                    </g>
                  );
                }),
              )}
              {/* ground floor shop: window, door, awning */}
              {(() => {
                const s0 = b.d0 + 0.12;
                const s1 = b.d1 - 0.35;
                if (Z(s1) < 0.32) return null;
                const sw = [P(X, shopTop + 40, Math.max(s0, zc + 0.32)), P(X, shopTop + 40, s1), P(X, GY - 40, s1), P(X, GY - 40, Math.max(s0, zc + 0.32))];
                const door = [P(X, shopTop + 60, s1 + 0.06), P(X, shopTop + 60, b.d1 - 0.1), P(X, GY, b.d1 - 0.1), P(X, GY, s1 + 0.06)];
                const aw = [P(X, shopTop, Math.max(s0 - 0.05, zc + 0.31)), P(X, shopTop, b.d1 - 0.05), P(X - b.side * 150, shopTop + 90, b.d1 - 0.05), P(X - b.side * 150, shopTop + 90, Math.max(s0 - 0.05, zc + 0.31))];
                const zs = Math.max(0.4, Z((b.d0 + b.d1) / 2));
                const blade = P(X - b.side * 120, shopTop - 120, b.d0 + 0.2);
                return (
                  <g>
                    <path d={quad(sw)} fill={b.shop} opacity={0.75} />
                    <path d={quad(sw)} fill="none" stroke="#2a2440" strokeWidth={Math.max(1, 8 / zs)} />
                    <path d={quad(door)} fill="#3b2a22" stroke="#141522" strokeWidth={Math.max(1, 4 / zs)} />
                    <path d={quad(aw)} fill={b.seed % 3 ? '#8e4a3c' : '#535779'} />
                    {Array.from({length: 6}).map((_, si) => {
                      const dd = Math.max(s0 - 0.05, zc + 0.31) + (si / 6) * (b.d1 - 0.05 - Math.max(s0 - 0.05, zc + 0.31));
                      const a = P(X, shopTop, dd);
                      const c = P(X - b.side * 150, shopTop + 90, dd);
                      return si % 2 ? <path key={si} d={`M ${a.x} ${a.y} L ${c.x} ${c.y}`} stroke="#f1d5b5" strokeWidth={Math.max(1, 10 / zs)} opacity={0.35} /> : null;
                    })}
                    {Z(b.d0 + 0.2) > 0.6 && (
                      <g transform={`translate(${blade.x} ${blade.y}) scale(${1 / Z(b.d0 + 0.2)})`}>
                        <path d={`M 0 -80 L 0 -40`} stroke="#141522" strokeWidth={4} />
                        <rect x={-110} y={-40} width={220} height={70} rx={10} fill="#141522" stroke={b.shop} strokeWidth={4} />
                        <text x={0} y={8} textAnchor="middle" fontFamily="Inter, Arial" fontWeight={800} fontSize={34} fill={b.shop}>{b.sign}</text>
                      </g>
                    )}
                    {/* coloured reflection of the shop on the wet ground */}
                    <path d={quad([P(X - b.side * 10, GY, Math.max(s0, zc + 0.32)), P(X - b.side * 10, GY, s1), P(X - b.side * 160, GY, s1), P(X - b.side * 160, GY, Math.max(s0, zc + 0.32))])} fill={b.shop} opacity={0.12} />
                  </g>
                );
              })()}
            </g>
          );
        })}
      {/* overhead cables */}
      {[2.5, 6, 9.5].map((d, i) => {
        const z = Z(d);
        if (z < 0.4) return null;
        const a = proj(vp, -XW, -1500, z);
        const b = proj(vp, XW, -1500, z);
        return <path key={i} d={`M ${a.x} ${a.y} Q ${vp.x} ${a.y + 160 / z} ${b.x} ${b.y}`} stroke="#0c0e1c" strokeWidth={Math.max(1, 4 / z)} fill="none" />;
      })}
      {/* lamps with reflections on the wet cobbles */}
      {lampsD
        .filter((l) => Z(l.d) > 0.4 && Z(l.d) < 13)
        .sort((a, b) => b.d - a.d)
        .map((l, i) => {
          const z = Z(l.d);
          const X = l.side * 440;
          const base = proj(vp, X, GY, z);
          const head = proj(vp, X, -620, z);
          const sc = 1 / z;
          return (
            <g key={i}>
              <path d={`M ${base.x - 22 * sc} ${base.y} L ${base.x + 22 * sc} ${base.y + 620 * sc * 0.9}`} fill="none" />
              <rect x={base.x - 28 * sc} y={base.y + 6 * sc} width={56 * sc} height={540 * sc} fill="url(#sv-refl)" opacity={0.9 * lampsOn * (1 - 0.6 * sunset)} />
              <rect x={base.x - 6 * sc} y={head.y} width={12 * sc} height={base.y - head.y} fill="#141522" />
              <path d={`M ${head.x} ${head.y} Q ${head.x - l.side * 60 * sc} ${head.y - 40 * sc} ${head.x - l.side * 90 * sc} ${head.y + 10 * sc}`} stroke="#141522" strokeWidth={8 * sc} fill="none" />
              <circle cx={head.x - l.side * 90 * sc} cy={head.y + 30 * sc} r={160 * sc} fill="url(#sv-glow)" opacity={lampsOn} />
              <ellipse cx={head.x - l.side * 90 * sc} cy={head.y + 24 * sc} rx={22 * sc} ry={12 * sc} fill={mixC('#8a8a9a', '#ffe7b8', lampsOn)} />
            </g>
          );
        })}
      {/* passers-by (faceless, out of focus) */}
      <g filter="url(#n2-blur)">
        {people.map((p, i) => {
          const d = p.d + p.sp * (t - t0);
          const z = Z(d);
          if (z < 0.8 || z > 12) return null;
          const q = proj(vp, p.X, GY, z);
          return <Silhouette key={i} x={q.x} y={q.y} s={0.95 / z} color={p.c} t={t} seed={i} umbrella={p.u || undefined} />;
        })}
      </g>
      {sunset < 0.5 && <Splashes t={t} x={-100} y={1500} w={1300} h={420} n={26} seed={4} />}
      <rect x={-800} y={-800} width={2700} height={3000} fill="#ffb070" opacity={0.08 * warm} />
    </g>
  );
};

/* ============================== DAWN LAKE PARK (scene 7) ============================== */
/** Calm dawn by a lake: rising sun, layered hills, mist, willow, meadow with dew and a frontal bench. */
export const DawnPark: React.FC<{t: number; sun: number}> = ({t, sun}) => {
  const sy = 1250 - 170 * sun;
  const pal: TreePal = {dark: '#2f4a4a', mid: '#4f6e5e', light: '#a7b58a', trunk: '#3a2f33', trunkD: '#241d22'};
  const willow = (x: number, y: number, h: number) => (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M -26 0 Q -10 ${-h * 0.4} -40 ${-h * 0.8} L 0 ${-h * 0.82} Q 20 ${-h * 0.4} 26 0 Z`} fill="#3a2f33" />
      <path d={blob(-20, -h * 0.84, h * 0.42, h * 0.2, 71, 12, 0.25)} fill="#2f4a4a" />
      {Array.from({length: 34}).map((_, i) => {
        const sx = -20 + (i / 33 - 0.5) * h * 0.8;
        const len = h * (0.45 + ((i * 37) % 10) / 30);
        const sw = Math.sin(t * 0.9 + i * 0.5) * 18;
        return <path key={i} d={`M ${sx} ${-h * 0.86} Q ${sx + sw * 0.3} ${-h * 0.86 + len * 0.5} ${sx + sw} ${-h * 0.86 + len}`} stroke={i % 3 ? '#4f6e5e' : '#8fa07a'} strokeWidth={9} fill="none" strokeLinecap="round" />;
      })}
    </g>
  );
  return (
    <g>
      <defs>
        <linearGradient id="dp-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mixC('#1c2240', '#3a4670', sun)} />
          <stop offset="0.45" stopColor={mixC('#535779', '#8a7fa6', sun)} />
          <stop offset="0.75" stopColor={mixC('#9385a6', '#e9a98d', sun)} />
          <stop offset="1" stopColor={mixC('#d5a38b', '#f8dcb6', sun)} />
        </linearGradient>
        <radialGradient id="dp-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff4d8" stopOpacity={0.9} />
          <stop offset="0.3" stopColor="#ffd0a0" stopOpacity={0.4} />
          <stop offset="1" stopColor="#ffb08a" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="dp-lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mixC('#9385a6', '#f1c7a5', sun)} />
          <stop offset="1" stopColor="#3c4466" />
        </linearGradient>
        <linearGradient id="dp-meadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5d7466" />
          <stop offset="1" stopColor="#2b3a3c" />
        </linearGradient>
      </defs>
      <rect x={-800} y={-800} width={2700} height={2100} fill="url(#dp-sky)" />
      <circle cx={700} cy={sy} r={420} fill="url(#dp-sun)" opacity={0.6 + 0.4 * sun} />
      <circle cx={700} cy={sy} r={56} fill="#fff3d6" opacity={0.85} />
      {[[160, 520, 240, 22], [760, 380, 300, 26], [460, 760, 200, 16], [940, 700, 220, 18]].map(([x, y, w, h], i) => (
        <path key={i} d={blob(x + Math.sin(t * 0.04 + i) * 20, y, w, h, 300 + i, 12, 0.4)} fill={mixC('#7c6f98', '#f0b8a0', sun)} opacity={0.75} />
      ))}
      {/* birds */}
      {[0, 1, 2].map((i) => {
        const bx = ((t * 40 + i * 120) % 1600) - 300;
        const by = 560 + i * 40 + Math.sin(t + i) * 10;
        const f = Math.sin(t * 8 + i) * 6;
        return <path key={i} d={`M ${bx - 14} ${by - f} Q ${bx - 6} ${by - 6} ${bx} ${by} Q ${bx + 6} ${by - 6} ${bx + 14} ${by - f}`} stroke="#2b2a40" strokeWidth={3} fill="none" />;
      })}
      {/* hills in layers with haze */}
      <path d="M -800 1180 Q -400 1020 0 1120 Q 300 1060 560 1140 Q 900 1020 1300 1110 Q 1600 1060 1900 1160 L 1900 1300 L -800 1300 Z" fill={mixC('#6a6890', '#a48aa6', sun)} opacity={0.8} />
      <g fill={mixC('#5a5a80', '#8a7896', sun)} opacity={0.7}>
        {[[-120, 120], [-60, 180], [0, 140], [60, 210], [880, 150], [940, 240], [1000, 170]].map(([x, h], i) => (
          <rect key={i} x={x} y={1200 - h} width={54} height={h} />
        ))}
      </g>
      <path d="M -800 1230 Q -300 1150 200 1210 Q 600 1160 1000 1220 Q 1400 1170 1900 1230 L 1900 1300 L -800 1300 Z" fill={mixC('#47506e', '#6f7090', sun)} />
      {/* lake with sun column and ripples */}
      <rect x={-800} y={1240} width={2700} height={240} fill="url(#dp-lake)" />
      {Array.from({length: 16}).map((_, i) => {
        const y = 1250 + i * 14;
        const w = 30 + i * 8 + Math.sin(t * 2 + i) * 10;
        return <path key={i} d={`M ${700 - w} ${y} L ${700 + w} ${y}`} stroke="#fff1d2" strokeWidth={3} opacity={(0.5 - i * 0.025) * (0.5 + 0.5 * sun)} />;
      })}
      {Array.from({length: 10}).map((_, i) => (
        <path key={i} d={`M ${-200 + ((i * 173 + t * 12) % 1500)} ${1290 + (i % 5) * 36} l 60 0`} stroke="#d8d0e6" strokeWidth={2} opacity={0.35} />
      ))}
      {/* mist */}
      {[0, 1, 2].map((i) => (
        <path key={i} d={blob(((t * 14 + i * 600) % 2200) - 600, 1250 + i * 50, 520, 40, 400 + i, 12, 0.3)} fill="#f3e6f0" opacity={0.18} />
      ))}
      {/* reeds on the shore */}
      {Array.from({length: 40}).map((_, i) => {
        const x = -200 + i * 38 + ((i * 53) % 20);
        if (x > 220 && x < 860) return null;
        const h = 60 + ((i * 31) % 60);
        const sw = Math.sin(t * 1.4 + i) * 6;
        return <path key={i} d={`M ${x} 1480 Q ${x + sw * 0.4} ${1480 - h * 0.6} ${x + sw} ${1480 - h}`} stroke="#2b3a3c" strokeWidth={4} fill="none" />;
      })}
      {/* meadow */}
      <path d="M -800 1470 Q 540 1440 1900 1470 L 1900 2600 L -800 2600 Z" fill="url(#dp-meadow)" />
      <Grass x0={-300} x1={1400} y={1480} h={40} seed={5} t={t} color="#4f6e5e" color2="#3d5a52" n={110} />
      {willow(30, 1520, 820)}
      <Tree x={1150} y={1500} h={760} seed={93} t={t} pal={pal} lit={-1} />
      <Bush x={1000} y={1560} w={300} h={170} seed={44} t={t} pal={pal} lit={-1} />
      {/* lamp post (off) */}
      <g transform="translate(900 1640)">
        <rect x={-8} y={-560} width={16} height={560} fill="#262533" />
        <path d="M -30 -560 L 30 -560 L 22 -616 L -22 -616 Z" fill="#262533" />
        <rect x={-18} y={-606} width={36} height={40} fill="#c9c3d0" opacity={0.5} />
      </g>
      {/* bench (frontal), long soft shadow toward the camera */}
      <path d="M 250 1760 L 830 1760 L 980 1990 L 120 1990 Z" fill="#1a2228" opacity={0.25} />
      <g>
        {[300, 780].map((x) => (
          <g key={x}>
            <path d={`M ${x} 1760 L ${x} 1610 M ${x} 1610 L ${x + (x < 540 ? -20 : 20)} 1540 L ${x + (x < 540 ? -20 : 20)} 1380`} stroke="#22212c" strokeWidth={12} fill="none" />
            <path d={`M ${x + (x < 540 ? -30 : 30)} 1540 L ${x + (x < 540 ? 20 : -20)} 1540`} stroke="#22212c" strokeWidth={14} strokeLinecap="round" />
          </g>
        ))}
        {[0, 1, 2].map((k) => (
          <rect key={k} x={270} y={1390 + k * 46} width={540} height={32} rx={6} fill="#7a5644" stroke={OL} strokeWidth={3} />
        ))}
        <rect x={262} y={1584} width={556} height={30} rx={6} fill="#8d6550" stroke={OL} strokeWidth={3} />
        <rect x={262} y={1610} width={556} height={18} fill="#5a3f33" stroke={OL} strokeWidth={2.5} />
        <path d="M 280 1594 L 800 1594" stroke="#b08a6e" strokeWidth={3} opacity={0.6} />
      </g>
      {/* dew sparkles */}
      {Array.from({length: 24}).map((_, i) => {
        const x = -100 + ((i * 197) % 1300);
        const y = 1800 + ((i * 89) % 300);
        const k = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7);
        return <circle key={i} cx={x} cy={y} r={3 * k} fill="#fff6e0" opacity={0.7 * k} />;
      })}
      <Grass x0={-300} x1={1400} y={2000} h={90} seed={6} t={t} color="#2f4a44" color2="#3d5a52" n={80} />
    </g>
  );
};

export const rainLayers = (t: number) => (
  <g>
    <Rain t={t} x={-800} y={-600} w={2700} h={2900} n={160} seed={21} len={46} speed={1.2} width={1.4} opacity={0.28} />
    <Rain t={t} x={-800} y={-600} w={2700} h={2900} n={70} seed={22} len={80} speed={1.8} width={2.4} opacity={0.3} />
  </g>
);
