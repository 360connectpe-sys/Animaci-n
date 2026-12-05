import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Camera, Defs, Layer} from '../core/camera';
import {EnvDefs, HumbleFront, HumbleRoom, LuxuryApartment, NightRoom, NightRoomFront, ParkFront, SunsetPark} from '../environments/Environments';
import {Character, EXPR, HER, HIM, Head, POSE_SIT, mixExpr} from '../characters/Character';
import {Subtitle} from '../core/Subtitle';
import {EyesCloseUp} from '../characters/EyesCloseUp';
import {PAL} from '../core/theme';

/** Phase 2: five full-resolution test frames for approval. */
export const TestFrame: React.FC<{shot: number}> = ({shot}) => {
  const t = 3;
  if (shot === 1) {
    return (
      <AbsoluteFill style={{background: '#000'}}>
        <Camera cam={{x: 560, y: 1120, zoom: 1.12}}>
          <Defs />
          <EnvDefs />
          <NightRoom t={t} />
          <Layer depth={1}>
            <Character uid="m1" look={HIM} x={440} y={1490} pose={{...POSE_SIT, armF: [36, 100], armB: [25, 70], headTilt: 6, headTurn: 0.35}} e={mixExpr(EXPR.nostalgic, EXPR.neutral, 0.2)} prop="phone" headphones />
          </Layer>
          {/* side light from the window (cold) and lamp (warm) */}
          <rect x={-400} y={-200} width={1900} height={2400} fill="#3b6dbf" opacity={0.1} style={{mixBlendMode: 'screen'}} />
          <NightRoomFront />
          <rect x={-400} y={-200} width={1900} height={2400} fill="url(#vignette)" />
        </Camera>
        {/* logo and title introduced with a soft mask */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <Img src={staticFile('por-esos-ojos/logo-original.jpg')} style={{width: 200, height: 200, borderRadius: 16, boxShadow: '0 10px 40px rgba(0,0,0,0.6)'}} />
          <div style={{marginTop: 26, fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 74, color: PAL.warmWhite, letterSpacing: 2, textShadow: '0 4px 20px rgba(0,0,0,0.7)'}}>Por Esos Ojos</div>
          <div style={{fontFamily: 'Arial, sans-serif', fontWeight: 700, fontSize: 30, color: PAL.gold, letterSpacing: 10}}>FUERZA REGIDA</div>
        </div>
        <Subtitle words={['¿Sabes', 'qué', 'significa', 'realmente', 'Por', 'Esos', 'Ojos?']} keys={['por', 'esos', 'ojos']} active={2} />
      </AbsoluteFill>
    );
  }
  if (shot === 2) {
    return (
      <AbsoluteFill style={{background: '#000'}}>
        <Camera cam={{x: 600, y: 1150, zoom: 1.25}}>
          <Defs />
          <EnvDefs />
          <HumbleRoom t={t} />
          <Layer depth={1}>
            <rect x={380} y={1346} width={190} height={20} rx={6} fill="#6b4c33" />
            <rect x={392} y={1366} width={12} height={122} fill="#4b3424" />
            <rect x={546} y={1366} width={12} height={122} fill="#4b3424" />
            <Character uid="m2" look={{...HIM, beanie: true}} x={470} y={1490} pose={{...POSE_SIT, armF: [78, 18], armB: [40, 55], lean: 12, headTilt: 10, headTurn: 0.4}} e={EXPR.worried} prop="coin" />
          </Layer>
          <HumbleFront />
          <rect x={-400} y={-200} width={1900} height={2400} fill="#3b2a18" opacity={0.18} style={{mixBlendMode: 'multiply'}} />
          <rect x={-400} y={-200} width={1900} height={2400} fill="url(#vignette)" />
        </Camera>
        <Subtitle words={['un', 'hombre', 'que', 'pasó', 'de', 'no', 'tener', 'nada']} keys={['nada']} active={7} />
      </AbsoluteFill>
    );
  }
  if (shot === 3) {
    return (
      <AbsoluteFill style={{background: '#000'}}>
        <Camera cam={{x: 540, y: 1100, zoom: 0.95}}>
          <Defs />
          <EnvDefs />
          <LuxuryApartment t={t} warmth={0} />
          <Layer depth={1}>
            <Character uid="m3" look={{...HIM, outfit: 'elegant'}} x={470} y={1400} pose={{...POSE_SIT, armF: [14, 10], armB: [10, 8], lean: 14, headTilt: 14, headTurn: 0}} e={EXPR.empty} scale={0.8} />
          </Layer>
          <rect x={-400} y={-200} width={1900} height={2400} fill="url(#vignette)" />
        </Camera>
        <Subtitle words={['sigue', 'sintiendo', 'un', 'vacío']} keys={['vacío']} active={3} />
      </AbsoluteFill>
    );
  }
  if (shot === 4) {
    return (
      <AbsoluteFill style={{background: '#000'}}>
        <Camera cam={{x: 540, y: 1150, zoom: 1.12}}>
          <Defs />
          <EnvDefs />
          <SunsetPark t={t} />
          <Layer depth={1}>
            <Character uid="m4" look={HIM} x={330} y={1480} pose={{...POSE_SIT, armF: [30, 60], headTurn: 0.5, headTilt: -3}} e={mixExpr(EXPR.inLove, EXPR.neutral, 0.3)} />
            <Character uid="f4" look={HER} x={740} y={1480} facing={-1} pose={{...POSE_SIT, armF: [28, 64], headTurn: 0.5, headTilt: -4}} e={EXPR.happy} />
          </Layer>
          {/* backlight rim and warm wash */}
          <rect x={-400} y={-200} width={1900} height={2400} fill={PAL.amber} opacity={0.14} style={{mixBlendMode: 'screen'}} />
          <ParkFront />
          <rect x={-400} y={-200} width={1900} height={2400} fill="url(#vignette)" />
        </Camera>
        <Subtitle words={['Los', 'ojos', 'de', 'aquella', 'mujer']} keys={['ojos', 'mujer']} active={1} />
      </AbsoluteFill>
    );
  }
  // shot 5: extreme close-up of her eyes
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Camera cam={{x: 540, y: 960, zoom: 1}}>
        <Defs />
        <EnvDefs />
        <rect x={0} y={0} width={1080} height={1920} fill="url(#sunsetSky)" />
        {[[180, 300, 70], [900, 420, 50], [820, 1500, 90], [140, 1640, 60], [600, 200, 40]].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#ffd9a0" opacity={0.25} filter="url(#blur8)" />
        ))}
        {/* skin of her face filling the frame, with blush, then the detailed eyes */}
        <ellipse cx={540} cy={1180} rx={980} ry={760} fill="url(#ecuSkin)" stroke="#15161c" strokeWidth={18} />
        <ellipse cx={130} cy={1420} rx={160} ry={70} fill="#ef8f8a" opacity={0.28} />
        <ellipse cx={950} cy={1420} rx={160} ry={70} fill="#ef8f8a" opacity={0.28} />
        <path d="M -80 640 Q 200 430 540 470 Q 880 430 1160 660 L 1160 300 L -80 300 Z" fill="#1c1514" stroke="#15161c" strokeWidth={14} />
        <path d="M 80 520 Q 380 430 720 470" stroke="#5a463c" strokeWidth={16} fill="none" opacity={0.6} />
        <defs>
          <linearGradient id="ecuSkin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6dcc4" />
            <stop offset="1" stopColor="#e7bb9b" />
          </linearGradient>
        </defs>
        <g transform="translate(540 1060) scale(1.45)">
          <EyesCloseUp open={1} glow={0.55} lookX={0.1} />
        </g>
        <circle cx={560} cy={1040} r={420} fill="url(#sunGlow)" opacity={0.35} style={{mixBlendMode: 'screen'}} />
        <rect x={0} y={0} width={1080} height={1920} fill="url(#vignette)" />
      </Camera>
    </AbsoluteFill>
  );
};
