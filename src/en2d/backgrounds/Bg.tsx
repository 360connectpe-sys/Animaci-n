import React from 'react';
import {L} from '../camera/Cam';
import {INK, mix, range, rnd, wob} from '../lib/m';
import {Car, Chair, Clock, Crt, Desk, Dust, G, Glow, Lamp, Palm, Plant, S, Shelf} from '../props/Props';
const id = (a: string, b: string) => `s${a.slice(1)}${b.slice(1)}`;
export const Sky: React.FC<{a: string; b: string}> = ({a, b}) => (
  <g><defs><linearGradient id={id(a, b)} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset=".8" stopColor={b} /></linearGradient></defs><rect x={-600} y={-700} width={3120} height={2500} fill={`url(#${id(a, b)})`} /></g>
);
export const Cloud: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = '#fff', o = 0.85}) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M-120 20Q-150 -14 -104 -30Q-90 -76 -34 -62Q0 -100 48 -64Q104 -70 112 -26Q150 -12 124 20Z" fill={c} opacity={o} />;
export const Stars: React.FC<{t: number; n?: number}> = ({t, n = 60}) => <g fill="#fff">{range(n).map((i) => <circle key={i} cx={rnd(i) * 2200 - 140} cy={rnd(i + 99) * 640 - 120} r={1.2 + rnd(i + 7) * 2.2} opacity={0.35 + 0.6 * Math.abs(Math.sin(t * (0.5 + rnd(i)) + i))} />)}</g>;
/** Skyline procedural con edificios todos distintos. */
export const City: React.FC<{seed: number; y: number; c: string; n?: number; lit?: string; hmin?: number; hmax?: number; w?: number; style?: 'mod' | 'arab' | 'low'; line?: boolean; x0?: number; dens?: number}> = ({seed, y, c, n = 22, lit, hmin = 120, hmax = 380, w = 130, style = 'mod', line, x0 = -400, dens = 0.45}) => {
  let x = x0;
  return <g>{range(n).map((i) => {
    const ww = w * (0.6 + rnd(seed + i) * 0.7);
    const h = hmin + rnd(seed * 3 + i) * (hmax - hmin);
    const X = x;
    x += ww + rnd(seed + i * 5) * 12;
    const col = mix(c, rnd(i + seed * 9) > 0.5 ? '#ffffff' : '#000000', rnd(seed + i * 11) * 0.12);
    const cols = Math.max(2, Math.floor(ww / 34));
    const rows = Math.floor((h - 30) / 46);
    const top = rnd(seed * 7 + i);
    return <g key={i}>
      <rect x={X} y={y - h} width={ww} height={h + 40} fill={col} stroke={line ? INK : 'none'} strokeWidth={4} />
      {style === 'mod' && top > 0.6 && <path d={`M${X + ww / 2} ${y - h}v-44`} stroke={col} strokeWidth={6} />}{style === 'mod' && top > 0.6 && <circle cx={X + ww / 2} cy={y - h - 46} r={5} fill="#FF625F" />}
      {style === 'arab' && top > 0.82 && <g><rect x={X + ww / 2 - 11} y={y - h - 150} width={22} height={150} fill={col} /><rect x={X + ww / 2 - 17} y={y - h - 112} width={34} height={11} fill={mix(col, '#000000', 0.15)} /><path d={`M${X + ww / 2 - 13} ${y - h - 150}Q${X + ww / 2 - 13} ${y - h - 176} ${X + ww / 2} ${y - h - 194}Q${X + ww / 2 + 13} ${y - h - 176} ${X + ww / 2 + 13} ${y - h - 150}Z`} fill="#4A9DA1" /></g>}
      {style === 'arab' && top < 0.13 && <path d={`M${X + ww * 0.12} ${y - h}Q${X + ww * 0.05} ${y - h - ww * 0.55} ${X + ww / 2} ${y - h - ww * 0.72}Q${X + ww * 0.95} ${y - h - ww * 0.55} ${X + ww * 0.88} ${y - h}Z`} fill="#4A9DA1" />}
      {style !== 'mod' && top > 0.4 && top < 0.7 && <g><rect x={X + ww * 0.55} y={y - h - 28} width={28} height={24} fill={mix(col, '#000000', 0.2)} /><path d={`M${X + 16} ${y - h}v-34m-10 6h20m-16 10h12`} stroke={mix(col, '#000000', 0.35)} strokeWidth={3} /></g>}
      {range(rows).map((r) => range(cols).map((k) => {
        const q = rnd(seed + i * 31 + r * 7 + k * 3);
        const on = lit && q < dens;
        return <rect key={`${r}${k}`} x={X + (ww / cols) * (k + 0.28)} y={y - h + 20 + r * 46} width={(ww / cols) * 0.44} height={style === 'arab' ? 26 : 20} rx={style === 'arab' ? 6 : 1} fill={on ? lit : mix(col, '#0a0a20', 0.25)} />;
      }))}
    </g>;
  })}</g>;
};
/** Terraza nocturna del canal: luna, guirnaldas y suelo reflectante (guía visual IMG_4205). */
export const Terrace: React.FC<{t: number; moon?: boolean}> = ({t, moon = true}) => (
  <g>
    <L d={0.03}><Sky a="#3E2FA6" b="#B25AE8" /><Stars t={t} />
      <Glow x={380} y={560} r={620} c="glowV" o={0.6} /><ellipse cx={300} cy={620} rx={520} ry={300} fill="#FF6FB5" opacity={0.18} />
      {moon && <g><circle cx={1420} cy={250} r={210} fill="#fff" opacity={0.12} /><circle cx={1420} cy={250} r={118} fill="#F3EFFB" /><circle cx={1380} cy={224} r={20} fill="#D9D2EC" /><circle cx={1452} cy={292} r={15} fill="#D9D2EC" /><circle cx={1462} cy={214} r={9} fill="#D9D2EC" /></g>}
      <ellipse cx={(700 + t * 9) % 2200} cy={430} rx={270} ry={34} fill="#C9A6FF" opacity={0.3} /><ellipse cx={(1700 + t * 6) % 2300 - 100} cy={360} rx={200} ry={24} fill="#C9A6FF" opacity={0.28} />
    </L>
    <L d={0.15}><City seed={4} y={820} c="#5A3FA8" lit="#D996E8" hmin={120} hmax={330} w={110} n={26} dens={0.2} /></L>
    <L d={0.32}><City seed={11} y={840} c="#2A2162" lit="#FFD77A" hmin={90} hmax={430} w={140} n={20} dens={0.35} /></L>
    <L d={0.7}>
      <rect x={-500} y={742} width={2900} height={14} fill="#8E6BE0" {...S} />{range(48).map((i) => <rect key={i} x={-480 + i * 60} y={756} width={8} height={90} fill="#3A2B78" />)}<rect x={-500} y={836} width={2900} height={16} fill="#5A3FA8" {...S} />
      <rect x={-600} y={850} width={3200} height={700} fill="#33285F" />
    </L>
    <L d={1}>
      {range(7).map((i) => <path key={i} d={`M-600 ${866 + i * i * 9 + i * 14}H2600`} stroke="#221A47" strokeWidth={4 + i} />)}
      <ellipse cx={1420} cy={960} rx={150} ry={30} fill="#E9DFFF" opacity={0.13} /><ellipse cx={420} cy={1000} rx={340} ry={34} fill="#FF6FB5" opacity={0.1} />
    </L>
    <L d={0.85}>{[[-200, 120, 760, 60], [760, 60, 1500, 70], [1500, 70, 2300, 130], [-200, 240, 960, 190], [960, 190, 2300, 250]].map(([x1, y1, x2, y2], j) => {
      const sg = 74 + wob(t, j) * 5;
      return <g key={j}><path d={`M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sg * 2} ${x2} ${y2}`} stroke={INK} strokeWidth={5} fill="none" />{range(11).map((i) => {
        const k = (i + 0.5) / 11;
        const X = (1 - k) * (1 - k) * x1 + 2 * k * (1 - k) * ((x1 + x2) / 2) + k * k * x2;
        const Y = (1 - k) * (1 - k) * y1 + 2 * k * (1 - k) * ((y1 + y2) / 2 + sg * 2) + k * k * y2;
        const c = ['#FF6FA8', '#FFD34E', '#21C7EF', '#FF9B48'][(i + j) % 4];
        return <g key={i}><circle cx={X} cy={Y + 17} r={34} fill={c} opacity={0.16 + 0.07 * Math.sin(t * 2 + i)} /><ellipse cx={X} cy={Y + 17} rx={9.5} ry={13} fill={c} {...S} strokeWidth={4} /></g>;
      })}</g>;
    })}</L>
  </g>
);
/** Casa de Fortaleza; variaciones por semilla. */
export const House: React.FC<{x: number; y: number; w?: number; h?: number; c: string; seed: number; shop?: boolean; door?: number; night?: boolean; sign?: boolean}> = ({x, y, w = 420, h = 330, c, seed, shop, door = 0, night, sign}) => {
  const d = mix(c, '#3a1a20', 0.35);
  const win = night ? '#FFD77A' : '#8FD8EE';
  return <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={-h} width={w} height={h} fill={c} {...S} strokeWidth={6} /><rect x={0} y={-h} width={w} height={h} fill="url(#brick)" /><rect x={0} y={-50} width={w} height={50} fill={d} opacity={0.5} />
    {seed % 2 ? <path d={`M-26 ${-h}L26 ${-h - 74}H${w - 26}L${w + 26} ${-h}Z`} fill="#D9653F" {...S} strokeWidth={6} /> : <g><rect x={-10} y={-h - 40} width={w + 20} height={44} fill={mix(c, '#ffffff', 0.3)} {...S} strokeWidth={6} /><path d={`M20 ${-h - 18}H${w - 20}`} stroke={d} strokeWidth={6} strokeDasharray="22 16" /></g>}
    {seed % 2 ? range(9).map((i) => <path key={i} d={`M${20 + (i * (w - 30)) / 9} ${-h - 4}l10 -64`} stroke="#A94427" strokeWidth={5} />) : null}
    {shop ? <g>
      <rect x={34} y={-216} width={w * 0.5} height={170} fill={night ? '#6a4a3a' : '#DDF3E4'} {...S} strokeWidth={6} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${74 + i * 58} -50)`}><rect x={-24} y={-96} width={48} height={96} rx={8} fill="url(#grass)" {...S} /><ellipse cy={-96} rx={24} ry={11} fill="#2B8A4B" {...S} /><ellipse cy={-96} rx={10} ry={5} fill="#164d2b" /></g>)}
      <path d={`M42 -208L96 -54M70 -208L124 -54`} stroke="#fff" strokeWidth={9} opacity={0.35} />
      <path d={`M22 -226H${34 + w * 0.5 + 12}l18 48H4Z`} fill="#43B982" {...S} strokeWidth={6} />{range(5).map((i) => <path key={i} d={`M${40 + i * (w * 0.1)} -224l-6 44h24l2 -44Z`} fill="#FFF8ED" />)}
      <g transform={`translate(${w - 136} 0)`}><rect x={0} y={-222} width={102} height={222} fill="#1c2a2a" {...S} strokeWidth={6} /><g transform={`scale(${1 - door * 0.75} 1)`}><rect x={0} y={-222} width={102} height={222} fill="#3E7D5C" {...S} strokeWidth={6} /><rect x={18} y={-200} width={66} height={86} fill="#CFF0DC" {...S} strokeWidth={4} /><circle cx={84} cy={-96} r={7} fill="#FFD34E" {...S} strokeWidth={4} /></g></g>
    </g> : <g>
      {range(Math.floor(w / 190)).map((i) => <g key={i} transform={`translate(${50 + i * 170} ${-h + 74})`}><rect width={92} height={104} fill={win} {...S} strokeWidth={6} /><path d="M46 0V104M0 52H92" {...S} /><path d="M12 40L34 12" stroke="#fff" strokeWidth={6} opacity={0.7} /><rect x={-10} y={104} width={112} height={14} fill={d} {...S} />{seed % 3 === 0 && <path d="M-26 0H0V104H-26ZM92 0H118V104H92Z" fill="#2F8F83" {...S} />}</g>)}
      <rect x={w - 116} y={-178} width={84} height={178} fill={d} {...S} strokeWidth={6} /><circle cx={w - 48} cy={-84} r={6} fill="#FFD34E" />
    </g>}
    {sign && <g transform={`translate(${w / 2} ${-h - 34})`}><rect x={-190} y={-44} width={380} height={82} rx={10} fill="#2B8A4B" {...S} strokeWidth={7} /><text y={-6} textAnchor="middle" fontSize={34} fontFamily="Montserrat" fontWeight={900} fill="#FFF8ED">GRAMA SINTÉTICA</text><text y={24} textAnchor="middle" fontSize={20} fontFamily="Montserrat" fontWeight={700} fill="#CFF7B8">paisagismo e jardins</text></g>}
  </g>;
};
export const Street: React.FC<{t: number; night?: boolean; door?: number; carX?: number; sign?: boolean; children?: React.ReactNode; fg?: React.ReactNode}> = ({t, night, door, carX, sign = true, children, fg}) => (
  <g>
    <L d={0.03}><Sky a={night ? '#152342' : '#55BAEB'} b={night ? '#7A4B9E' : '#FFE7BE'} />{night ? <g><Stars t={t} /><circle cx={1500} cy={210} r={64} fill="#FFF3D0" /></g> : <g><Glow x={1560} y={190} r={420} /><circle cx={1560} cy={190} r={74} fill="#FFF3C0" /></g>}
      {[[200, 210, 1.2], [860, 150, 0.9], [1300, 330, 1.1], [1900, 260, 1]].map(([x, y, s], i) => <Cloud key={i} x={((x + t * 11 + 300) % 2500) - 300} y={y} s={s} c={night ? '#5E4A94' : '#fff'} o={night ? 0.5 : 0.9} />)}
      {!night && range(4).map((i) => {const x = ((t * 70 + i * 60) % 2400) - 200; const f = Math.sin(t * 9 + i) * 12; return <path key={i} d={`M${x - 20} ${250 + i * 22 - f}Q${x - 8} ${240 + i * 22} ${x} ${254 + i * 22}Q${x + 8} ${240 + i * 22} ${x + 20} ${250 + i * 22 - f}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />;})}
    </L>
    <L d={0.2}><City seed={21} y={780} c={night ? '#33366E' : '#A9D3DD'} lit={night ? '#FFD77A' : undefined} hmin={110} hmax={340} /></L>
    <L d={0.45}>{range(5).map((i) => <Palm key={i} x={-100 + i * 520} y={820} s={0.8} t={t + i} h={360} />)}<City seed={33} y={800} c={night ? '#4B3A78' : '#F2C79A'} lit={night ? '#FF9B48' : undefined} hmin={90} hmax={190} style="low" n={18} w={190} /></L>
    <L d={0.8}>
      <House x={-560} y={850} c={night ? '#5E4A8E' : '#FFB26B'} seed={3} w={460} night={night} /><House x={-60} y={850} c={night ? '#4B5A96' : '#FF8F7A'} seed={2} w={440} h={400} night={night} />
      <House x={420} y={850} c={night ? '#4A7A74' : '#A7DDB0'} seed={4} w={620} h={340} shop sign={sign} door={door} night={night} />
      <House x={1080} y={850} c={night ? '#8A5A6E' : '#FFD98A'} seed={5} w={430} h={300} night={night} /><House x={1550} y={850} c={night ? '#54639E' : '#7CC8E8'} seed={6} w={470} h={380} night={night} /><House x={2060} y={850} c={night ? '#6A4A80' : '#FFB26B'} seed={9} w={430} night={night} />
      <path d="M-600 300Q200 372 1040 292T2500 310M-600 326Q200 402 1040 312T2500 334" stroke={INK} strokeWidth={4} fill="none" /><rect x={1034} y={272} width={20} height={588} fill="#8A6A52" {...S} /><rect x={994} y={288} width={100} height={14} fill="#8A6A52" {...S} />
    </L>
    <L d={1}>
      <rect x={-900} y={846} width={3800} height={74} fill={night ? '#5B4E80' : '#E9D3B0'} {...S} />{range(30).map((i) => <path key={i} d={`M${-880 + i * 124} 850l-26 66`} stroke={night ? '#483c69' : '#CDB08A'} strokeWidth={4} />)}
      <rect x={-900} y={916} width={3800} height={20} fill={night ? '#3f355f' : '#B99B78'} {...S} /><rect x={-900} y={934} width={3800} height={600} fill={night ? '#2C2A50' : '#6E7590'} />{range(18).map((i) => <rect key={i} x={-880 + i * 210} y={1010} width={110} height={13} rx={4} fill="#FFF3D6" opacity={0.75} />)}
      {children}
      {carX !== undefined && <Car x={carX} y={1002} s={1.05} d={carX} c="#E8574F" night={night} />}
    </L>
    <L d={1.5}>{fg}</L>
  </g>
);
/** Banco: vestíbulo parametrizable (Brasil 2005 / Bagdad). */
export const Bank: React.FC<{t: number; dark?: number; hour?: number; pal?: 'br' | 'iq' | 'cb'; guard?: boolean; children?: React.ReactNode; crt?: number; win?: string; fg?: boolean; clean?: boolean}> = ({t, dark = 0, hour = 10, pal = 'br', guard, children, crt = 1, win, fg = true, clean}) => {
  const P = {br: ['#DDE6EA', '#B9C9D3', '#415A77', '#429B70', '#CFE4EE'], iq: ['#EBD5AC', '#D8B683', '#205A70', '#4A9DA1', '#FBE6B6'], cb: ['#DCC391', '#B9975E', '#63775F', '#CE4947', '#F7DDA0']}[pal];
  return <g>
    <L d={0.35}><rect x={-700} y={-400} width={3400} height={1400} fill={P[0]} />
      {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${-60 + i * 560} 0)`}>{pal === 'br' ? <rect x={0} y={150} width={300} height={430} fill={win ?? '#9BD8EE'} {...S} strokeWidth={8} /> : <path d="M0 580V270Q0 150 150 120Q300 150 300 270V580Z" fill={win ?? P[4]} {...S} strokeWidth={8} />}<path d="M150 130V580M0 360H300" {...S} strokeWidth={7} /><path d="M30 330L110 200M190 540L270 410" stroke="#fff" strokeWidth={16} opacity={0.45} strokeLinecap="round" /></g>)}
      <rect x={-700} y={-60} width={3400} height={90} fill={P[2]} {...S} strokeWidth={7} />{pal !== 'br' && range(26).map((i) => <path key={i} d={`M${-680 + i * 130} 26l42 -76l42 76Z`} fill={i % 2 ? P[3] : '#EFB54B'} {...S} strokeWidth={4} />)}
    </L>
    <L d={0.6}>{[330, 890, 1450, 2010, -230].map((x) => <g key={x}><rect x={x} y={20} width={84} height={820} fill={P[1]} {...S} strokeWidth={7} /><rect x={x + 8} y={30} width={18} height={800} fill="#fff" opacity={0.35} /><rect x={x - 18} y={20} width={120} height={38} fill={P[2]} {...S} strokeWidth={6} /></g>)}
      <Clock x={650} y={230} s={1.15} h={hour} ring={P[2]} />
      <g><rect x={1040} y={500} width={380} height={330} fill={mix(P[2], '#ffffff', 0.12)} {...S} strokeWidth={7} /><rect x={1062} y={530} width={160} height={180} fill="#D8EEF2" {...S} /><rect x={1240} y={530} width={160} height={180} fill="#D8EEF2" {...S} /><rect x={1024} y={704} width={412} height={26} fill="#C98B52" {...S} /></g>
    </L>
    <L d={0.85}><rect x={-700} y={820} width={3400} height={900} fill={mix(P[1], '#5a4a4a', 0.25)} />{range(9).map((i) => <path key={i} d={`M${960 + (i - 4) * 220} 820L${960 + (i - 4) * 520} 1500`} stroke="#fff" strokeWidth={4} opacity={0.22} />)}<path d="M-700 822H2700" {...S} strokeWidth={7} /><path d="M-700 900H2700M-700 1010H2700" stroke="#fff" strokeWidth={4} opacity={0.18} />
      {!clean && <g><Desk x={330} y={900} w={400} c={pal === 'br' ? '#7E9BB0' : '#A9693F'} /><Crt x={270} y={758} t={t} on={crt} /><Plant x={1720} y={890} s={1.3} t={t} pot={P[3]} /></g>}
      {guard && <Chair x={1520} y={900} s={1.1} />}
    </L>
    <L d={1}>{children}</L>
    {fg && <L d={1.45}><rect x={-330} y={-200} width={190} height={1700} fill={mix(P[2], '#0a0a20', 0.55)} {...S} strokeWidth={8} /><Plant x={1900} y={1190} s={2.2} t={t + 2} pot="#33304a" /></L>}
    {dark > 0 && <rect x={-200} y={-200} width={2400} height={1500} fill="#0a1030" opacity={dark} />}
  </g>;
};
export const Vault: React.FC<{t: number; full?: number; lit?: number; children?: React.ReactNode; beams?: number}> = ({t, full = 1, lit = 0.25, children, beams = 1}) => (
  <g>
    <L d={0.4}><rect x={-700} y={-500} width={3400} height={1500} fill="#22344D" />{range(14).map((i) => range(6).map((j) => <g key={`${i}${j}`}><rect x={-640 + i * 236} y={-190 + j * 172} width={228} height={164} fill={mix('#33496A', '#22344D', j / 6)} stroke="#17243a" strokeWidth={5} />{[[14, 14], [214, 14], [14, 150], [214, 150]].map(([a, b], q) => <circle key={q} cx={-640 + i * 236 + a} cy={-190 + j * 172 + b} r={5} fill="#7C93AA" />)}</g>))}</L>
    <L d={0.75}>{[-420, -70, 280, 1330, 1680, 2030].map((x, i) => <Shelf key={x} x={x} y={860} w={310} n={5} full={full} lit={lit} />)}</L>
    <L d={0.9}><rect x={-700} y={850} width={3400} height={900} fill="#1C2B42" /><path d="M-700 852H2700" {...S} strokeWidth={7} />{range(9).map((i) => <path key={i} d={`M${960 + (i - 4) * 220} 852L${960 + (i - 4) * 540} 1500`} stroke="#4b6484" strokeWidth={4} opacity={0.6} />)}</L>
    {beams > 0 && <L d={0.8}>{[360, 960, 1560].map((x, i) => <path key={x} d={`M${x - 60} -200H${x + 60}L${x + 330} 1000H${x - 330}Z`} fill="url(#beam)" opacity={beams * (0.5 + 0.06 * wob(t, i))} />)}</L>}
    <L d={1}>{children}</L><Dust t={t} n={24} />
  </g>
);
/** Recreación conceptual bajo tierra: sin planos ni ruta. */
export const Under: React.FC<{t: number; children?: React.ReactNode; lamps?: number; fan?: boolean}> = ({t, children, lamps = 1, fan}) => (
  <g>
    <L d={0.9}><rect x={-900} y={-500} width={3900} height={2200} fill="#5A3A33" />
      {range(60).map((i) => <ellipse key={i} cx={-800 + rnd(i) * 3600} cy={rnd(i + 80) < 0.5 ? 40 + rnd(i + 40) * 200 : 930 + rnd(i + 40) * 180} rx={14 + rnd(i + 3) * 34} ry={9 + rnd(i + 5) * 17} fill={mix('#7A5140', '#3d2628', rnd(i + 8))} {...S} strokeWidth={3} />)}
      <path d="M-900 330Q300 280 960 320T2900 310V880Q1700 900 960 876T-900 890Z" fill="#2E1E2C" {...S} strokeWidth={9} />
      <path d="M-900 350Q300 300 960 340T2900 330V420Q1600 400 960 420T-900 420Z" fill="#432B33" />
    </L>
    <L d={1}>{range(9).map((i) => <g key={i}><rect x={-700 + i * 420} y={322} width={32} height={560} fill="#A4713F" {...S} strokeWidth={6} /><rect x={-790 + i * 420} y={312} width={420} height={28} fill="#B9824C" {...S} strokeWidth={6} /></g>)}
      <path d={`M-900 400Q-490 440 -70 400T770 400T1610 400T2450 400`} stroke={INK} strokeWidth={5} fill="none" />
      {range(8).map((i) => <g key={i} opacity={i / 8 < lamps ? 1 : 0.25}><circle cx={-490 + i * 420} cy={432} r={15} fill={i / 8 < lamps ? '#FFF0B0' : '#665'} {...S} strokeWidth={4} />{i / 8 < lamps && <Glow x={-490 + i * 420} y={440} r={300 + 10 * wob(t, i, 2)} o={0.75} />}</g>)}
      {fan && [230, 1070].map((x) => <g key={x} transform={`translate(${x} 480)`}><circle r={62} fill="#23202f" {...S} strokeWidth={7} /><g transform={`rotate(${t * 620})`}>{range(4).map((i) => <path key={i} d="M0 0Q30 -20 14 -50Q-14 -50 0 0Z" fill="#91A4B5" {...S} strokeWidth={3} transform={`rotate(${i * 90})`} />)}</g><circle r={10} fill="#EFB54B" {...S} strokeWidth={4} /></g>)}
      <path d="M-900 884Q300 868 960 878T2900 880" stroke="#7A5140" strokeWidth={14} fill="none" />
      {children}</L>
    <Dust t={t} n={36} c="#FFC46B" />
  </g>
);
/** Panorámica del Tigris. */
export const River: React.FC<{t: number; dawn?: boolean; children?: React.ReactNode; fg?: React.ReactNode}> = ({t, dawn, children, fg}) => {
  const A = dawn ? ['#3B3560', '#F0A257', '#B87B5A', '#8A5A50', '#54506E'] : ['#69B9C9', '#FBE3AE', '#D9B27C', '#C08A5C', '#4A9DA1'];
  return <g>
    <L d={0.03}><Sky a={A[0]} b={A[1]} /><Glow x={1250} y={dawn ? 560 : 240} r={dawn ? 620 : 430} /><circle cx={1250} cy={dawn ? 560 : 240} r={80} fill={dawn ? '#FFD98A' : '#FFF6D4'} />{[0, 1, 2].map((i) => <Cloud key={i} x={((i * 760 + t * 8) % 2500) - 200} y={170 + i * 70} s={1} c={dawn ? '#D87E6A' : '#FFF3DA'} o={0.55} />)}</L>
    <L d={0.13}><City seed={51} y={660} c={mix(A[2], A[1], 0.45)} style="arab" hmin={60} hmax={190} n={28} w={110} lit={dawn ? '#FFD77A' : undefined} dens={0.2} /></L>
    <L d={0.25}><City seed={57} y={690} c={A[2]} style="arab" hmin={70} hmax={230} n={24} w={130} lit={dawn ? '#FFD77A' : undefined} dens={0.3} />{range(9).map((i) => <Palm key={i} x={-300 + i * 290} y={694} s={0.42} t={t + i} />)}</L>
    <L d={0.4}><rect x={-700} y={684} width={3400} height={900} fill={A[4]} /><ellipse cx={1200} cy={760} rx={260} ry={60} fill="#FFE9B0" opacity={0.4} />{range(30).map((i) => <path key={i} d={`M${-500 + ((rnd(i) * 3000 + t * 24) % 3000)} ${706 + rnd(i + 5) * 230}q24 -9 48 0t48 0`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.35} strokeLinecap="round" />)}
      <path d="M-700 640H2700V670H-700Z" fill={A[3]} {...S} strokeWidth={6} /><path d="M-700 612H2700" stroke={INK} strokeWidth={5} />{range(40).map((i) => <path key={i} d={`M${-690 + i * 86} 612V640`} stroke={INK} strokeWidth={4} />)}{range(7).map((i) => <path key={i} d={`M${-560 + i * 500} 670q-10 120 -26 170h100q-16 -50 -26 -170Z`} fill={mix(A[3], '#3a2030', 0.25)} {...S} strokeWidth={6} />)}
      {range(5).map((i) => {const x = ((t * (90 + i * 13) + i * 640) % 3200) - 600; return <Car key={i} x={x} y={640} s={0.42} d={x * 2} c={['#F3ECDD', '#F0A030', '#B76E4C', '#205A70', '#D9D3C5'][i]} taxi={i === 1} />;})}
      <g transform={`translate(${900 + t * 16} ${842 + wob(t, 1) * 4})`}><path d="M-120 -20H130L96 20H-92Z" fill="#8B4E38" {...S} strokeWidth={6} /><path d="M-40 -20V-70H50V-20" fill="#F2E2C2" {...S} strokeWidth={5} /><path d="M-52 -72H62" {...S} strokeWidth={9} /></g></L>
    <L d={1}>{children}</L><L d={1.5}>{fg}</L><Dust t={t} n={22} c="#FFE2A0" o={0.45} />
  </g>;
};
/** Calle de Bagdad con comercios y banco. */
export const Souk: React.FC<{t: number; dawn?: boolean; door?: number; children?: React.ReactNode; cb?: boolean; fg?: React.ReactNode; awn?: number}> = ({t, dawn, door = 0, children, cb, fg, awn = 1}) => {
  const w = dawn ? ['#D29243', '#B87B4A', '#9A6A52'] : ['#EBCD98', '#DDBB83', '#CFA06C'];
  return <g>
    <L d={0.03}><Sky a={dawn ? '#40406A' : '#7CC3CE'} b={dawn ? '#F0B060' : '#FBE6BA'} /><Glow x={300} y={260} r={460} /><circle cx={300} cy={260} r={70} fill="#FFF3C8" /></L>
    <L d={0.2}><City seed={71} y={760} c={mix(w[1], '#ffffff', 0.25)} style="arab" hmin={120} hmax={360} n={22} /></L>
    <L d={0.8}>
      {[[-560, 1], [-60, 0], [1540, 2], [2040, 1]].map(([x, c], i) => <g key={i} transform={`translate(${x} 0)`}><rect y={330 + (i % 2) * 70} width={480} height={520 - (i % 2) * 70} fill={w[c]} {...S} strokeWidth={6} /><rect y={330 + (i % 2) * 70} width={480} height={520 - (i % 2) * 70} fill="url(#brick)" />{[60, 220, 370].map((q) => <path key={q} d={`M${q} 540v-60q0 -34 32 -40q32 6 32 40v60Z`} fill={dawn ? '#FFD98A' : '#4A7F8C'} {...S} />)}
        <rect x={50} y={630} width={380} height={220} fill="#3a2a2a" {...S} strokeWidth={6} /><rect x={50} y={630} width={380} height={220 * (i === 1 ? awn : 0.12)} fill="#91A4B5" {...S} />{i === 1 && range(8).map((q) => <path key={q} d={`M54 ${640 + q * 26 * awn}H426`} stroke="#5d7082" strokeWidth={4} opacity={awn > 0.1 ? 1 : 0} />)}{(i !== 1 || awn < 0.5) && range(5).map((q) => <g key={q}><ellipse cx={96 + q * 74} cy={818} rx={34} ry={13} fill={['#D98B2B', '#B7472A', '#E9C46A', '#6A994E', '#8B4E38'][q]} {...S} /><path d={`M${62 + q * 74} 818l8 32h52l8 -32`} fill="#A9693F" {...S} /></g>)}
        <path d={`M30 634H450l22 -46H8Z`} fill={['#B76E4C', '#205A70', '#63775F', '#CE4947'][i]} {...S} strokeWidth={6} /></g>)}
      <g transform="translate(460 0)"><rect y={170} width={1040} height={680} fill={cb ? '#CDB27E' : '#F0DDB6'} {...S} strokeWidth={8} /><rect x={-20} y={140} width={1080} height={54} fill={cb ? '#63775F' : '#205A70'} {...S} strokeWidth={7} />
        <rect x={250} y={222} width={540} height={82} rx={8} fill={cb ? '#192D46' : '#205A70'} {...S} strokeWidth={6} /><text x={520} y={262} textAnchor="middle" fontSize={34} fontWeight={900} fontFamily="Montserrat" fill="#FFF3D6">{cb ? 'BANCO CENTRAL' : dawn ? 'BAGDAD' : 'BANCO PRIVADO'}</text><text x={520} y={291} textAnchor="middle" fontSize={20} fontWeight={700} fontFamily="Montserrat" fill="#F0B85B">{cb || dawn ? 'IRAK · 2003' : 'BAGDAD · 2007'}</text>
        {[70, 220, 760, 910].map((q) => <g key={q}><path d={`M${q} 560V420q0 -46 36 -56q36 10 36 56v140Z`} fill={dawn ? '#FFD98A' : '#5E97A4'} {...S} strokeWidth={6} /><path d={`M${q} 780V650h72v130Z`} fill="#3E6472" {...S} strokeWidth={6} /><path d={`M${q + 18} 650v130M${q + 36} 650v130M${q + 54} 650v130`} stroke={INK} strokeWidth={5} /></g>)}
        {[350, 640].map((q) => <rect key={q} x={q} y={320} width={50} height={530} fill={cb ? '#E6D3A4' : '#FFF3D6'} {...S} strokeWidth={6} />)}
        <path d="M414 850V500Q414 420 520 396Q626 420 626 500V850Z" fill="#14202b" {...S} strokeWidth={8} />{door > 0 && <Glow x={520} y={700} r={170} c="glowC" o={0.5} />}
        <g transform={`translate(414 0) scale(${1 - door * 0.72} 1)`}><path d="M0 850V500Q0 430 104 400V850Z" fill="#8B4E38" {...S} strokeWidth={7} /><rect x={22} y={560} width={62} height={100} fill="none" {...S} /><circle cx={88} cy={690} r={8} fill="#EFB54B" {...S} /></g><g transform={`translate(626 0) scale(${-(1 - door * 0.35)} 1)`}><path d="M0 850V500Q0 430 104 400V850Z" fill="#8B4E38" {...S} strokeWidth={7} /><rect x={22} y={560} width={62} height={100} fill="none" {...S} /></g></g>
    </L>
    <L d={1}><rect x={-900} y={846} width={3800} height={80} fill={dawn ? '#9A7560' : '#E6CDA0'} {...S} />{range(26).map((i) => <path key={i} d={`M${-880 + i * 150} 850l-30 72`} stroke="#000" opacity={0.14} strokeWidth={4} />)}<rect x={-900} y={924} width={3800} height={700} fill={dawn ? '#5C4A55' : '#A98F78'} />{children}</L>
    <L d={1.5}>{fg}</L><Dust t={t} n={20} c="#FFE2A0" o={0.4} />
  </g>;
};
/** Oficina / mesa de investigación */
export const Office: React.FC<{t: number; night?: boolean; children?: React.ReactNode; board?: React.ReactNode; warm?: boolean}> = ({t, night, children, board, warm}) => (
  <g>
    <L d={0.45}><rect x={-700} y={-400} width={3400} height={1500} fill={night ? '#26304F' : warm ? '#D9B98A' : '#C9D5DA'} /><rect x={-700} y={620} width={3400} height={300} fill={night ? '#1C2440' : warm ? '#B58A5C' : '#A9BAC4'} /><path d="M-700 620H2700" {...S} />
      <g transform="translate(120 130)"><rect width={360} height={380} fill={night ? '#3B3F80' : '#BDE6F2'} {...S} strokeWidth={9} />{range(11).map((i) => <path key={i} d={`M6 ${22 + i * 33}H354`} stroke={night ? '#59609e' : '#fff'} strokeWidth={13} opacity={0.75} />)}</g>
      {board ?? <g transform="translate(1390 170)"><rect width={380} height={300} fill="#A9693F" {...S} strokeWidth={9} />{range(6).map((i) => <rect key={i} x={24 + (i % 3) * 116} y={24 + Math.floor(i / 3) * 134} width={96} height={112} fill={['#FFF8ED', '#FFE7BE', '#CFE7F5'][i % 3]} {...S} strokeWidth={4} />)}<path d="M72 80L190 200L300 90L188 90" stroke="#CE4947" strokeWidth={5} fill="none" /></g>}
    </L>
    <L d={0.8}><rect x={-700} y={850} width={3400} height={900} fill={night ? '#221f3d' : '#8A6A5A'} /><path d="M-700 852H2700" {...S} strokeWidth={7} /><g transform="translate(60 850)"><rect y={-300} width={170} height={300} fill="#6C8399" {...S} strokeWidth={6} />{[0, 1, 2].map((i) => <g key={i}><rect x={12} y={-288 + i * 96} width={146} height={84} fill="#91A4B5" {...S} /><rect x={62} y={-258 + i * 96} width={46} height={14} fill="#EFB54B" {...S} strokeWidth={3} /></g>)}</g></L>
    <L d={1}>{children}</L><Lamp x={960} y={-60} len={90} t={t} on={night ? 1 : 0} c="#429B70" />
  </g>
);
export const Plain: React.FC<{a: string; b: string; t: number; c?: string}> = ({a, b, t, c = '#ffffff'}) => (
  <g><Sky a={a} b={b} />{range(12).map((i) => <path key={i} d={`M${-300 + i * 220 + ((t * 14) % 220)} -40l-420 1200h70l420 -1200Z`} fill={c} opacity={0.035} />)}<Dust t={t} n={20} c={c} o={0.4} /></g>
);
