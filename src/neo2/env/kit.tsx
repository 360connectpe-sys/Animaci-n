import React from 'react';

/** Organic, deterministic scenery helpers for Neo Roneo V2. */

export const rng = (seed: number) => {
  let s = (seed * 2654435761) >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

/* ---------------- colour ---------------- */
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mixC = (a: string, b: string, k: number) => {
  const A = hex(a);
  const B = hex(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join('');
};

/* ---------------- shapes ---------------- */
/** Smooth closed path through points (Catmull-Rom → cubic Bézier). */
export const smooth = (pts: [number, number][]) => {
  const n = pts.length;
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)} `;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)} `;
  }
  return d + 'Z';
};
/** Irregular organic blob. */
export const blob = (cx: number, cy: number, rx: number, ry: number, seed: number, n = 11, wob = 0.2) => {
  const r = rng(seed);
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 - wob / 2 + r() * wob;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  return smooth(pts);
};

/* ---------------- vegetation ---------------- */
export type TreePal = {dark: string; mid: string; light: string; trunk: string; trunkD: string};

/** Deciduous tree: tapered trunk with branches + clustered leafy canopy (3 tones) that sways. */
export const Tree: React.FC<{x: number; y: number; h: number; seed: number; t: number; pal: TreePal; wind?: number; lit?: number; detail?: boolean}> = ({x, y, h, seed, t, pal, wind = 1, lit = 1, detail = true}) => {
  const r = rng(seed);
  const w = h * 0.07;
  const lean = (r() - 0.5) * h * 0.08;
  const topY = -h * 0.62;
  const sway = Math.sin(t * 0.9 + seed) * 1.6 * wind + Math.sin(t * 2.3 + seed * 2) * 0.5 * wind;
  const cw = h * (0.36 + r() * 0.12);
  const clusters = Array.from({length: detail ? 9 : 5}).map((_, i) => {
    const a = (i / (detail ? 9 : 5)) * Math.PI * 2 + r() * 0.5;
    const rr = 0.45 + r() * 0.5;
    return {cx: lean + Math.cos(a) * cw * 0.55 * rr, cy: topY - h * 0.16 + Math.sin(a) * cw * 0.42 * rr, rx: cw * (0.38 + r() * 0.2), ry: cw * (0.3 + r() * 0.16), s: seed * 31 + i};
  });
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M ${-w} 0 Q ${-w * 0.7} ${-h * 0.3} ${lean - w * 0.35} ${topY} L ${lean + w * 0.35} ${topY} Q ${w * 0.7} ${-h * 0.3} ${w} 0 Q 0 ${w * 0.4} ${-w} 0 Z`} fill={pal.trunk} />
      <path d={`M ${w * 0.2} -4 Q ${w * 0.4} ${-h * 0.3} ${lean + w * 0.25} ${topY}`} stroke={pal.trunkD} strokeWidth={w * 0.5} fill="none" opacity={0.6} />
      <path d={`M ${lean * 0.5} ${-h * 0.4} Q ${lean - cw * 0.3} ${-h * 0.5} ${lean - cw * 0.45} ${topY - h * 0.05} M ${lean * 0.6} ${-h * 0.46} Q ${lean + cw * 0.35} ${-h * 0.52} ${lean + cw * 0.5} ${topY - h * 0.02}`} stroke={pal.trunk} strokeWidth={w * 0.45} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${sway} ${lean} ${topY + h * 0.1})`}>
        {clusters.map((c) => <path key={`d${c.s}`} d={blob(c.cx, c.cy + 10, c.rx, c.ry, c.s, 12, 0.3)} fill={pal.dark} />)}
        {clusters.map((c) => <path key={`m${c.s}`} d={blob(c.cx + lit * c.rx * 0.08, c.cy - c.ry * 0.12, c.rx * 0.82, c.ry * 0.78, c.s + 7, 11, 0.32)} fill={pal.mid} />)}
        {clusters.slice(0, detail ? 6 : 3).map((c) => <path key={`l${c.s}`} d={blob(c.cx + lit * c.rx * 0.28, c.cy - c.ry * 0.32, c.rx * 0.42, c.ry * 0.36, c.s + 13, 9, 0.35)} fill={pal.light} opacity={0.9} />)}
        {detail &&
          clusters.map((c, i) =>
            Array.from({length: 6}).map((_, j) => {
              const rr = rng(c.s * 7 + j);
              const lx = c.cx + (rr() - 0.5) * c.rx * 1.6;
              const ly = c.cy + (rr() - 0.5) * c.ry * 1.4;
              return <ellipse key={`${i}-${j}`} cx={lx} cy={ly} rx={h * 0.012} ry={h * 0.007} transform={`rotate(${rr() * 180} ${lx} ${ly})`} fill={rr() > 0.5 ? pal.light : pal.dark} opacity={0.8} />;
            }),
          )}
      </g>
    </g>
  );
};

export const Bush: React.FC<{x: number; y: number; w: number; h: number; seed: number; t: number; pal: TreePal; lit?: number}> = ({x, y, w, h, seed, t, pal, lit = 1}) => {
  const r = rng(seed);
  const n = 5;
  const sway = Math.sin(t * 1.3 + seed) * 1.2;
  return (
    <g transform={`translate(${x} ${y}) skewX(${sway})`}>
      {Array.from({length: n}).map((_, i) => {
        const cx = (i / (n - 1) - 0.5) * w * 0.8;
        const ry = h * (0.45 + r() * 0.3);
        return <path key={`a${i}`} d={blob(cx, -ry * 0.9, w * 0.26, ry, seed * 13 + i, 10, 0.28)} fill={pal.dark} />;
      })}
      {Array.from({length: n}).map((_, i) => {
        const cx = (i / (n - 1) - 0.5) * w * 0.7 + lit * w * 0.04;
        const ry = h * (0.32 + r() * 0.2);
        return <path key={`b${i}`} d={blob(cx, -ry * 1.15, w * 0.18, ry * 0.8, seed * 17 + i, 9, 0.3)} fill={pal.mid} />;
      })}
      {Array.from({length: 3}).map((_, i) => (
        <path key={`c${i}`} d={blob((i - 1) * w * 0.25 + lit * w * 0.1, -h * 0.95, w * 0.1, h * 0.16, seed * 19 + i, 8, 0.35)} fill={pal.light} opacity={0.85} />
      ))}
    </g>
  );
};

/** Row of grass blades swaying in the wind. */
export const Grass: React.FC<{x0: number; x1: number; y: number; h: number; seed: number; t: number; color: string; color2: string; n?: number; wind?: number}> = ({x0, x1, y, h, seed, t, color, color2, n = 90, wind = 1}) => {
  const r = rng(seed);
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const x = x0 + (x1 - x0) * (i / n) + (r() - 0.5) * 14;
        const hh = h * (0.5 + r() * 0.7);
        const bend = (Math.sin(t * 1.6 + x * 0.02) * 0.5 + 0.6) * hh * 0.25 * wind;
        return <path key={i} d={`M ${x - 3} ${y} Q ${x + bend * 0.4} ${y - hh * 0.6} ${x + bend} ${y - hh} Q ${x + bend * 0.3 + 2} ${y - hh * 0.5} ${x + 3} ${y} Z`} fill={r() > 0.4 ? color : color2} />;
      })}
    </g>
  );
};

/** Leaves drifting with the wind (deterministic). */
export const Leaves: React.FC<{t: number; n: number; x: number; y: number; w: number; h: number; seed: number; colors: string[]; size?: number; speed?: number}> = ({t, n, x, y, w, h, seed, colors, size = 10, speed = 1}) => {
  const r = rng(seed);
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const ph = r();
        const sp = (0.06 + r() * 0.06) * speed;
        const k = (ph + t * sp) % 1;
        const lx = x + ((r() * w + k * w * 0.9) % w) + Math.sin(t * 2 + i) * 26;
        const ly = y + k * h;
        const sz = size * (0.6 + r() * 0.8);
        const rot = t * 120 * (r() - 0.5) + i * 40;
        return (
          <g key={i} transform={`translate(${lx} ${ly}) rotate(${rot}) scale(1 ${0.4 + 0.6 * Math.abs(Math.sin(t * 3 + i))})`} opacity={Math.min(1, Math.sin(k * Math.PI) * 2)}>
            <path d={`M ${-sz} 0 Q 0 ${-sz * 0.7} ${sz} 0 Q 0 ${sz * 0.7} ${-sz} 0 Z`} fill={colors[i % colors.length]} />
          </g>
        );
      })}
    </g>
  );
};

/* ---------------- weather ---------------- */
/** Rain in a layer: slanted streaks falling deterministically. */
export const Rain: React.FC<{t: number; x: number; y: number; w: number; h: number; n: number; seed: number; len: number; speed: number; width: number; color?: string; opacity?: number; slant?: number}> = ({t, x, y, w, h, n, seed, len, speed, width, color = '#c9d6ff', opacity = 0.35, slant = 0.12}) => {
  const r = rng(seed);
  return (
    <g opacity={opacity}>
      {Array.from({length: n}).map((_, i) => {
        const px = r() * w;
        const ph = r();
        const k = (ph + t * speed * (0.85 + r() * 0.3)) % 1;
        const py = k * (h + len) - len;
        return <path key={i} d={`M ${x + px + py * slant} ${y + py} l ${len * slant} ${len}`} stroke={color} strokeWidth={width} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** Ripples/splashes on a wet floor. */
export const Splashes: React.FC<{t: number; x: number; y: number; w: number; h: number; n: number; seed: number; color?: string}> = ({t, x, y, w, h, n, seed, color = '#cfdcff'}) => {
  const r = rng(seed);
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const px = x + r() * w;
        const py = y + r() * h;
        const per = 0.6 + r() * 0.7;
        const k = ((t + r() * per) % per) / per;
        const sc = 0.4 + (py - y) / h;
        return <ellipse key={i} cx={px} cy={py} rx={(4 + k * 22) * sc} ry={(1.5 + k * 6) * sc} fill="none" stroke={color} strokeWidth={1.6} opacity={(1 - k) * 0.5} />;
      })}
    </g>
  );
};

/** Raindrops on glass: static beads + a few running drops leaving trails. */
export const GlassDrops: React.FC<{t: number; x: number; y: number; w: number; h: number; seed: number; n?: number; runners?: number}> = ({t, x, y, w, h, seed, n = 60, runners = 7}) => {
  const r = rng(seed);
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const cx = x + r() * w;
        const cy = y + r() * h;
        const rr = 2 + r() * 5;
        return (
          <g key={i}>
            <ellipse cx={cx} cy={cy} rx={rr} ry={rr * 1.15} fill="#dfe9ff" opacity={0.22} />
            <ellipse cx={cx - rr * 0.3} cy={cy - rr * 0.4} rx={rr * 0.35} ry={rr * 0.3} fill="#fff" opacity={0.6} />
          </g>
        );
      })}
      {Array.from({length: runners}).map((_, i) => {
        const cx = x + r() * w;
        const per = 3 + r() * 4;
        const k = ((t + r() * per) % per) / per;
        const cy = y + k * h;
        const wig = Math.sin(k * 20 + i) * 3;
        return (
          <g key={`r${i}`}>
            <path d={`M ${cx} ${Math.max(y, cy - 140)} Q ${cx + wig} ${cy - 60} ${cx + wig * 0.5} ${cy}`} stroke="#dfe9ff" strokeWidth={2.2} opacity={0.18} fill="none" />
            <ellipse cx={cx + wig * 0.5} cy={cy} rx={5} ry={7} fill="#e6eeff" opacity={0.4} />
            <ellipse cx={cx + wig * 0.5 - 1.5} cy={cy - 2} rx={1.8} ry={2.2} fill="#fff" opacity={0.8} />
          </g>
        );
      })}
    </g>
  );
};

/* ---------------- perspective ---------------- */
/** One-point perspective: world (X, Y) at depth z projects to vp + (X, Y) / z. */
export const proj = (vp: {x: number; y: number}, X: number, Y: number, z: number) => ({x: vp.x + X / z, y: vp.y + Y / z});
export const quad = (pts: {x: number; y: number}[]) => 'M ' + pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L ') + ' Z';

/** Soft background person (no face detail; used out of focus only). */
export const Silhouette: React.FC<{x: number; y: number; s: number; color: string; t: number; seed: number; umbrella?: string; walk?: number}> = ({x, y, s, color, t, seed, umbrella, walk = 1}) => {
  const ph = t * 6 + seed;
  const sw = Math.sin(ph) * 10 * walk;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M -8 -250 L ${-14 + sw} 0 M 8 -250 L ${14 - sw} 0`} stroke={color} strokeWidth={14} strokeLinecap="round" />
      <path d="M -50 -440 Q -56 -460 -30 -466 L 30 -466 Q 56 -460 50 -440 L 46 -240 L -46 -240 Z" fill={color} />
      <ellipse cx={0} cy={-540} rx={62} ry={66} fill={color} />
      {umbrella && (
        <g>
          <path d="M 40 -460 L 40 -700" stroke={color} strokeWidth={6} />
          <path d="M -120 -680 Q 40 -820 200 -680 Q 160 -700 120 -680 Q 80 -700 40 -680 Q 0 -700 -40 -680 Q -80 -700 -120 -680 Z" fill={umbrella} />
        </g>
      )}
    </g>
  );
};
