import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Defs} from '../../por-esos-ojos/core/camera';
import {INK, SKIN, SKIN_SHADE} from '../../colapso/components/Stickman';
import {Bokeh, COLD, WARM} from '../env/Places';
import {Her, Him} from './Cast';

const Finger: React.FC<{x: number; y: number; len: number; dir: 1 | -1; w?: number}> = ({x, y, len, dir, w = 40}) => (
  <rect x={dir > 0 ? x : x - len} y={y - w / 2} width={len} height={w} rx={w / 2} fill={SKIN} stroke={INK} strokeWidth={7} />
);

/** Close-up: his hand (black hoodie cuff, from the left) and hers (cream cuff, from the right) interlaced. */
export const HandsCloseUp: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const u = t - t0;
  const sq = Math.sin(u * 3) * 4; // gentle squeeze
  const thumb = Math.sin(u * 2.2) * 10;
  const zoom = 1 + u * 0.03;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <Defs />
        <Bokeh t={t} />
        <g transform={`translate(540 980) scale(${zoom}) translate(-540 -980)`}>
          {/* arms */}
          <path d="M -120 1500 Q 200 1200 400 1010" stroke={INK} strokeWidth={196} strokeLinecap="round" fill="none" />
          <path d="M -120 1500 Q 200 1200 400 1010" stroke="#1C1E26" strokeWidth={180} strokeLinecap="round" fill="none" />
          <path d="M 1200 1500 Q 880 1200 680 1010" stroke={INK} strokeWidth={186} strokeLinecap="round" fill="none" />
          <path d="M 1200 1500 Q 880 1200 680 1010" stroke="#F1E2C6" strokeWidth={170} strokeLinecap="round" fill="none" />
          <path d="M 240 1120 Q 320 1060 380 1110" stroke="#2E3240" strokeWidth={10} fill="none" />
          <path d="M 840 1120 Q 760 1060 700 1110" stroke="#C9B48E" strokeWidth={10} fill="none" />
          {/* palms */}
          <ellipse cx={450 - sq} cy={980} rx={110} ry={96} fill={SKIN} stroke={INK} strokeWidth={8} />
          <ellipse cx={630 + sq} cy={980} rx={106} ry={92} fill={SKIN} stroke={INK} strokeWidth={8} />
          <ellipse cx={450 - sq} cy={1010} rx={90} ry={50} fill={SKIN_SHADE} opacity={0.5} />
          {/* her fingers over the back of his hand, his over hers */}
          {[912, 968, 1024].map((y, i) => <Finger key={`h${i}`} x={640 + sq} y={y + 28} len={200 - i * 14} dir={-1} />)}
          {[884, 940, 996, 1052].map((y, i) => <Finger key={`m${i}`} x={440 - sq} y={y} len={210 - Math.abs(i - 1.5) * 20} dir={1} w={42} />)}
          {/* his thumb stroking */}
          <rect x={430 + thumb} y={820} width={140} height={44} rx={22} fill={SKIN} stroke={INK} strokeWidth={7} transform={`rotate(-14 ${430 + thumb} 842)`} />
          <ellipse cx={600} cy={900} rx={30} ry={14} fill="#F4A39A" opacity={0.35} />
        </g>
        {/* warm light wash */}
        <circle cx={760} cy={600} r={520} fill={WARM.gold} opacity={0.14} filter="url(#blur24)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Close-up of his hand holding the phone: on the screen, a photo of the two of them smiling at sunset. */
export const PhoneCloseUp: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const u = t - t0;
  const zoom = 1.02 + u * 0.04;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <Defs />
        <defs>
          <clipPath id="pc-screen">
            <rect x={320} y={520} width={440} height={860} rx={30} />
          </clipPath>
          <linearGradient id="pc-photo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={WARM.rose} />
            <stop offset="0.6" stopColor={WARM.orange} />
            <stop offset="1" stopColor={WARM.cream} />
          </linearGradient>
          <radialGradient id="pc-glow">
            <stop offset="0" stopColor="#FFE2B8" stopOpacity={0.35} />
            <stop offset="1" stopColor="#FFE2B8" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill={COLD.night} />
        <ellipse cx={540} cy={900} rx={700} ry={900} fill={COLD.deep} opacity={0.6} filter="url(#blur24)" />
        {[[120, 300, 60], [930, 420, 80], [200, 1500, 70], [900, 1350, 50]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#9BB8E0" opacity={0.12} />)}
        <g transform={`translate(540 950) scale(${zoom}) translate(-540 -950)`}>
          <ellipse cx={540} cy={950} rx={520} ry={640} fill="url(#pc-glow)" />
          {/* phone */}
          <rect x={296} y={490} width={488} height={920} rx={56} fill="#0B0D14" stroke={INK} strokeWidth={10} />
          <g clipPath="url(#pc-screen)">
            <rect x={320} y={520} width={440} height={860} fill="url(#pc-photo)" />
            <circle cx={560} cy={1000} r={160} fill="#FFE9C2" opacity={0.6} filter="url(#blur14)" />
            <rect x={320} y={1120} width={440} height={300} fill="#7A7A46" />
            <g transform="translate(540 1360) scale(0.62)">
              <Him x={-150} y={0} t={t} seed={3} expression="grin" pose={{tilt: 6, handR: {x: 130, y: -330}}} rim={0.8} rimColor={WARM.gold} />
              <Her x={150} y={0} t={t} seed={7} expression="tender" pose={{tilt: -8, headX: -14, handL: {x: -130, y: -330}}} rim={0.8} rimColor={WARM.gold} />
            </g>
            {/* screen UI: date + heart */}
            <rect x={320} y={520} width={440} height={90} fill="#000" opacity={0.25} />
            <text x={350} y={578} fill="#fff" fontFamily="Inter, sans-serif" fontWeight={700} fontSize={30}>14 feb · 2023</text>
            <path d="M 712 590 C 686 572 692 550 712 562 C 732 550 738 572 712 590 Z" fill="#E98A8A" />
            <path d="M 320 520 L 470 520 L 320 820 Z" fill="#fff" opacity={0.08} />
          </g>
          <rect x={480} y={502} width={120} height={14} rx={7} fill="#1A1D28" />
          {/* his hand + thumb resting still on the photo */}
          <path d="M 60 2000 Q 120 1700 250 1560" stroke={INK} strokeWidth={190} strokeLinecap="round" fill="none" />
          <path d="M 60 2000 Q 120 1700 250 1560" stroke="#1C1E26" strokeWidth={174} strokeLinecap="round" fill="none" />
          <ellipse cx={290} cy={1470} rx={120} ry={120} fill={SKIN} stroke={INK} strokeWidth={9} />
          {[1180, 1260, 1340].map((y) => <rect key={y} x={748} y={y} width={70} height={56} rx={28} fill={SKIN} stroke={INK} strokeWidth={8} />)}
          <rect x={300} y={1395} width={170} height={66} rx={33} fill={SKIN} stroke={INK} strokeWidth={9} transform="rotate(-40 300 1428)" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
