import React from 'react';
import {GlassDrops, Rain, blob, mixC, rng} from './kit';

const OL = '#141522';

/* ============================== BEDROOM — front view (scene 1) ============================== */
/** Night bedroom: window with rain, swaying curtains, bed with pillows and draped blanket, nightstand,
 *  photos, shelf with books and plant, wooden floor and rug, moonlight shaft with contact shadows. */
export const Bedroom: React.FC<{t: number; dim?: number}> = ({t, dim = 0}) => {
  const curtain = (x0: number, w: number, dir: number, seed: number) => {
    const folds = 6;
    const sw = (k: number) => Math.sin(t * 0.8 + seed + k) * 6 * k;
    let d = `M ${x0} 430 `;
    for (let i = 0; i <= folds; i++) d += `L ${x0 + (w * i) / folds} 430 `;
    d += `Q ${x0 + w + sw(1)} 900 ${x0 + w + dir * 10 + sw(1.4)} 1340 `;
    for (let i = folds; i >= 0; i--) {
      const x = x0 + (w * i) / folds + sw(1.4);
      d += `Q ${x + w / folds / 2} ${1352 + (i % 2) * 10} ${x} 1340 `;
    }
    d += `Q ${x0 - dir * 6 + sw(0.8)} 900 ${x0} 430 Z`;
    return (
      <g>
        <path d={d} fill="#4b4668" stroke={OL} strokeWidth={3} />
        {Array.from({length: folds}).map((_, i) => {
          const x = x0 + (w * (i + 0.5)) / folds;
          return <path key={i} d={`M ${x} 440 Q ${x + sw(0.6)} 900 ${x + sw(1.4)} 1336`} stroke={i % 2 ? '#2e2a45' : '#6a6290'} strokeWidth={i % 2 ? 9 : 5} fill="none" opacity={0.75} />;
        })}
      </g>
    );
  };
  const r = rng(4);
  return (
    <g>
      <defs>
        <pattern id="wallp" width="60" height="60" patternUnits="userSpaceOnUse">
          <rect width="60" height="60" fill="#262c48" />
          <path d="M 30 8 L 38 30 L 30 52 L 22 30 Z" fill="#2c3352" />
          <path d="M 0 0 L 0 60" stroke="#222842" strokeWidth={6} />
        </pattern>
        <linearGradient id="bd-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d1124" />
          <stop offset="1" stopColor="#2b3358" />
        </linearGradient>
        <linearGradient id="bd-moon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9bdf0" stopOpacity={0.32} />
          <stop offset="1" stopColor="#a9bdf0" stopOpacity={0.02} />
        </linearGradient>
        <radialGradient id="bd-lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffcf8a" stopOpacity={0.45} />
          <stop offset="1" stopColor="#ffcf8a" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="bd-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a2230" />
          <stop offset="1" stopColor="#3a2e36" />
        </linearGradient>
        <clipPath id="bd-win">
          <rect x={352} y={492} width={416} height={616} />
        </clipPath>
      </defs>
      {/* wall */}
      <rect x={-500} y={-400} width={2100} height={1890} fill="url(#wallp)" />
      <rect x={-500} y={1440} width={2100} height={40} fill="#1d2036" />
      <rect x={-500} y={1440} width={2100} height={6} fill="#3a4064" />
      {/* floor with planks in perspective */}
      <rect x={-500} y={1480} width={2100} height={900} fill="url(#bd-floor)" />
      {Array.from({length: 26}).map((_, i) => {
        const xb = -900 + i * 120;
        return <path key={i} d={`M ${540 + (xb - 540) * 0.32} 1480 L ${xb} 2300`} stroke="#1f1820" strokeWidth={3} />;
      })}
      {[1530, 1600, 1700, 1840, 2040].map((y, i) => (
        <path key={y} d={`M -500 ${y} L 1600 ${y}`} stroke="#241c26" strokeWidth={2} opacity={0.6 - i * 0.05} />
      ))}
      {/* rug */}
      <path d="M 40 1760 L 1000 1760 L 1180 2060 L -140 2060 Z" fill="#3d3550" stroke="#2a2440" strokeWidth={6} />
      <path d="M 80 1790 L 960 1790 L 1120 2030 L -80 2030 Z" fill="none" stroke="#9385a6" strokeWidth={4} opacity={0.5} strokeDasharray="18 10" />
      {/* shelf with books, plant and small clock */}
      <g>
        <rect x={-150} y={860} width={380} height={18} fill="#5a4334" stroke={OL} strokeWidth={3} />
        {[['#7d5a7a', 26, 120], ['#4f6488', 22, 104], ['#b07f6a', 30, 126], ['#3b4a64', 20, 96], ['#d5a38b', 24, 112], ['#6b5a4e', 28, 118]].map(([c, w, h], i, a) => {
          const x = -130 + a.slice(0, i).reduce((s, b) => s + (b[1] as number) + 3, 0);
          return (
            <g key={i}>
              <rect x={x} y={860 - (h as number)} width={w as number} height={h as number} fill={c as string} stroke={OL} strokeWidth={2.5} />
              <rect x={x + 4} y={860 - (h as number) + 16} width={(w as number) - 8} height={6} fill="#f1d5b5" opacity={0.5} />
            </g>
          );
        })}
        <rect x={90} y={806} width={42} height={54} fill="#6b5a4e" stroke={OL} strokeWidth={2.5} rx={4} />
        {Array.from({length: 7}).map((_, i) => (
          <path key={i} d={`M 111 806 Q ${80 + i * 10} ${770 + (i % 3) * 8} ${60 + i * 16} ${900 + (i % 4) * 40}`} stroke="#3f6a4e" strokeWidth={5} fill="none" strokeLinecap="round" />
        ))}
        <circle cx={186} cy={826} r={30} fill="#e9dcc8" stroke={OL} strokeWidth={3} />
        <path d={`M 186 826 L 186 806 M 186 826 L 200 832`} stroke={OL} strokeWidth={3} strokeLinecap="round" />
      </g>
      {/* window: night city, rain, moon */}
      <g>
        <rect x={326} y={466} width={468} height={668} fill="#3a2f2c" stroke={OL} strokeWidth={4} />
        <g clipPath="url(#bd-win)">
          <rect x={352} y={492} width={416} height={616} fill="url(#bd-sky)" />
          <circle cx={680} cy={600} r={90} fill="#cfd9ff" opacity={0.12} />
          <circle cx={680} cy={600} r={34} fill="#e9eeff" opacity={0.9} />
          <path d={blob(620, 640, 120, 26, 3)} fill="#3a4266" opacity={0.85} />
          {Array.from({length: 14}).map((_, i) => {
            const bx = 340 + i * 32;
            const bh = 120 + r() * 260;
            return (
              <g key={i}>
                <rect x={bx} y={1108 - bh} width={30} height={bh} fill={i % 2 ? '#1a1f38' : '#20264a'} />
                {Array.from({length: Math.floor(bh / 34)}).map((__, j) => (r() > 0.55 ? <rect key={j} x={bx + 8} y={1108 - bh + 12 + j * 34} width={10} height={12} fill="#ffcf8a" opacity={0.7} /> : null))}
              </g>
            );
          })}
          <Rain t={t} x={340} y={480} w={440} h={640} n={50} seed={7} len={60} speed={1.6} width={2} opacity={0.4} />
          <rect x={352} y={492} width={416} height={616} fill="#9fb4ff" opacity={0.06} />
          <GlassDrops t={t} x={352} y={492} w={416} h={616} seed={11} />
        </g>
        <rect x={552} y={492} width={16} height={616} fill="#3a2f2c" stroke={OL} strokeWidth={2} />
        <rect x={352} y={792} width={416} height={16} fill="#3a2f2c" stroke={OL} strokeWidth={2} />
        <rect x={306} y={1128} width={508} height={28} fill="#4a3d36" stroke={OL} strokeWidth={3} />
        {/* candle and small plant on the sill */}
        <rect x={360} y={1086} width={26} height={42} fill="#efe3cf" stroke={OL} strokeWidth={2} />
        <path d="M 373 1086 L 373 1078" stroke={OL} strokeWidth={2} />
        <rect x={706} y={1090} width={40} height={38} fill="#8e4a3c" stroke={OL} strokeWidth={2.5} rx={4} />
        <path d={blob(726, 1070, 30, 24, 9)} fill="#3f6a4e" stroke={OL} strokeWidth={2} />
      </g>
      {/* curtain rod and curtains */}
      <rect x={230} y={420} width={660} height={12} rx={6} fill="#2a2230" stroke={OL} strokeWidth={2} />
      <circle cx={232} cy={426} r={12} fill="#6b5a4e" stroke={OL} strokeWidth={2} />
      <circle cx={888} cy={426} r={12} fill="#6b5a4e" stroke={OL} strokeWidth={2} />
      {curtain(240, 150, -1, 0)}
      {curtain(730, 150, 1, 2)}
      {/* photos on the wall */}
      {[[880, 760, 120, 150, '#d5a38b'], [1020, 840, 100, 120, '#9385a6'], [890, 960, 140, 100, '#535779']].map(([x, y, w, h, c], i) => (
        <g key={i} transform={`rotate(${[-2, 3, -1][i]} ${x} ${y})`}>
          <rect x={(x as number) - (w as number) / 2} y={(y as number) - (h as number) / 2} width={w as number} height={h as number} fill="#e9dcc8" stroke={OL} strokeWidth={3} />
          <rect x={(x as number) - (w as number) / 2 + 10} y={(y as number) - (h as number) / 2 + 10} width={(w as number) - 20} height={(h as number) - 20} fill={c as string} />
          {i === 0 && (
            <g>
              <circle cx={(x as number) - 16} cy={(y as number) - 6} r={14} fill="#f6dcc0" />
              <circle cx={(x as number) + 16} cy={(y as number) - 6} r={14} fill="#f9e3cc" />
              <path d={`M ${(x as number) - 30} ${(y as number) - 10} Q ${(x as number) - 16} ${(y as number) - 30} ${(x as number) - 2} ${(y as number) - 10}`} fill="#17171f" />
              <path d={`M ${(x as number) + 2} ${(y as number) - 8} Q ${(x as number) + 16} ${(y as number) - 32} ${(x as number) + 32} ${(y as number) - 4} L ${(x as number) + 32} ${(y as number) + 20} L ${(x as number) + 26} ${(y as number) + 20} Z`} fill="#24181a" />
            </g>
          )}
          {i === 2 && <path d={`M ${(x as number) - 60} ${(y as number) + 30} L ${(x as number) - 20} ${(y as number) - 10} L ${(x as number) + 10} ${(y as number) + 14} L ${(x as number) + 30} ${(y as number) - 4} L ${(x as number) + 60} ${(y as number) + 30} Z`} fill="#9385a6" />}
        </g>
      ))}
      {/* moonlight shaft from the window to the bed and floor */}
      <path d="M 352 492 L 768 492 L 1040 1760 L 420 1760 Z" fill="url(#bd-moon)" />
      {/* nightstand with lamp, framed photo and mug */}
      <g>
        <ellipse cx={930} cy={1712} rx={130} ry={14} fill="#000" opacity={0.35} />
        <rect x={830} y={1500} width={200} height={210} fill="#4a3428" stroke={OL} strokeWidth={3.5} rx={4} />
        <rect x={822} y={1488} width={216} height={20} fill="#5a4334" stroke={OL} strokeWidth={3} rx={3} />
        <rect x={848} y={1530} width={164} height={70} fill="#56402f" stroke={OL} strokeWidth={2.5} />
        <rect x={848} y={1616} width={164} height={70} fill="#56402f" stroke={OL} strokeWidth={2.5} />
        <circle cx={930} cy={1565} r={6} fill="#c9a26a" />
        <circle cx={930} cy={1651} r={6} fill="#c9a26a" />
        <circle cx={900} cy={1330} r={170} fill="url(#bd-lamp)" opacity={1 - dim} />
        <path d="M 880 1488 Q 870 1440 900 1420 Q 930 1440 920 1488 Z" fill="#c8b9a8" stroke={OL} strokeWidth={2.5} />
        <path d="M 850 1420 L 950 1420 L 930 1340 L 870 1340 Z" fill="#efd9b8" stroke={OL} strokeWidth={2.5} opacity={0.95} />
        <rect x={960} y={1430} width={46} height={58} fill="#e9dcc8" stroke={OL} strokeWidth={2.5} transform="rotate(6 983 1459)" />
        <rect x={966} y={1438} width={34} height={42} fill="#d5a38b" transform="rotate(6 983 1459)" />
        <rect x={846} y={1460} width={28} height={28} fill="#9385a6" stroke={OL} strokeWidth={2} rx={3} />
      </g>
      {/* bed: headboard, pillows, mattress, draped blanket */}
      <g>
        <ellipse cx={320} cy={1712} rx={520} ry={18} fill="#000" opacity={0.4} />
        <rect x={-190} y={1110} width={70} height={600} fill="#4a3428" stroke={OL} strokeWidth={3.5} rx={10} />
        <rect x={-180} y={1130} width={50} height={300} fill="#56402f" rx={6} />
        <rect x={-130} y={1440} width={930} height={90} fill="#e6e2ea" stroke={OL} strokeWidth={3} />
        <path d={blob(-40, 1380, 92, 60, 21, 10, 0.12)} fill="#eef0f6" stroke={OL} strokeWidth={3} />
        <path d={blob(40, 1400, 88, 54, 23, 10, 0.12)} fill="#dfe3ee" stroke={OL} strokeWidth={3} />
        <path d="M -20 1370 Q 0 1360 20 1376 M 30 1394 Q 50 1386 70 1400" stroke="#b6bcd0" strokeWidth={3} fill="none" />
        {/* blanket over mattress and front edge */}
        <path d={`M 110 1446 Q 300 1430 800 1446 L 812 1536 Q 820 1610 790 1660 Q 640 ${1676 + Math.sin(t) * 2} 470 1664 Q 300 1680 140 1660 Q 100 1600 110 1446 Z`} fill="#535779" stroke={OL} strokeWidth={3.5} />
        {[180, 280, 400, 520, 640, 740].map((x, i) => (
          <path key={x} d={`M ${x} 1530 Q ${x + 12} 1600 ${x - 6 + (i % 2) * 12} 1664`} stroke={i % 2 ? '#3f4366' : '#6d70a0'} strokeWidth={i % 2 ? 6 : 4} fill="none" opacity={0.8} />
        ))}
        <path d="M 120 1536 Q 450 1552 806 1536" stroke="#9385a6" strokeWidth={8} fill="none" opacity={0.7} />
        <path d="M 120 1556 Q 450 1572 808 1556" stroke="#9385a6" strokeWidth={3} fill="none" opacity={0.5} />
        <rect x={-130} y={1530} width={250} height={130} fill="#cfcad8" stroke={OL} strokeWidth={3} />
        <rect x={-120} y={1660} width={930} height={30} fill="#3a2a22" stroke={OL} strokeWidth={3} />
        <rect x={-110} y={1690} width={24} height={22} fill="#2a1d17" />
        <rect x={770} y={1690} width={24} height={22} fill="#2a1d17" />
        {/* window light patch on blanket and floor */}
        <path d="M 470 1450 L 760 1450 L 790 1530 L 500 1530 Z" fill="#c9d6ff" opacity={0.12} />
        <path d="M 610 1450 L 626 1450 L 656 1530 L 640 1530 Z" fill="#000" opacity={0.15} />
        <path d="M 520 1730 L 960 1730 L 1040 1900 L 560 1900 Z" fill="#c9d6ff" opacity={0.08} />
      </g>
      {/* rain shadows running down the wall inside the moonlight */}
      <g opacity={0.5}>
        <Rain t={t * 0.3} x={420} y={1180} w={340} h={260} n={14} seed={19} len={40} speed={0.6} width={3} color="#0b0e1c" opacity={0.25} slant={0} />
      </g>
      {dim > 0 && <rect x={-500} y={-400} width={2100} height={2800} fill="#05060d" opacity={dim * 0.55} />}
    </g>
  );
};

/* ============================== BED — top view (scene 4) ============================== */
/** Looking straight down at the bed: pillow, rumpled sheet and blanket, nightstand with lamp and photo
 *  frame lying face-down, moonlight window pattern across the sheets. `glow` = phone light 0..1. */
export const BedTop: React.FC<{t: number; moon?: number}> = ({t, moon = 1}) => (
  <g>
    <defs>
      <linearGradient id="bt-floor" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#15131c" />
        <stop offset="1" stopColor="#221c26" />
      </linearGradient>
      <linearGradient id="bt-sheet" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3b4466" />
        <stop offset="1" stopColor="#252b45" />
      </linearGradient>
    </defs>
    <rect x={-600} y={-600} width={2300} height={3200} fill="url(#bt-floor)" />
    {Array.from({length: 22}).map((_, i) => (
      <path key={i} d={`M ${-600 + i * 110} -600 L ${-600 + i * 110} 2600`} stroke="#0f0d14" strokeWidth={4} />
    ))}
    {/* bed frame and sheet */}
    <rect x={40} y={180} width={1000} height={2100} rx={26} fill="#2a1d17" stroke={OL} strokeWidth={4} />
    <rect x={64} y={210} width={952} height={2050} rx={20} fill="url(#bt-sheet)" />
    {[[200, 900, 420, 980], [700, 860, 900, 1010], [260, 1100, 380, 1180]].map(([a, b, c, d], i) => (
      <path key={i} d={`M ${a} ${b} Q ${(a + c) / 2 + 30} ${(b + d) / 2 - 30} ${c} ${d}`} stroke="#1d2238" strokeWidth={6} fill="none" opacity={0.7} />
    ))}
    {/* pillow */}
    <path d={blob(540, 520, 330, 170, 41, 12, 0.08)} fill="#c9cede" stroke={OL} strokeWidth={4} />
    <path d="M 300 470 Q 540 430 780 480 M 330 600 Q 540 640 760 590" stroke="#a5abc2" strokeWidth={5} fill="none" />
    {/* blanket over the body from the chest down, with folds */}
    <path d={`M 64 1180 Q 300 ${1150 + Math.sin(t * 1.4) * 4} 540 1160 Q 780 ${1150 + Math.sin(t * 1.4) * 4} 1016 1180 L 1016 2260 L 64 2260 Z`} fill="#535779" stroke={OL} strokeWidth={4} />
    <path d="M 64 1200 Q 540 1240 1016 1200" stroke="#9385a6" strokeWidth={14} fill="none" opacity={0.8} />
    {[200, 330, 470, 610, 760, 880].map((x, i) => (
      <path key={x} d={`M ${x} 1260 Q ${x + (i % 2 ? 40 : -30)} 1600 ${x + (i % 2 ? 10 : -10)} 2200`} stroke={i % 2 ? '#3f4366' : '#6d70a0'} strokeWidth={i % 2 ? 9 : 5} fill="none" opacity={0.7} />
    ))}
    <path d={blob(420, 1700, 130, 300, 5, 10, 0.12)} fill="#5e6290" opacity={0.6} />
    <path d={blob(660, 1700, 120, 300, 6, 10, 0.12)} fill="#5e6290" opacity={0.6} />
    {/* nightstand from above: lamp and the photo lying face-down */}
    <rect x={1080} y={300} width={300} height={300} rx={10} fill="#4a3428" stroke={OL} strokeWidth={4} />
    <circle cx={1180} cy={400} r={70} fill="#efd9b8" stroke={OL} strokeWidth={3} />
    <circle cx={1180} cy={400} r={20} fill="#c8b9a8" />
    <rect x={1240} y={470} width={110} height={90} fill="#3a2a22" stroke={OL} strokeWidth={3} transform="rotate(-12 1295 515)" />
    {/* moonlight window pattern across the bed */}
    <g opacity={0.14 * moon}>
      <path d="M -100 700 L 520 640 L 640 1400 L 20 1460 Z" fill="#cfdcff" />
      <path d="M 200 670 L 226 668 L 346 1430 L 320 1432 Z M -40 1050 L 580 990 L 584 1016 L -36 1076 Z" fill="#000" opacity={0.6} />
    </g>
  </g>
);

/* ============================== STATION (scene 3) ============================== */
/** Night platform: roof with trusses and lamps, cast-iron columns, hanging clock and departure board,
 *  a recognisable train with lit windows and passengers, tactile edge, wet tiles with reflections. */
export const Station: React.FC<{t: number; warm: number; trainX: number; doorOpen: number}> = ({t, warm, trainX, doorOpen}) => {
  const lampC = mixC('#9fb4ff', '#ffd59a', warm);
  const r = rng(12);
  const blurTrain = Math.min(14, Math.abs(trainX) * 0.004);
  return (
    <g>
      <defs>
        <linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c1022" />
          <stop offset="1" stopColor="#2b3358" />
        </linearGradient>
        <linearGradient id="st-train" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9dbe4" />
          <stop offset="0.5" stopColor="#b9bdcc" />
          <stop offset="1" stopColor="#8d92a6" />
        </linearGradient>
        <linearGradient id="st-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#363b58" />
          <stop offset="1" stopColor="#1c2036" />
        </linearGradient>
        <radialGradient id="st-lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={lampC} stopOpacity={0.55} />
          <stop offset="1" stopColor={lampC} stopOpacity={0} />
        </radialGradient>
        <filter id="st-mb" x="-20%" y="-5%" width="140%" height="110%">
          <feGaussianBlur stdDeviation={`${blurTrain} 0`} />
        </filter>
      </defs>
      {/* far: rainy city beyond the tracks (seen when the train leaves) */}
      <rect x={-600} y={-400} width={2300} height={1980} fill="url(#st-sky)" />
      {Array.from({length: 24}).map((_, i) => {
        const bx = -500 + i * 95;
        const bh = 260 + r() * 420;
        return (
          <g key={i}>
            <rect x={bx} y={1420 - bh} width={88} height={bh} fill={i % 2 ? '#1a1f38' : '#222949'} />
            {Array.from({length: 12}).map((__, j) => (r() > 0.6 ? <rect key={j} x={bx + 12 + (j % 3) * 24} y={1420 - bh + 20 + Math.floor(j / 3) * 46} width={12} height={16} fill="#ffcf8a" opacity={0.55} /> : null))}
          </g>
        );
      })}
      <rect x={-600} y={1380} width={2300} height={200} fill="#151a2e" />
      <path d="M -600 1470 L 1700 1470 M -600 1500 L 1700 1500" stroke="#5a6080" strokeWidth={5} />
      <Rain t={t} x={-600} y={600} w={2300} h={1000} n={140} seed={5} len={50} speed={1.4} width={1.6} opacity={0.35} />
      {/* the train */}
      <g transform={`translate(${trainX} 0)`} filter={blurTrain > 0.5 ? 'url(#st-mb)' : undefined}>
        <path d="M -700 1000 Q -700 950 -650 950 L 1750 950 Q 1800 950 1800 1000 L 1800 1500 L -700 1500 Z" fill="url(#st-train)" stroke={OL} strokeWidth={4} />
        <rect x={-700} y={1330} width={2500} height={26} fill="#535779" />
        <rect x={-700} y={1360} width={2500} height={10} fill="#d5a38b" />
        {Array.from({length: 9}).map((_, i) => {
          const wx = -620 + i * 280;
          const isDoor = i === 2 || i === 6;
          if (isDoor) {
            const open = i === 6 ? doorOpen : 0;
            return (
              <g key={i}>
                <rect x={wx} y={1010} width={190} height={480} fill="#ffd9a0" opacity={0.9} />
                <rect x={wx - open * 90} y={1010} width={95} height={480} fill="#a9aec0" stroke={OL} strokeWidth={3} />
                <rect x={wx + 95 + open * 90} y={1010} width={95} height={480} fill="#a9aec0" stroke={OL} strokeWidth={3} />
                <rect x={wx + 20 - open * 90} y={1040} width={55} height={170} rx={8} fill="#ffe2b4" stroke={OL} strokeWidth={3} />
                <rect x={wx + 115 + open * 90} y={1040} width={55} height={170} rx={8} fill="#ffe2b4" stroke={OL} strokeWidth={3} />
              </g>
            );
          }
          return (
            <g key={i}>
              <rect x={wx} y={1040} width={230} height={190} rx={16} fill="#ffdca6" stroke={OL} strokeWidth={4} />
              <rect x={wx + 20} y={1130} width={40} height={100} rx={8} fill="#9a6f5a" />
              <rect x={wx + 170} y={1130} width={40} height={100} rx={8} fill="#9a6f5a" />
              {i % 3 !== 1 && <ellipse cx={wx + 120} cy={1150} rx={28} ry={32} fill="#6b4e44" opacity={0.6} />}
              {i % 3 !== 1 && <rect x={wx + 92} y={1180} width={56} height={50} rx={16} fill="#6b4e44" opacity={0.6} />}
              <path d={`M ${wx + 16} ${1060} L ${wx + 60} 1060`} stroke="#fff" strokeWidth={5} opacity={0.5} strokeLinecap="round" />
            </g>
          );
        })}
        <text x={300} y={1300} fontFamily="Inter, Arial" fontWeight={800} fontSize={44} fill="#535779">N·27</text>
        <path d="M -700 980 L 1800 980" stroke="#ffffff" strokeWidth={4} opacity={0.35} />
      </g>
      {/* roof with trusses, lamps */}
      <path d="M -600 -400 L 1700 -400 L 1700 760 Q 540 700 -600 760 Z" fill="#1b1f33" />
      {Array.from({length: 12}).map((_, i) => (
        <path key={i} d={`M ${-560 + i * 200} 740 L ${-460 + i * 200} 560 L ${-360 + i * 200} 740`} stroke="#2e3452" strokeWidth={8} fill="none" />
      ))}
      <path d="M -600 560 L 1700 560 M -600 748 L 1700 748" stroke="#2e3452" strokeWidth={12} />
      {[90, 990].map((x) => (
        <g key={x}>
          <path d={`M ${x} 748 L ${x} 800`} stroke={OL} strokeWidth={4} />
          <path d={`M ${x - 40} 800 L ${x + 40} 800 L ${x + 24} 830 L ${x - 24} 830 Z`} fill="#2e3452" stroke={OL} strokeWidth={3} />
          <circle cx={x} cy={850} r={150} fill="url(#st-lamp)" />
          <ellipse cx={x} cy={832} rx={20} ry={6} fill={lampC} />
        </g>
      ))}
      {/* clock */}
      <path d="M 540 748 L 540 800" stroke={OL} strokeWidth={5} />
      <circle cx={540} cy={880} r={84} fill="#2e3452" stroke={OL} strokeWidth={4} />
      <circle cx={540} cy={880} r={70} fill="#f1e6d2" stroke={OL} strokeWidth={3} />
      {Array.from({length: 12}).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <path key={i} d={`M ${540 + Math.sin(a) * 58} ${880 - Math.cos(a) * 58} L ${540 + Math.sin(a) * 66} ${880 - Math.cos(a) * 66}`} stroke={OL} strokeWidth={i % 3 ? 2 : 4} />;
      })}
      <path d={`M 540 880 L ${540 + Math.sin(-0.14) * 36} ${880 - Math.cos(-0.14) * 36} M 540 880 L ${540 + Math.sin(5.45) * 54} ${880 - Math.cos(5.45) * 54}`} stroke={OL} strokeWidth={5} strokeLinecap="round" />
      <path d={`M 540 880 L ${540 + Math.sin(t * 0.105 * 6) * 60} ${880 - Math.cos(t * 0.105 * 6) * 60}`} stroke="#b0503f" strokeWidth={2} />
      {/* departure board */}
      <g>
        <path d="M 200 748 L 200 790 M 380 748 L 380 790" stroke={OL} strokeWidth={4} />
        <rect x={140} y={790} width={300} height={86} rx={8} fill="#11131e" stroke={OL} strokeWidth={3} />
        <text x={160} y={826} fontFamily="Inter, Arial" fontWeight={700} fontSize={24} fill="#f2c14e">ANDÉN 2</text>
        <text x={160} y={860} fontFamily="Inter, Arial" fontWeight={600} fontSize={22} fill="#e9dcc8">ÚLTIMO TREN · 23:58</text>
      </g>
      <g>
        <rect x={700} y={790} width={190} height={60} rx={8} fill="#2f6b4f" stroke={OL} strokeWidth={3} />
        <text x={720} y={830} fontFamily="Inter, Arial" fontWeight={800} fontSize={26} fill="#fff">SALIDA →</text>
      </g>
      {/* columns */}
      {[-60, 1140].map((x) => (
        <g key={x}>
          <rect x={x - 22} y={740} width={44} height={860} fill="#2a2f49" stroke={OL} strokeWidth={3} />
          <rect x={x - 34} y={740} width={68} height={30} fill="#353b5a" stroke={OL} strokeWidth={3} />
          <rect x={x - 34} y={1570} width={68} height={30} fill="#353b5a" stroke={OL} strokeWidth={3} />
        </g>
      ))}
      {/* platform: edge, tactile line, wet tiles with reflections */}
      <rect x={-600} y={1500} width={2300} height={900} fill="url(#st-floor)" />
      <rect x={-600} y={1500} width={2300} height={16} fill="#8d92a6" />
      <rect x={-600} y={1530} width={2300} height={22} fill="#d9b84e" opacity={0.85} />
      {Array.from({length: 60}).map((_, i) => (
        <circle key={i} cx={-590 + i * 40} cy={1541} r={4} fill="#a88c2e" />
      ))}
      {Array.from({length: 30}).map((_, i) => {
        const xb = -1400 + i * 140;
        return <path key={i} d={`M ${540 + (xb - 540) * 0.45} 1552 L ${xb} 2400`} stroke="#151829" strokeWidth={3} />;
      })}
      {[1600, 1680, 1800, 1980, 2250].map((y) => (
        <path key={y} d={`M -600 ${y} L 1700 ${y}`} stroke="#151829" strokeWidth={3} />
      ))}
      {/* reflections of the lit windows and lamps on the wet floor */}
      <g opacity={0.22} transform={`translate(${trainX} 0)`}>
        {Array.from({length: 9}).map((_, i) => (i === 2 || i === 6 ? null : <rect key={i} x={-610 + i * 280} y={1570} width={210} height={150} fill="#ffdca6" opacity={0.6 - (i % 2) * 0.1} />))}
      </g>
      {[90, 990].map((x) => (
        <rect key={x} x={x - 14} y={1560} width={28} height={300} fill={lampC} opacity={0.18} />
      ))}
    </g>
  );
};
