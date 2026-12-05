import React, {createContext, useContext} from 'react';

/** 2D camera: position (scene px), zoom and focus. Layers move by their depth for parallax. */
export type Cam = {x: number; y: number; zoom: number};
const CamCtx = createContext<Cam>({x: 540, y: 960, zoom: 1});

export const Camera: React.FC<{cam: Cam; children: React.ReactNode}> = ({cam, children}) => (
  <CamCtx.Provider value={cam}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
      <g transform={`translate(540 960) scale(${cam.zoom}) translate(${-cam.x} ${-cam.y})`}>{children}</g>
    </svg>
  </CamCtx.Provider>
);

/** depth: 0 = locked to the camera target (far background moves least), 1 = normal, >1 = foreground. */
export const Layer: React.FC<{depth: number; blur?: number; children: React.ReactNode}> = ({depth, blur = 0, children}) => {
  const cam = useContext(CamCtx);
  const dx = (cam.x - 540) * (1 - depth);
  const dy = (cam.y - 960) * (1 - depth);
  return (
    <g transform={`translate(${dx} ${dy})`} filter={blur > 0 ? `url(#blur${blur})` : undefined}>
      {children}
    </g>
  );
};

export const rng = (seed: number) => {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

/** Shared filters and grain used by every environment. */
export const Defs: React.FC = () => (
  <defs>
    {[4, 8, 14, 24].map((b) => (
      <filter key={b} id={`blur${b}`} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation={b} />
      </filter>
    ))}
    <filter id="concrete" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves={4} seed={3} />
      <feColorMatrix type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.40  0 0 0 0 0.38  0 0 0 0.55 0" />
    </filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={8} />
      <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.05 0" />
    </filter>
    <radialGradient id="vignette" cx="0.5" cy="0.48" r="0.75">
      <stop offset="0.55" stopColor="#000" stopOpacity={0} />
      <stop offset="1" stopColor="#000" stopOpacity={0.62} />
    </radialGradient>
  </defs>
);
