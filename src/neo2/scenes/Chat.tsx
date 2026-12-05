import React from 'react';
import {clamp, ease} from '../../por-esos-ojos/core/anim';

/** Phone close-up (screen space 1080×1920): chat with «Ella», typed message, hesitation, deletion. */
export const TYPED = 'Hola, ¿cómo estás?';
const KEYS = ['qwertyuiop', 'asdfghjklñ', 'zxcvbnm'];

/** Characters visible at time t (typing 22.05–23.25, deleting 23.95–24.75). */
export const typedAt = (t: number) => {
  const n = TYPED.length;
  if (t < 22.05) return 0;
  if (t < 23.95) return Math.min(n, Math.floor(((t - 22.05) / 1.2) * n) + 1);
  return Math.max(0, n - Math.floor(((t - 23.95) / 0.8) * n));
};

const keyPos = (ch: string): {x: number; y: number} => {
  const c = ch.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  for (let r = 0; r < KEYS.length; r++) {
    const i = KEYS[r].indexOf(c === 'n' && ch === 'ñ' ? 'ñ' : c);
    if (i >= 0) return {x: 236 + i * 61 + r * 26, y: 1030 + r * 92};
  }
  if (ch === ' ') return {x: 540, y: 1306};
  return {x: 300, y: 1306};
};

export const ChatCloseUp: React.FC<{t: number}> = ({t}) => {
  const n = typedAt(t);
  const text = TYPED.slice(0, n);
  const cursorOn = Math.floor(t * 2.4) % 2 === 0;
  // thumb target: last typed key while typing, send button while hesitating, backspace while deleting
  const send = {x: 836, y: 900};
  const back = {x: 834, y: 1214};
  let thumb = {x: 760, y: 1500};
  if (t >= 22.05 && t < 23.25) thumb = keyPos(TYPED[Math.max(0, n - 1)]);
  else if (t >= 23.25 && t < 23.8) {
    const k = ease(clamp((t - 23.25) / 0.3));
    const hover = 1 - 0.5 * ease(clamp((t - 23.6) / 0.2));
    thumb = {x: 700 + (send.x - 700) * k, y: 1250 + (send.y + 40 * hover - 1250) * k + Math.sin(t * 40) * 2};
  } else if (t >= 23.8 && t < 24.8) thumb = {x: back.x, y: back.y + (Math.floor((t - 23.95) / 0.044) % 2 === 0 && t > 23.95 ? 6 : 0)};
  else if (t >= 24.8) {
    const k = ease(clamp((t - 24.8) / 0.4));
    thumb = {x: back.x + (760 - back.x) * k, y: back.y + (1500 - back.y) * k};
  }
  const tap = t >= 22.05 && t < 23.25 ? (((t - 22.05) / 1.2) * TYPED.length) % 1 : 0;
  const press = tap < 0.35 ? 8 : 0;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
      <defs>
        <radialGradient id="ch-glow" cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#7fa2ff" stopOpacity={0.35} />
          <stop offset="1" stopColor="#7fa2ff" stopOpacity={0} />
        </radialGradient>
        <clipPath id="ch-screen">
          <rect x={196} y={56} width={688} height={1330} rx={52} />
        </clipPath>
      </defs>
      <rect width={1080} height={1920} fill="#07080f" />
      <ellipse cx={540} cy={760} rx={760} ry={980} fill="url(#ch-glow)" />
      {/* fingers of the left hand on the phone edge */}
      {[420, 560, 700].map((y) => (
        <rect key={y} x={150} y={y} width={70} height={110} rx={34} fill="#d9b394" stroke="#141522" strokeWidth={3} />
      ))}
      {/* device */}
      <rect x={176} y={36} width={728} height={1370} rx={70} fill="#16171f" stroke="#2a2c3a" strokeWidth={6} />
      <g clipPath="url(#ch-screen)">
        <rect x={196} y={56} width={688} height={1330} fill="#0f1117" />
        {/* status bar */}
        <text x={250} y={108} fontFamily="Inter, Arial" fontWeight={600} fontSize={30} fill="#e9eaf0">2:47</text>
        <rect x={780} y={88} width={52} height={24} rx={6} fill="none" stroke="#e9eaf0" strokeWidth={3} />
        <rect x={784} y={92} width={18} height={16} rx={3} fill="#e9eaf0" />
        {/* header */}
        <rect x={196} y={130} width={688} height={120} fill="#171a24" />
        <path d="M 246 190 L 226 170 M 226 170 L 246 150" stroke="#9fb4ff" strokeWidth={5} fill="none" strokeLinecap="round" transform="translate(0 20)" />
        <circle cx={316} cy={190} r={36} fill="#d5a38b" />
        <text x={316} y={203} textAnchor="middle" fontFamily="Inter, Arial" fontWeight={700} fontSize={34} fill="#fff">E</text>
        <text x={372} y={182} fontFamily="Inter, Arial" fontWeight={700} fontSize={34} fill="#fff">Ella</text>
        <text x={372} y={220} fontFamily="Inter, Arial" fontWeight={500} fontSize={24} fill="#8b90a6">últ. vez hace 3 semanas</text>
        {/* history */}
        <rect x={440} y={290} width={200} height={44} rx={22} fill="#232737" />
        <text x={540} y={320} textAnchor="middle" fontFamily="Inter, Arial" fontWeight={600} fontSize={22} fill="#a6abc0">12 de marzo</text>
        <rect x={230} y={370} width={380} height={80} rx={28} fill="#262a38" />
        <text x={262} y={420} fontFamily="Inter, Arial" fontWeight={500} fontSize={30} fill="#e9eaf0">¿Llegaste bien?</text>
        <rect x={430} y={470} width={420} height={80} rx={28} fill="#3a5ea8" />
        <text x={462} y={520} fontFamily="Inter, Arial" fontWeight={500} fontSize={30} fill="#fff">Sí, gracias por hoy</text>
        <rect x={230} y={570} width={360} height={80} rx={28} fill="#262a38" />
        <text x={262} y={620} fontFamily="Inter, Arial" fontWeight={500} fontSize={30} fill="#e9eaf0">Nos vemos pronto</text>
        <text x={570} y={680} textAnchor="end" fontFamily="Inter, Arial" fontWeight={500} fontSize={20} fill="#6c7088">23:41</text>
        {/* input */}
        <rect x={220} y={860} width={560} height={84} rx={42} fill="#1d2130" stroke="#2f3448" strokeWidth={2} />
        {n === 0 ? (
          <text x={262} y={914} fontFamily="Inter, Arial" fontWeight={500} fontSize={32} fill="#5e6378">Mensaje</text>
        ) : (
          <text x={262} y={914} fontFamily="Inter, Arial" fontWeight={500} fontSize={32} fill="#fff">{text}</text>
        )}
        {cursorOn && <rect x={262 + (n === 0 ? 0 : text.length * 16.6)} y={884} width={3} height={40} fill="#7fa2ff" />}
        <circle cx={836} cy={902} r={40} fill={n > 0 ? '#3a5ea8' : '#2a2e3e'} />
        <path d="M 820 902 L 852 902 M 838 888 L 852 902 L 838 916" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* keyboard */}
        <rect x={196} y={980} width={688} height={406} fill="#1a1c25" />
        {KEYS.map((row, r) =>
          row.split('').map((k, i) => {
            const x = 236 + i * 61 + r * 26;
            const y = 1030 + r * 92;
            return (
              <g key={`${r}-${i}`}>
                <rect x={x - 27} y={y - 36} width={54} height={72} rx={10} fill="#2c2f3c" />
                <text x={x} y={y + 11} textAnchor="middle" fontFamily="Inter, Arial" fontWeight={500} fontSize={30} fill="#e9eaf0">{k}</text>
              </g>
            );
          }),
        )}
        <rect x={792} y={1178} width={84} height={72} rx={10} fill="#3a3e4e" />
        <path d="M 812 1214 L 828 1198 L 862 1198 L 862 1230 L 828 1230 Z M 836 1206 L 852 1222 M 852 1206 L 836 1222" stroke="#e9eaf0" strokeWidth={3.5} fill="none" strokeLinejoin="round" />
        <rect x={360} y={1272} width={360} height={70} rx={10} fill="#2c2f3c" />
      </g>
      {/* right thumb */}
      <g transform={`translate(${thumb.x + 10} ${thumb.y + press + 58})`}>
        <path d="M -40 -10 Q -46 -60 -6 -66 Q 34 -66 38 -20 L 70 420 L -60 420 Z" fill="#e6c2a2" stroke="#141522" strokeWidth={4} />
        <path d="M -24 -52 Q -4 -60 18 -50 Q 20 -30 0 -28 Q -22 -30 -24 -52 Z" fill="#f3dcc8" opacity={0.9} />
      </g>
    </svg>
  );
};
