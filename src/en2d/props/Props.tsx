import React from 'react';
import {INK, clamp, mix, range, rnd, wob} from '../lib/m';
export const S = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
type XY = {x: number; y: number; s?: number};
export const G: React.FC<XY & {r?: number; o?: number; sx?: number; children: React.ReactNode}> = ({x, y, s = 1, r = 0, o, sx = 1, children}) => <g opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${s * sx} ${s})`}>{children}</g>;

/** Global gradients and money patterns; mounted once per frame. */
export const Defs: React.FC = () => (
  <defs>
    <pattern id="mf" width="66" height="26" patternUnits="userSpaceOnUse">
      <rect width="66" height="26" fill="#3E8F62" />
      <rect x="1.5" y="1.5" width="63" height="23" rx="2" fill="#7CC592" stroke="#1d3a33" strokeWidth="2.4" />
      <path d="M3 8h60M3 13h60M3 18h60" stroke="#4d9f70" strokeWidth="1.6" />
      <rect x="25" y="1.5" width="16" height="23" fill="#FFF3D6" stroke="#1d3a33" strokeWidth="1.8" />
    </pattern>
    <pattern id="mt" width="66" height="34" patternUnits="userSpaceOnUse">
      <rect width="66" height="34" fill="#A6DDB0" stroke="#1d3a33" strokeWidth="2.4" />
      <circle cx="16" cy="17" r="7" fill="#7CC592" /><rect x="27" width="13" height="34" fill="#FFF3D6" />
    </pattern>
    <pattern id="ms" width="22" height="11" patternUnits="userSpaceOnUse">
      <rect width="22" height="11" fill="#2f7a58" /><rect x=".8" y=".8" width="20.4" height="9.4" fill="#74BE8B" /><rect x="8.5" y=".8" width="5" height="9.4" fill="#FFF3D6" />
    </pattern>
    <pattern id="grass" width="16" height="14" patternUnits="userSpaceOnUse"><rect width="16" height="14" fill="#3FAE64" /><path d="M3 12l2-8 2 8M10 13l2-9 2 9" stroke="#2B8A4B" strokeWidth="2" fill="none" /></pattern>
    <pattern id="brick" width="60" height="32" patternUnits="userSpaceOnUse"><path d="M0 16h60M0 32h60M30 0v16M0 16v16" stroke="#000" strokeOpacity=".12" strokeWidth="3" /></pattern>
    <radialGradient id="glow"><stop offset="0" stopColor="#FFE9A8" stopOpacity=".95" /><stop offset=".35" stopColor="#FFCB5C" stopOpacity=".45" /><stop offset="1" stopColor="#FFB43C" stopOpacity="0" /></radialGradient>
    <radialGradient id="glowC"><stop offset="0" stopColor="#CFF3FF" stopOpacity=".8" /><stop offset=".4" stopColor="#5CC9F5" stopOpacity=".3" /><stop offset="1" stopColor="#3aa0e8" stopOpacity="0" /></radialGradient>
    <radialGradient id="glowV"><stop offset="0" stopColor="#B79BFF" stopOpacity=".8" /><stop offset="1" stopColor="#6846E8" stopOpacity="0" /></radialGradient>
    <radialGradient id="dark"><stop offset="0" stopColor="#070512" stopOpacity="0" /><stop offset=".72" stopColor="#070512" stopOpacity="0" /><stop offset="1" stopColor="#070512" stopOpacity=".62" /></radialGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE9B0" stopOpacity=".55" /><stop offset="1" stopColor="#FFE9B0" stopOpacity="0" /></linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF0AE" /><stop offset=".5" stopColor="#FFD34E" /><stop offset="1" stopColor="#F09A2E" /></linearGradient>
    <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#AFC0CF" /><stop offset=".45" stopColor="#6C8399" /><stop offset=".6" stopColor="#8FA5B8" /><stop offset="1" stopColor="#3A506A" /></linearGradient>
    <linearGradient id="fadeDn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".5" /></linearGradient>
  </defs>
);
export const Glow: React.FC<{x: number; y: number; r: number; o?: number; c?: 'glow' | 'glowC' | 'glowV'}> = ({x, y, r, o = 1, c = 'glow'}) => <circle cx={x} cy={y} r={r} fill={`url(#${c})`} opacity={o} />;
export const Dust: React.FC<{t: number; n?: number; c?: string; x0?: number; w?: number; y0?: number; h?: number; o?: number}> = ({t, n = 26, c = '#FFE9B0', x0 = 0, w = 1920, y0 = 0, h = 1080, o = 0.6}) => (
  <g fill={c}>{range(n).map((i) => {
    const x = x0 + ((rnd(i) * w + t * (8 + rnd(i + 9) * 16)) % w);
    const y = y0 + ((rnd(i + 50) * h - t * (6 + rnd(i + 5) * 14) + h * 9) % h);
    return <circle key={i} cx={x} cy={y + wob(t, i) * 8} r={1.6 + rnd(i + 3) * 3.4} opacity={o * (0.4 + 0.6 * Math.abs(Math.sin(t * 0.9 + i)))} />;
  })}</g>
);

/* ------------------------------ dinero (billete ficticio) */
export const Bill: React.FC<XY & {r?: number; flip?: number; c?: string; v?: string}> = ({x, y, s = 1, r = 0, flip = 1, c = '#8FD3A0', v = '100'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} ${s * flip})`}>
    <rect x={-60} y={-27} width={120} height={54} rx={5} fill={c} {...S} strokeWidth={4.5} />
    <rect x={-51} y={-19} width={102} height={38} rx={3} fill="none" stroke={mix(c, '#0d3b2c', 0.5)} strokeWidth={2.5} />
    <circle r={14} fill={mix(c, '#ffffff', 0.45)} stroke={mix(c, '#0d3b2c', 0.6)} strokeWidth={3} />
    <path d="M-5 5V-3l5-4 5 4v8Z" fill={mix(c, '#0d3b2c', 0.5)} />
    <text x={-36} y={6} fontSize={15} textAnchor="middle" fontWeight={900} fill={mix(c, '#0d3b2c', 0.75)}>{v}</text>
    <text x={36} y={6} fontSize={15} textAnchor="middle" fontWeight={900} fill={mix(c, '#0d3b2c', 0.75)}>{v}</text>
  </g>
);
export const Bundle: React.FC<XY & {r?: number; n?: number; c?: string}> = ({x, y, s = 1, r = 0, n = 1, c = '#8FD3A0'}) => (
  <G x={x} y={y} s={s} r={r}>
    {range(n).map((i) => (
      <g key={i} transform={`translate(${(rnd(i + n) - 0.5) * 7} ${-i * 25})`}>
        <path d="M-62 -26L-46 -42L62 -42L62 -18L46 0L-62 0Z" fill={mix(c, '#0d3b2c', 0.28)} {...S} strokeWidth={4.5} />
        <path d="M-62 -26L-46 -42L62 -42L46 -26Z" fill={mix(c, '#ffffff', 0.35)} {...S} strokeWidth={4} />
        <path d="M-60 -19H46M-60 -12H46M-60 -6H46" stroke={mix(c, '#0d3b2c', 0.55)} strokeWidth={2} />
        <path d="M-19 -26L-4 -42L18 -42L4 -26L4 0L-19 0Z" fill="#FFF3D6" {...S} strokeWidth={3.5} />
      </g>
    ))}
  </G>
);
/** Isometric-ish pallet of cash: w×h front face plus top. Scales to any amount without objects. */
export const Block: React.FC<{x: number; y: number; w: number; h: number; dz?: number; fine?: boolean; lit?: number}> = ({x, y, w, h, dz = 26, fine, lit = 0}) => (
  <g>
    <g transform={`translate(${x} ${y - h})`}>
      <path d={`M0 0L${dz} ${-dz * 0.8}L${w + dz} ${-dz * 0.8}L${w} 0Z`} fill={`url(#${fine ? 'ms' : 'mt'})`} {...S} strokeWidth={fine ? 3 : 4.5} />
      <path d={`M${w} 0L${w + dz} ${-dz * 0.8}L${w + dz} ${h - dz * 0.8}L${w} ${h}Z`} fill="#2A6B50" {...S} strokeWidth={fine ? 3 : 4.5} />
      <rect width={w} height={h} fill={`url(#${fine ? 'ms' : 'mf'})`} {...S} strokeWidth={fine ? 3 : 4.5} />
      <rect width={w} height={h} fill="#FFCF5A" opacity={lit * 0.35} />
      <rect y={h * 0.7} width={w} height={h * 0.3} fill="#0b1c2a" opacity={0.22} />
    </g>
  </g>
);
/** Stepped pile centred at x. */
export const Pile: React.FC<{x: number; y: number; w: number; rows: number; rh?: number; fine?: boolean; lit?: number; grow?: number}> = ({x, y, w, rows, rh = 26, fine, lit, grow = 1}) => (
  <g>{range(rows).map((i) => {
    const ww = w * (1 - (i / rows) * 0.72) * (0.94 + rnd(i * 3 + rows) * 0.1);
    const k = clamp(grow * rows - i);
    if (k <= 0) return null;
    return <Block key={i} x={x - ww / 2 + (rnd(i + rows) - 0.5) * w * 0.05} y={y - i * rh - (1 - k) * 160} w={ww} h={rh} dz={fine ? 12 : 20} fine={fine} lit={lit} />;
  })}</g>
);
export const FlyBills: React.FC<{t: number; n?: number; s?: number; seed?: number; y0?: number}> = ({t, n = 14, s = 0.8, seed = 0, y0 = -100}) => (
  <g>{range(n).map((i) => {
    const q = rnd(i + seed);
    const y = y0 + ((t * (130 + q * 120) + rnd(i * 3 + seed) * 1400) % 1400);
    return <Bill key={i} x={rnd(i * 7 + seed) * 1920 + Math.sin(t * 1.6 + i) * 50} y={y} r={Math.sin(t * 1.8 + i * 2) * 34} flip={Math.cos(t * 3 + i * 1.7)} s={s * (0.7 + q * 0.6)} />;
  })}</g>
);
export const Coin: React.FC<XY & {turn?: number; label?: string}> = ({x, y, s = 1, turn = 0, label = '2D'}) => {
  const c = Math.cos(turn);
  return (
    <G x={x} y={y} s={s}>
      <ellipse cx={Math.sin(turn) * 14} rx={100 * Math.abs(c) + 9} ry={100} fill="#B8741F" {...S} strokeWidth={7} />
      <g transform={`scale(${c || 0.01} 1)`}>
        <circle r={100} fill="url(#gold)" stroke={INK} strokeWidth={6} />
        <circle r={78} fill="none" stroke="#C9822A" strokeWidth={6} />
        <text y={26} textAnchor="middle" fontSize={76} fontFamily="Montserrat" fontWeight={900} fill="#A8641C">{label}</text>
        <path d="M-58 -44Q-34 -72 0 -76" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} />
      </g>
    </G>
  );
};

/* ------------------------------ bóveda */
export const VaultDoor: React.FC<XY & {wheel?: number; open?: number; bolts?: number; lit?: number}> = ({x, y, s = 1, wheel = 0, open = 0, bolts = 1, lit = 0}) => (
  <G x={x} y={y} s={s}>
    <circle r={430} fill="#2A3B52" {...S} strokeWidth={12} />
    <circle r={392} fill="#0E1626" {...S} strokeWidth={8} />
    <circle r={384} fill="url(#gold)" opacity={open > 0 ? 1 : 0} />
    <g transform={`translate(${-open * 392} 0) scale(${1 - open * 0.8} 1)`}>
      {range(12).map((i) => {
        const a = (i / 12) * Math.PI * 2;
        const rr = 352 + bolts * 26;
        return <g key={i} transform={`translate(${Math.cos(a) * rr} ${Math.sin(a) * rr}) rotate(${(a * 180) / Math.PI})`}><rect x={-34} y={-17} width={62} height={34} rx={8} fill="#D5DEE6" {...S} strokeWidth={7} /></g>;
      })}
      <circle r={358} fill="url(#steel)" {...S} strokeWidth={12} />
      <circle r={300} fill="none" stroke="#2A3B52" strokeWidth={10} />
      <circle r={286} fill="#5B7289" {...S} strokeWidth={6} />
      {range(16).map((i) => <circle key={i} cx={Math.cos((i / 16) * 6.283) * 329} cy={Math.sin((i / 16) * 6.283) * 329} r={10} fill="#C5D1DB" {...S} strokeWidth={5} />)}
      <path d="M-230 -120A260 260 0 0 1 -40 -254" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.4} />
      {[0, 1].map((g) => (
        <g key={g} transform={`translate(${g ? 172 : -172} 150) rotate(${wheel * (g ? -2 : 2)})`}>
          {range(8).map((i) => <rect key={i} x={-11} y={-62} width={22} height={24} fill="#EFB54B" {...S} strokeWidth={5} transform={`rotate(${i * 45})`} />)}
          <circle r={46} fill="#EFB54B" {...S} strokeWidth={6} /><circle r={15} fill="#2A3B52" {...S} />
        </g>
      ))}
      <g transform={`rotate(${wheel})`}>
        {range(5).map((i) => (
          <g key={i} transform={`rotate(${i * 72})`}>
            <rect x={-15} y={-196} width={30} height={190} fill="#D5DEE6" {...S} strokeWidth={8} />
            <circle cy={-204} r={30} fill="#FF625F" {...S} strokeWidth={8} /><path d="M-12 -214Q-4 -224 8 -220" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
          </g>
        ))}
        <circle r={136} fill="none" stroke={INK} strokeWidth={36} /><circle r={136} fill="none" stroke="#C5D1DB" strokeWidth={22} />
        <circle r={56} fill="#EFB54B" {...S} strokeWidth={9} /><circle r={24} fill="#B8741F" {...S} />
      </g>
      <circle r={358} fill="#FFCB5C" opacity={lit * 0.25} />
    </g>
  </G>
);
/* ------------------------------ mobiliario */
export const Crate: React.FC<XY & {r?: number; w?: number; h?: number; money?: boolean; c?: string}> = ({x, y, s = 1, r = 0, w = 120, h = 80, money, c = '#C98B52'}) => (
  <G x={x} y={y} s={s} r={r}>
    {money && <g><Bundle x={-w * 0.2} y={-h + 12} s={0.42} /><Bundle x={w * 0.2} y={-h + 10} s={0.42} r={4} /><Bundle x={0} y={-h - 4} s={0.42} r={-3} /></g>}
    <rect x={-w / 2} y={-h} width={w} height={h} rx={5} fill={c} {...S} />
    <path d={`M${-w / 2} ${-h * 0.62}h${w}M${-w / 2} ${-h * 0.3}h${w}`} stroke={mix(c, '#000000', 0.35)} strokeWidth={3.5} />
    <path d={`M${-w / 2 + 12} ${-h}v${h}M${w / 2 - 12} ${-h}v${h}`} stroke={mix(c, '#000000', 0.35)} strokeWidth={5} />
    <path d={`M${-w / 2 + 5} ${-h + 6}h${w - 10}`} stroke="#fff" strokeWidth={3} opacity={0.35} />
  </G>
);
export const Desk: React.FC<XY & {w?: number; c?: string}> = ({x, y, s = 1, w = 360, c = '#A9693F'}) => (
  <G x={x} y={y} s={s}>
    <ellipse cy={4} rx={w * 0.55} ry={14} fill="#000" opacity={0.25} />
    <rect x={-w / 2 + 14} y={-120} width={w - 28} height={120} fill={mix(c, '#1a1030', 0.3)} {...S} />
    <rect x={-w / 2 + 26} y={-106} width={92} height={42} fill={c} {...S} strokeWidth={4} /><rect x={-w / 2 + 26} y={-56} width={92} height={46} fill={c} {...S} strokeWidth={4} />
    <circle cx={-w / 2 + 72} cy={-86} r={5} fill="#EFB54B" {...S} strokeWidth={3} /><circle cx={-w / 2 + 72} cy={-34} r={5} fill="#EFB54B" {...S} strokeWidth={3} />
    <rect x={-w / 2} y={-142} width={w} height={24} rx={5} fill={mix(c, '#ffffff', 0.15)} {...S} /><path d={`M${-w / 2 + 10} -135h${w - 20}`} stroke="#fff" strokeWidth={3} opacity={0.4} />
  </G>
);
export const Crt: React.FC<XY & {on?: number; t?: number; news?: string}> = ({x, y, s = 1, on = 1, t = 0, news}) => (
  <G x={x} y={y} s={s}>
    <path d="M-26 0L26 0L18 -16L-18 -16Z" fill="#b9b3a4" {...S} />
    <rect x={-66} y={-112} width={132} height={98} rx={12} fill="#DCD5C4" {...S} /><rect x={-52} y={-100} width={104} height={72} rx={9} fill={on > 0.3 ? '#1F6E8C' : '#15202e'} {...S} strokeWidth={4} />
    {on > 0.3 && !news && range(4).map((i) => <path key={i} d={`M-40 ${-86 + i * 14}h${30 + 40 * Math.abs(Math.sin(i * 2 + Math.floor(t * 2)))}`} stroke="#9FE8F2" strokeWidth={4} />)}
    {on > 0.3 && news && <g><rect x={-50} y={-98} width={100} height={68} rx={7} fill="#2A4A78" /><circle cx={0} cy={-72} r={13} fill="#F1CBA2" {...S} strokeWidth={3} /><path d="M-22 -40Q0 -66 22 -40Z" fill="#205A70" {...S} strokeWidth={3} /><rect x={-50} y={-46} width={100} height={15} fill="#CE4947" /><text y={-35} fontSize={11} fontWeight={900} textAnchor="middle" fill="#fff">{news}</text></g>}
    <path d="M-44 -92Q-20 -98 0 -96" stroke="#fff" strokeWidth={4} opacity={0.5} fill="none" strokeLinecap="round" />
  </G>
);
export const Chair: React.FC<XY & {r?: number; c?: string}> = ({x, y, s = 1, r = 0, c = '#3C4E78'}) => (
  <G x={x} y={y} s={s}>
    <ellipse cy={4} rx={80} ry={12} fill="#000" opacity={0.28} />
    <path d="M0 -8L-52 0M0 -8L52 0M0 -8L-20 4M0 -8L22 4M0 -8V-70" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <g transform={`scale(${Math.cos(r)} 1)`}><rect x={-56} y={-92} width={112} height={26} rx={12} fill={c} {...S} /><rect x={-50} y={-222} width={100} height={116} rx={20} fill={c} {...S} /><path d="M-32 -204Q-10 -212 14 -210" stroke="#fff" strokeWidth={5} opacity={0.35} fill="none" strokeLinecap="round" /><path d="M-36 -106V-92M36 -106V-92" stroke={INK} strokeWidth={9} /></g>
  </G>
);
export const Clock: React.FC<XY & {h: number; ring?: string}> = ({x, y, s = 1, h, ring = '#415A77'}) => (
  <G x={x} y={y} s={s}>
    <circle r={58} fill={ring} {...S} strokeWidth={6} /><circle r={46} fill="#FFF8ED" {...S} strokeWidth={4} />
    {range(12).map((i) => <path key={i} d="M0 -40V-34" stroke={INK} strokeWidth={4} transform={`rotate(${i * 30})`} />)}
    <path d="M0 4V-22" stroke={INK} strokeWidth={7} strokeLinecap="round" transform={`rotate(${h * 30})`} /><path d="M0 6V-34" stroke="#FF625F" strokeWidth={5} strokeLinecap="round" transform={`rotate(${h * 360})`} /><circle r={5} fill={INK} />
  </G>
);
export const Plant: React.FC<XY & {t?: number; g?: number; pot?: string}> = ({x, y, s = 1, t = 0, g = 1, pot = '#D97854'}) => (
  <G x={x} y={y} s={s}>
    <ellipse cy={3} rx={50} ry={9} fill="#000" opacity={0.25} />
    {[-52, -30, -8, 14, 36, 58].map((a, i) => <path key={i} transform={`translate(0 -52) rotate(${a * (0.5 + g * 0.5) + wob(t, i) * 3}) scale(${g})`} d="M0 0C-24 -40-16 -90 0 -120C16 -90 24 -40 0 0Z" fill={i % 2 ? '#2F9A62' : '#43B982'} {...S} strokeWidth={4} />)}
    <path d="M-36 -56H36L27 0H-27Z" fill={pot} {...S} /><rect x={-41} y={-66} width={82} height={16} rx={4} fill={mix(pot, '#ffffff', 0.2)} {...S} />
  </G>
);
export const Mug: React.FC<XY & {r?: number; t?: number; c?: string}> = ({x, y, s = 1, r = 0, t = 0, c = '#FFF8ED'}) => (
  <G x={x} y={y} s={s} r={r}>
    {range(2).map((i) => {const k = (t * 0.6 + i / 2) % 1; return <path key={i} d={`M${-5 + i * 10} ${-40 - k * 30}q6 -8 0 -15q-6 -8 0 -15`} stroke="#fff" strokeWidth={3.5} fill="none" opacity={0.6 * Math.sin(k * Math.PI)} strokeLinecap="round" />;})}
    <path d="M15 -28Q30 -28 28 -16Q26 -6 13 -8" stroke={INK} strokeWidth={5} fill="none" /><path d="M-17 -36H17L14 0H-14Z" fill={c} {...S} strokeWidth={4.5} /><ellipse cy={-36} rx={17} ry={4.5} fill="#7A4B2E" {...S} strokeWidth={3.5} />
  </G>
);
export const Case: React.FC<XY & {r?: number; c?: string}> = ({x, y, s = 1, r = 0, c = '#7A4B2E'}) => (
  <G x={x} y={y} s={s} r={r}><path d="M-12 4V-6H12V4" fill="none" stroke={INK} strokeWidth={6} /><rect x={-40} y={4} width={80} height={54} rx={7} fill={c} {...S} /><path d="M-40 26H40" stroke={INK} strokeWidth={3.5} /><rect x={-7} y={20} width={14} height={12} fill="#EFB54B" {...S} strokeWidth={3} /></G>
);
export const Doc: React.FC<XY & {r?: number; w?: number; h?: number; title?: string; lines?: number; tag?: string; c?: string}> = ({x, y, s = 1, r = 0, w = 220, h = 290, title, lines = 7, tag, c = '#FFF8ED'}) => (
  <G x={x} y={y} s={s} r={r}>
    <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} fill="#000" opacity={0.22} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill={c} {...S} />
    {title && <text y={-h / 2 + 40} fontSize={20} fontFamily="Montserrat" fontWeight={900} textAnchor="middle" fill={INK}>{title}</text>}
    {range(lines).map((i) => <path key={i} d={`M${-w / 2 + 22} ${-h / 2 + (title ? 66 : 34) + i * 26}h${(w - 44) * (0.6 + rnd(i + w) * 0.4)}`} stroke="#B9AFA0" strokeWidth={6} strokeLinecap="round" />)}
    {tag && <g transform={`translate(${w * 0.12} ${h * 0.34}) rotate(-12)`}><rect x={-88} y={-21} width={176} height={42} rx={6} fill="none" stroke="#CE4947" strokeWidth={5} /><text y={9} fontSize={23} fontFamily="Montserrat" fontWeight={900} textAnchor="middle" fill="#CE4947">{tag}</text></g>}
  </G>
);
export const Folder: React.FC<XY & {r?: number; open?: number; label?: string; c?: string}> = ({x, y, s = 1, r = 0, open = 0, label, c = '#EFB54B'}) => (
  <G x={x} y={y} s={s} r={r}>
    <path d="M-190 -128H-70L-46 -104H190V140H-190Z" fill={mix(c, '#5a3010', 0.25)} {...S} strokeWidth={6} />
    {open > 0.02 && <g transform={`translate(0 ${-open * 70})`}><Doc x={-20} y={14} r={-3} w={300} h={220} lines={6} /></g>}
    <path d={`M-190 ${-90 + open * 100}H190L${190 + open * 30} 140H${-190 - open * 30}Z`} fill={c} {...S} strokeWidth={6} />
    {label && <g><rect x={-130} y={open * 60 - 24} width={260} height={62} rx={5} fill="#FFF8ED" {...S} strokeWidth={4} /><text y={open * 60 + 18} fontSize={label.length > 11 ? 26 : 32} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fill={INK}>{label}</text></g>}
  </G>
);
export const Shelf: React.FC<{x: number; y: number; w?: number; n?: number; full?: number; lit?: number}> = ({x, y, w = 300, n = 4, full = 1, lit = 0.2}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={-n * 130 - 14} width={w} height={n * 130 + 14} fill="#1B2A3E" opacity={0.75} />
    {range(n).map((i) => <g key={i}>
      {full > 0 && <Block x={14} y={-i * 130 - 16} w={(w - 50) * clamp(full * n - i + 0.2, 0, 1)} h={78} dz={16} lit={lit} />}
      <rect x={-6} y={-i * 130 - 16} width={w + 12} height={16} fill="#91A4B5" {...S} /><path d={`M0 ${-i * 130 - 12}h${w}`} stroke="#fff" strokeWidth={3} opacity={0.5} /></g>)}
    <rect x={-8} y={-n * 130 - 20} width={18} height={n * 130 + 24} fill="#6C8399" {...S} /><rect x={w - 10} y={-n * 130 - 20} width={18} height={n * 130 + 24} fill="#6C8399" {...S} />
  </g>
);
export const Lamp: React.FC<{x: number; y: number; len?: number; t?: number; s?: number; on?: number; c?: string}> = ({x, y, len = 120, t = 0, s = 1, on = 1, c = '#D97854'}) => (
  <g transform={`translate(${x} ${y}) rotate(${wob(t, x) * 1.6}) scale(${s})`}>
    <path d={`M0 0V${len}`} stroke={INK} strokeWidth={5} />
    {on > 0 && <path d={`M-46 ${len + 30}L-210 ${len + 480}H210L46 ${len + 30}Z`} fill="url(#beam)" opacity={on * 0.8} />}
    <path d={`M-14 ${len}H14L50 ${len + 34}H-50Z`} fill={c} {...S} /><ellipse cy={len + 36} rx={22} ry={11} fill={on > 0 ? '#FFF3C0' : '#777'} {...S} strokeWidth={4} />
    {on > 0 && <Glow x={0} y={len + 40} r={130} o={on} />}
  </g>
);
/* ------------------------------ vehículos: ruedas ligadas a la distancia */
const Wheel: React.FC<{x: number; y?: number; r: number; a: number}> = ({x, y = 0, r, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}><circle r={r} fill="#23202f" {...S} strokeWidth={r * 0.14} /><circle r={r * 0.56} fill="#C5D1DB" {...S} strokeWidth={r * 0.1} />{range(5).map((i) => <rect key={i} x={-r * 0.06} y={-r * 0.5} width={r * 0.12} height={r * 0.3} fill={INK} transform={`rotate(${i * 72})`} />)}</g>
);
export const Car: React.FC<XY & {d?: number; c?: string; dir?: number; taxi?: boolean; night?: boolean}> = ({x, y, s = 1, d = 0, c = '#FF625F', dir = 1, taxi, night}) => (
  <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    <ellipse cy={2} rx={160} ry={11} fill="#000" opacity={0.3} />
    <g transform={`translate(0 ${Math.sin(d * 0.03) * 1.6})`}>
      <path d="M-150 -30V-62Q-148 -76 -126 -80L-92 -84L-62 -128Q-56 -136 -44 -136H34Q46 -136 54 -128L92 -86L134 -76Q152 -70 152 -54V-30Z" fill={c} {...S} strokeWidth={6} />
      <path d="M-76 -86L-52 -120H-10V-86ZM2 -120H34Q42 -120 48 -114L74 -86H2Z" fill={night ? '#FFE29A' : '#BFEAF5'} {...S} /><path d="M-54 -92L-36 -116M22 -92L38 -112" stroke="#fff" strokeWidth={5} opacity={0.7} />
      <path d="M-148 -52H150M-4 -84V-34" stroke={INK} strokeWidth={3} opacity={0.5} /><rect x={128} y={-68} width={24} height={15} rx={6} fill="#FFF3B0" {...S} strokeWidth={4} /><rect x={-152} y={-66} width={13} height={17} rx={4} fill="#D8343A" {...S} strokeWidth={4} /><path d="M10 -68h20" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      {taxi && <rect x={-28} y={-152} width={48} height={17} rx={4} fill="#FFF8ED" {...S} strokeWidth={4} />}
      <rect x={-158} y={-38} width={318} height={13} rx={6} fill="#5b5870" {...S} strokeWidth={4} />
    </g>
    <Wheel x={-92} y={-26} r={29} a={d / 29 * 57.3} /><Wheel x={94} y={-26} r={29} a={d / 29 * 57.3} />
    {night && <path d="M150 -62L430 -20V10H150Z" fill="url(#beam)" transform="rotate(0)" opacity={0.7} />}
  </g>
);
export const Truck: React.FC<XY & {d?: number; c?: string; dir?: number; t?: number; run?: number; back?: number; night?: boolean; driver?: React.ReactNode}> = ({x, y, s = 1, d = 0, c = '#D29243', dir = 1, t = 0, run = 0, back = 0, night, driver}) => {
  const j = run * Math.sin(t * 31 + x) * 1.2 + Math.sin(d * 0.018) * 3 * (d ? 1 : 0);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
      <ellipse cy={3} rx={400} ry={16} fill="#000" opacity={0.32} />
      <g transform={`translate(0 ${j}) rotate(${Math.sin(d * 0.014) * 0.35})`}>
        <rect x={-390} y={-88} width={720} height={26} fill="#33304a" {...S} strokeWidth={6} />
        <rect x={-390} y={-336} width={490} height={250} rx={6} fill={c} {...S} strokeWidth={7} />
        {range(9).map((i) => <path key={i} d={`M${-340 + i * 48} -326V-96`} stroke={mix(c, '#000000', 0.25)} strokeWidth={6} />)}
        <rect x={-390} y={-336} width={490} height={34} fill="#fff" opacity={0.22} /><rect x={-390} y={-140} width={490} height={54} fill="#1a1030" opacity={0.22} />
        {back > 0 && <g><rect x={-390} y={-320} width={26} height={226} fill="#1b1628" {...S} /><path d={`M-390 -322l${-90 * back} 14v212l${90 * back} -4Z`} fill={mix(c, '#ffffff', 0.15)} {...S} strokeWidth={6} /></g>}
        <path d="M126 -62V-262Q126 -284 148 -284H232Q252 -284 262 -266L296 -184L326 -170Q342 -164 342 -146V-62Z" fill={mix(c, '#192D46', 0.55)} {...S} strokeWidth={7} />
        <path d="M172 -186V-258H230Q238 -258 243 -248L272 -186Z" fill={night ? '#FFDF9A' : '#BFE3EE'} {...S} />{driver && <g clipPath="inset(0)">{driver}</g>}<path d="M186 -196L212 -250" stroke="#fff" strokeWidth={8} opacity={0.6} />
        <path d="M160 -172V-70M272 -172V-140M184 -146h22" stroke={INK} strokeWidth={4.5} /><rect x={286} y={-246} width={14} height={48} rx={5} fill="#23202f" {...S} strokeWidth={4} /><path d="M286 -222H258" stroke={INK} strokeWidth={6} />
        <rect x={318} y={-134} width={28} height={26} rx={7} fill="#FFF3B0" {...S} /><rect x={300} y={-80} width={58} height={24} rx={6} fill="#C5D1DB" {...S} />
      </g>
      {[-310, -226, 10, 232].map((wx) => <Wheel key={wx} x={wx} y={-46} r={48} a={(d / 48) * 57.3} />)}
      {night && <path d="M344 -124L900 -30V24H344Z" fill="url(#beam)" opacity={0.75} />}
    </g>
  );
};
export const Palm: React.FC<XY & {t?: number; h?: number}> = ({x, y, s = 1, t = 0, h = 330}) => (
  <G x={x} y={y} s={s}>
    <path d={`M-14 0Q-34 ${-h * 0.5} 8 ${-h}L24 ${-h}Q-2 ${-h * 0.5} 18 0Z`} fill="#A4713F" {...S} />{range(7).map((i) => <path key={i} d={`M${-16 + i * 1.5} ${-30 - i * (h / 8)}q14 9 28 0`} stroke="#6b4524" strokeWidth={4} fill="none" />)}
    {[-168, -140, -100, -64, -30, -6, 22].map((a, i) => <path key={i} transform={`translate(16 ${-h}) rotate(${a + wob(t, i + x, 0.8) * 3.5})`} d="M0 0Q70 -44 156 6Q132 2 122 14Q106 0 94 14Q78 -2 66 12Q44 -4 0 0Z" fill={i % 2 ? '#2F9A62' : '#3DB574'} {...S} strokeWidth={4.5} />)}
    {[0, 1, 2].map((i) => <circle key={i} cx={6 + i * 13} cy={-h + 14} r={11} fill="#8A5A30" {...S} strokeWidth={4} />)}
  </G>
);
export const Calendar: React.FC<XY & {top: string; big: string; k?: number; c?: string}> = ({x, y, s = 1, top, big, k = 0, c = '#FF625F'}) => (
  <G x={x} y={y} s={s}>
    <rect x={-122} y={-132} width={260} height={290} rx={14} fill="#000" opacity={0.25} /><rect x={-130} y={-140} width={260} height={290} rx={14} fill="#FFF8ED" {...S} strokeWidth={7} />
    <path d="M-130 -70V-126Q-130 -140 -116 -140H116Q130 -140 130 -126V-70Z" fill={c} {...S} strokeWidth={7} /><text y={-88} fontSize={36} fontFamily="Montserrat" fontWeight={900} fill="#fff" textAnchor="middle">{top}</text>
    <text y={74} fontSize={big.length > 3 ? 88 : 140} fontFamily="Anton" fill={INK} textAnchor="middle">{big}</text>
    {[-70, 70].map((q) => <rect key={q} x={q - 8} y={-162} width={16} height={42} rx={8} fill="#C5D1DB" {...S} />)}
    {k > 0 && k < 1 && <path d={`M-126 -66H126L${126 - k * 60} ${146 - k * 260}Q0 ${190 - k * 330} ${-126 + k * 40} ${146 - k * 240}Z`} fill="#EDE2CF" {...S} opacity={1 - k * 0.5} />}
  </G>
);
export const Flag: React.FC<XY & {kind: 'br' | 'iq' | 'q'; t?: number}> = ({x, y, s = 1, kind, t = 0}) => {
  const w = Math.sin(t * 4) * 6;
  const p = `M0 -150Q34 ${-164 + w} 66 -150T132 -150V-66Q100 ${-52 - w} 66 -66T0 -66Z`;
  return (
    <G x={x} y={y} s={s}><path d="M0 0V-156" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d={p} fill={kind === 'br' ? '#2FA05A' : kind === 'iq' ? '#fff' : '#FFF8ED'} {...S} />
      {kind === 'br' && <g><path d="M66 -142L116 -108L66 -74L16 -108Z" fill="#FFD34E" /><circle cx={66} cy={-108} r={19} fill="#2F4FA8" /></g>}
      {kind === 'iq' && <g><path d={`M2 -149Q34 ${-162 + w} 66 -148T130 -149V-124Q100 ${-112 - w} 66 -124T2 -124Z`} fill="#CE2B37" /><path d={`M2 -94Q34 ${-104 + w} 66 -94T130 -94V-68Q100 ${-55 - w} 66 -69T2 -68Z`} fill="#1b1b22" /><path d="M36 -108h60" stroke="#2E8B4A" strokeWidth={9} strokeDasharray="13 9" /></g>}
      {kind === 'q' && <text x={66} y={-84} fontSize={62} fontWeight={900} fontFamily="Montserrat" textAnchor="middle" fill="#6846E8">?</text>}
    </G>
  );
};
export const Phone: React.FC<XY & {r?: number; bal: string}> = ({x, y, s = 1, r = 0, bal}) => (
  <G x={x} y={y} s={s} r={r}><rect x={-120} y={-215} width={240} height={430} rx={34} fill="#23202f" {...S} strokeWidth={8} /><rect x={-104} y={-190} width={208} height={380} rx={20} fill="#6846E8" /><text y={-110} fontSize={24} fontWeight={700} fontFamily="Montserrat" textAnchor="middle" fill="#fff">TU SALDO</text><text y={-50} fontSize={bal.length > 12 ? 23 : 40} fontWeight={900} fontFamily="Montserrat" textAnchor="middle" fill="#FFD34E">{bal}</text>{range(3).map((i) => <rect key={i} x={-84} y={0 + i * 56} width={168} height={42} rx={12} fill="#fff" opacity={0.2} />)}</G>
);
