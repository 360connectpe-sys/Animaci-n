import React from 'react';

/**
 * Continuous face for the classic rig. Every feature is a number, so expressions can be
 * interpolated frame by frame (a smile fades, brows lift, lids drop, a single tear builds up and
 * rolls down) instead of swapping one drawing for another.
 */
export type FaceParams = {
  smile: number; // -1 frown … 0 flat … 1 big smile
  happy: number; // 0..1 eyes squint into happy arcs
  browIn: number; // 0..1 inner brows raised (sadness / longing)
  browUp: number; // 0..1 both brows raised (surprise / hope)
  browKnit: number; // 0..1 brows pulled together (worry / insecurity)
  lid: number; // 0..1 upper lids dropped (tiredness / melancholy)
  wide: number; // 0..1 eyes opened wider, pupils bigger
  wet: number; // 0..1 shiny wet eyes (water line + extra highlights)
  tear: number; // 0 none, 0..0.4 welling, 0.4..1 one tear rolls down the cheek
  tremble: number; // 0..1 trembling lower lip
  blush: number; // 0..1
  bags: number; // 0..1 dark circles under the eyes
  mouthO: number; // 0..1 small "oh" mouth (surprise)
};
const INK = '#0E0E16';
export const FACE: Record<string, FaceParams> = {
  neutral: {smile: 0.05, happy: 0, browIn: 0, browUp: 0, browKnit: 0, lid: 0.05, wide: 0, wet: 0, tear: 0, tremble: 0, blush: 0.2, bags: 0, mouthO: 0},
  happy: {smile: 0.95, happy: 0.9, browIn: 0, browUp: 0.25, browKnit: 0, lid: 0, wide: 0, wet: 0, tear: 0, tremble: 0, blush: 0.7, bags: 0, mouthO: 0},
  smile: {smile: 0.7, happy: 0, browIn: 0, browUp: 0.15, browKnit: 0, lid: 0, wide: 0.1, wet: 0, tear: 0, tremble: 0, blush: 0.45, bags: 0, mouthO: 0},
  hope: {smile: 0.35, happy: 0, browIn: 0.25, browUp: 0.6, browKnit: 0, lid: 0, wide: 0.7, wet: 0.2, tear: 0, tremble: 0, blush: 0.3, bags: 0, mouthO: 0},
  surprise: {smile: 0, happy: 0, browIn: 0, browUp: 1, browKnit: 0, lid: 0, wide: 1, wet: 0.1, tear: 0, tremble: 0, blush: 0.2, bags: 0, mouthO: 0.8},
  wistful: {smile: 0.18, happy: 0, browIn: 0.6, browUp: 0, browKnit: 0.1, lid: 0.3, wide: 0, wet: 0.3, tear: 0, tremble: 0, blush: 0.2, bags: 0, mouthO: 0},
  sad: {smile: -0.55, happy: 0, browIn: 0.9, browUp: 0, browKnit: 0.3, lid: 0.38, wide: 0, wet: 0.5, tear: 0, tremble: 0.1, blush: 0.12, bags: 0, mouthO: 0},
  tired: {smile: -0.2, happy: 0, browIn: 0.35, browUp: 0, browKnit: 0.1, lid: 0.55, wide: 0, wet: 0.1, tear: 0, tremble: 0, blush: 0.05, bags: 0.8, mouthO: 0},
  insecure: {smile: -0.15, happy: 0, browIn: 0.6, browUp: 0.1, browKnit: 0.8, lid: 0.15, wide: 0.1, wet: 0.2, tear: 0, tremble: 0.2, blush: 0.15, bags: 0.3, mouthO: 0},
  confused: {smile: -0.1, happy: 0, browIn: 0.4, browUp: 0.4, browKnit: 0.5, lid: 0, wide: 0.5, wet: 0.2, tear: 0, tremble: 0, blush: 0.15, bags: 0, mouthO: 0.25},
  cry: {smile: -0.75, happy: 0, browIn: 1, browUp: 0, browKnit: 0.5, lid: 0.42, wide: 0, wet: 1, tear: 1, tremble: 0.7, blush: 0.35, bags: 0.3, mouthO: 0},
  tender: {smile: 0.6, happy: 0.75, browIn: 0.15, browUp: 0.1, browKnit: 0, lid: 0, wide: 0, wet: 0.1, tear: 0, tremble: 0, blush: 0.75, bags: 0, mouthO: 0},
};
const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
export const mixFace = (a: FaceParams, b: FaceParams, k: number): FaceParams => {
  const o = {} as FaceParams;
  (Object.keys(a) as (keyof FaceParams)[]).forEach((key) => (o[key] = a[key] + (b[key] - a[key]) * k));
  return o;
};
/** Keyframed face: [[time, preset or params, overrides?], …] with smoothstep easing between keys. */
export const faceAt = (t: number, keys: [number, string | FaceParams, Partial<FaceParams>?][]): FaceParams => {
  const get = (k: [number, string | FaceParams, Partial<FaceParams>?]) => ({...(typeof k[1] === 'string' ? FACE[k[1]] : k[1]), ...(k[2] ?? {})});
  if (t <= keys[0][0]) return get(keys[0]);
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) return mixFace(get(keys[i - 1]), get(keys[i]), ease((t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])));
  }
  return get(keys[keys.length - 1]);
};

export const ParamFace: React.FC<{f: FaceParams; gx: number; gy: number; closed: number; talk: number; t: number}> = ({f, gx, gy, closed, talk, t}) => {
  const ex = 42;
  const ey = -4;
  const lid = Math.min(1, Math.max(closed, f.lid * (1 - f.happy)));
  const rx = 11 + 2 * f.wide;
  const ry = 13 + 3 * f.wide;
  const eyes = [-1, 1].map((s) => {
    const px = s * ex + gx * 9;
    const py = ey + gy * 8;
    const happyArc = f.happy > 0.5 && closed < 0.5;
    if (happyArc) {
      const k = (f.happy - 0.5) * 2;
      return <path key={s} d={`M ${s * ex - 19} ${ey + 6} Q ${s * ex} ${ey - 16 * k} ${s * ex + 19} ${ey + 6}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />;
    }
    if (lid > 0.88) return <path key={s} d={`M ${s * ex - 15} ${ey + 2} Q ${s * ex} ${ey + 9} ${s * ex + 15} ${ey + 2}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
    const h = ry * (1 - lid);
    return (
      <g key={s}>
        <ellipse cx={px} cy={py + ry * lid * 0.5} rx={rx} ry={h} fill={INK} />
        {lid < 0.6 && <circle cx={px + 4} cy={py - 5 + ry * lid * 0.5} r={3.4 + f.wide} fill="#fff" />}
        {f.wet > 0.2 && lid < 0.7 && <circle cx={px - 4} cy={py + 5} r={2 + f.wet * 1.6} fill="#fff" opacity={f.wet} />}
        {/* upper lid line when drooping */}
        {lid > 0.12 && <path d={`M ${px - rx - 3} ${py - ry + 2 * ry * lid} Q ${px} ${py - ry + 2 * ry * lid - 4} ${px + rx + 3} ${py - ry + 2 * ry * lid}`} stroke={INK} strokeWidth={5} strokeLinecap="round" fill="none" />}
        {f.wet > 0.05 && <path d={`M ${px - 13} ${py + ry - 1} Q ${px} ${py + ry + 5} ${px + 13} ${py + ry - 1}`} stroke="#9FD8FF" strokeWidth={3 + f.wet * 2} fill="none" strokeLinecap="round" opacity={0.85 * f.wet} />}
      </g>
    );
  });
  // brows: inner end goes up with browIn, both up with browUp, inward + down with browKnit
  const brows = [-1, 1].map((s) => {
    const ix = s * (22 - 6 * f.browKnit);
    const ox = s * 62;
    const iy = -40 - 14 * f.browIn - 14 * f.browUp + 6 * f.browKnit * (1 - f.browIn);
    const oy = -40 + 9 * f.browIn - 14 * f.browUp - 4 * f.happy;
    const mid = Math.min(iy, oy) - 5 + 3 * f.browIn;
    return <path key={s} d={`M ${ix} ${iy} Q ${(ix + ox) / 2} ${mid} ${ox} ${oy}`} stroke={INK} strokeWidth={6.5} fill="none" strokeLinecap="round" />;
  });
  const bags = f.bags > 0.02 && [-1, 1].map((s) => <path key={`b${s}`} d={`M ${s * ex - 16} ${ey + 20} Q ${s * ex} ${ey + 28} ${s * ex + 16} ${ey + 20}`} stroke="#9A8CB0" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7 * f.bags} />);
  // mouth
  const trem = f.tremble * Math.sin(t * 38) * 1.6;
  let mouth: React.ReactNode;
  if (talk > 0.06) {
    const w = 22 + 8 * Math.max(0, f.smile);
    const h = 6 + 24 * talk;
    const up = 5 * f.smile;
    mouth = (
      <g transform="translate(0 46)">
        <path d={`M ${-w} ${-up * 0.5} Q 0 ${-h * 0.35} ${w} ${-up * 0.5} Q ${w * 0.8} ${h} 0 ${h + 2} Q ${-w * 0.8} ${h} ${-w} ${-up * 0.5} Z`} fill="#3B1A1D" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {h > 16 && <ellipse cx={0} cy={h - 4} rx={w * 0.45} ry={Math.min(7, h * 0.22)} fill="#E46B6B" />}
      </g>
    );
  } else if (f.mouthO > 0.3) {
    mouth = <ellipse cx={0} cy={50} rx={8 + 6 * f.mouthO} ry={9 + 8 * f.mouthO} fill="#3B1A1D" stroke={INK} strokeWidth={6} />;
  } else {
    const w = 18 + 8 * Math.max(0, f.smile);
    const cy = 50 - 4 * f.smile;
    const curve = 14 * f.smile; // control point offset
    mouth = <path d={`M ${-w} ${cy - 2 * f.smile} Q 0 ${cy + curve + trem} ${w} ${cy - 2 * f.smile + trem * 0.5}`} stroke={INK} strokeWidth={6.8} fill="none" strokeLinecap="round" />;
  }
  // single tear: wells up (0..0.4) on the lower lid, then rolls down (0.4..1)
  const tearNode = f.tear > 0.02 && (() => {
    const s = 1;
    const welling = Math.min(1, f.tear / 0.4);
    const roll = Math.max(0, (f.tear - 0.4) / 0.6);
    const x = s * (ex + 10) + roll * 6;
    const y = ey + 18 + roll * 95;
    const r = 3 + 4 * welling;
    return (
      <g>
        {roll > 0 && <path d={`M ${s * (ex + 10)} ${ey + 18} Q ${x - 2} ${(ey + 18 + y) / 2} ${x} ${y}`} stroke="#BFE6FF" strokeWidth={4} fill="none" opacity={0.55} strokeLinecap="round" />}
        <path d={`M ${x} ${y - r * 1.8} Q ${x + r} ${y - r * 0.3} ${x} ${y + r} Q ${x - r} ${y - r * 0.3} ${x} ${y - r * 1.8} Z`} fill="#CDEBFF" stroke={INK} strokeWidth={2} opacity={roll > 0.95 ? 1 - (roll - 0.95) * 20 : 1} />
        <circle cx={x - r * 0.3} cy={y - r * 0.4} r={1.6} fill="#fff" />
      </g>
    );
  })();
  return (
    <g>
      <ellipse cx={-66} cy={26} rx={20} ry={10} fill="#F4A39A" opacity={f.blush} />
      <ellipse cx={66} cy={26} rx={20} ry={10} fill="#F4A39A" opacity={f.blush} />
      {bags}
      {brows}
      {eyes}
      {mouth}
      {tearNode}
    </g>
  );
};
