import React from 'react';
import {Img, staticFile} from 'remotion';

/**
 * Hybrid backdrops: external PNG/WebP art can replace or sit above the SVG layers.
 * Register a file here when it exists in public/baile/fondos/. Until then the SVG layer is used.
 * Each plate is a full-frame 1080x1920 image (transparent where a layer is not needed).
 */
export type PlateLayer = 'far' | 'mid' | 'near';
export const PLATES: Partial<Record<string, Partial<Record<PlateLayer, string>>>> = {
  // street: {far: 'fondos/calle-far.webp', mid: 'fondos/calle-mid.webp', near: 'fondos/calle-near.webp'},
};

/** Renders the external plate for a scene layer, or the SVG fallback when none is registered. */
export const Plate: React.FC<{scene: string; layer: PlateLayer; fallback: React.ReactNode}> = ({scene, layer, fallback}) => {
  const file = PLATES[scene]?.[layer];
  if (!file) return <>{fallback}</>;
  return <Img src={staticFile(`baile/${file}`)} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}} />;
};
