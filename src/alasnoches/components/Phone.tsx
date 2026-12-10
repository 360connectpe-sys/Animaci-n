import React from 'react';
import {MONT} from '../../aquelnap/fonts';

/** Phone UI drawn in screen space (HTML): an old chat with a typing field, and lock-screen banners. */
export type Msg = {me: boolean; text: string; when?: string};

export const ChatCard: React.FC<{top: number; left: number; width: number; k: number; msgs: Msg[]; typed?: string; caret?: boolean; status?: string; scale?: number}> = ({top, left, width, k, msgs, typed = '', caret = true, status = 'últ. vez hace 87 días', scale = 1}) => {
  if (k <= 0.01) return null;
  return (
    <div style={{position: 'absolute', top, left, width, opacity: k, transform: `translateY(${(1 - k) * 60}px) scale(${scale})`, transformOrigin: '50% 0%', borderRadius: 54, background: '#0B0A1C', border: '10px solid #1E1A36', boxShadow: '0 0 60px rgba(120,59,255,0.55), 0 30px 60px rgba(0,0,0,0.5)', overflow: 'hidden', fontFamily: MONT}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '30px 28px 20px', background: '#15122C'}}>
        <div style={{width: 64, height: 64, borderRadius: 32, background: 'linear-gradient(135deg,#FF7096,#FFD166)', border: '4px solid #0E0E16', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30}}>🌙</div>
        <div>
          <div style={{color: '#fff', fontWeight: 900, fontSize: 32}}>Ella</div>
          <div style={{color: '#9A94C8', fontWeight: 700, fontSize: 20}}>{status}</div>
        </div>
      </div>
      <div style={{padding: '22px 22px 10px', display: 'flex', flexDirection: 'column', gap: 12, background: 'linear-gradient(180deg,#120F2A,#1A1240)'}}>
        {msgs.map((m, i) => (
          <div key={i} style={{alignSelf: m.me ? 'flex-end' : 'flex-start', maxWidth: '78%'}}>
            {m.when && <div style={{textAlign: 'center', color: '#7A74A8', fontSize: 17, fontWeight: 800, margin: '4px 0 8px'}}>{m.when}</div>}
            <div style={{padding: '14px 20px', borderRadius: 26, background: m.me ? 'linear-gradient(135deg,#783BFF,#245BFF)' : '#2A2650', color: '#fff', fontWeight: 700, fontSize: 25, lineHeight: 1.25}}>{m.text}</div>
          </div>
        ))}
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '16px 20px 26px', background: '#1A1240'}}>
        <div style={{flex: 1, minHeight: 58, borderRadius: 30, background: '#2A2650', color: '#fff', fontWeight: 700, fontSize: 25, padding: '14px 22px', boxSizing: 'border-box'}}>
          {typed}
          {caret && <span style={{color: '#21D4FD'}}>|</span>}
          {!typed && <span style={{color: '#7A74A8'}}> Mensaje</span>}
        </div>
        <div style={{width: 58, height: 58, borderRadius: 29, background: typed ? '#21D4FD' : '#3A3670', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0B0A1C', fontWeight: 900, fontSize: 28}}>➤</div>
      </div>
    </div>
  );
};

/** Lock-screen notification. `reveal` 0 = sender hidden (blurred), 1 = readable. */
export const Banner: React.FC<{top: number; k: number; app?: string; title: string; body: string; reveal?: number; glow?: string}> = ({top, k, app = 'Mensajes', title, body, reveal = 1, glow = '#21D4FD'}) => {
  if (k <= 0.01) return null;
  return (
    <div style={{position: 'absolute', top, left: 90, right: 170, opacity: k, transform: `translateY(${(1 - k) * -40}px) scale(${0.96 + 0.04 * k})`, borderRadius: 34, padding: '22px 26px', background: 'rgba(16,14,40,0.86)', border: '3px solid rgba(255,255,255,0.18)', boxShadow: `0 0 40px ${glow}88, 0 20px 40px rgba(0,0,0,0.45)`, fontFamily: MONT, color: '#fff'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', color: '#A8A2D8', fontWeight: 800, fontSize: 20}}>
        <span>💬 {app.toUpperCase()}</span>
        <span>ahora</span>
      </div>
      <div style={{fontWeight: 900, fontSize: 32, marginTop: 8, filter: `blur(${(1 - reveal) * 9}px)`}}>{title}</div>
      <div style={{fontWeight: 700, fontSize: 26, marginTop: 4, color: '#E8E4FF', filter: `blur(${(1 - reveal) * 9}px)`}}>{body}</div>
    </div>
  );
};

/** Small pill (night counter, call timer…). */
export const Pill: React.FC<{top: number; k: number; text: string; color?: string; left?: number}> = ({top, k, text, color = '#21D4FD', left}) =>
  k <= 0.01 ? null : (
    <div style={{position: 'absolute', top, left: left ?? 0, right: left === undefined ? 0 : undefined, display: 'flex', justifyContent: 'center', opacity: k}}>
      <div style={{padding: '12px 28px', borderRadius: 30, background: 'rgba(12,10,34,0.78)', border: `3px solid ${color}`, boxShadow: `0 0 24px ${color}88`, fontFamily: MONT, fontWeight: 900, fontSize: 30, color: '#fff', letterSpacing: 2}}>{text}</div>
    </div>
  );

/** Typing script: [[t, text]] → text visible at time t (types forward and deletes backward at ~14 chars/s). */
export const typedAt = (t: number, steps: [number, string][]) => {
  let cur = '';
  for (let i = 0; i < steps.length; i++) {
    const [at, target] = steps[i];
    if (t < at) break;
    const end = i + 1 < steps.length ? Math.min(t, steps[i + 1][0]) : t;
    let common = 0;
    while (common < cur.length && common < target.length && cur[common] === target[common]) common++;
    const del = cur.length - common;
    const n = Math.floor((end - at) * 16);
    cur = n < del ? cur.slice(0, cur.length - n) : target.slice(0, Math.min(target.length, common + n - del));
  }
  return cur;
};
