/**
 * Grounded footwork for the salsa: each foot has a target per count (8-count basic, 120 BPM).
 * Feet only move while they step (with a small lift); when planted they stay put (no sliding).
 * Legs are solved with two-bone IK in the rig's own convention (thigh 128, shin 124, hips at ±30).
 */
import {clamp, ease} from '../../por-esos-ojos/core/anim';

const T = 128; // thigh length (rig)
const S = 124; // shin length (rig)
const R2D = 180 / Math.PI;
const D2R = Math.PI / 180;

/** Ankle x offset (px, + = toward the character's facing) per count 0..7. */
export const PATTERN = {
  leadFront: [0, 60, 60, 60, 0, 0, 0, 0],
  leadBack: [0, 0, 0, 0, 0, -50, -50, 0],
  followFront: [0, -60, -60, -60, 0, 0, 0, 0],
  followBack: [0, 0, 0, 0, 0, 50, 50, 0],
};

/** Ankle offset and lift for one foot at time `n` (in counts). */
export const footAt = (keys: number[], n: number) => {
  const c = ((n % 8) + 8) % 8;
  const i = Math.floor(c);
  const f = c - i;
  const a = keys[i];
  const b = keys[(i + 1) % 8];
  const e = ease(f);
  const moving = a !== b;
  return {x: a + (b - a) * e, lift: moving ? 16 * Math.sin(Math.PI * clamp(f)) : 0};
};

/**
 * Two-bone IK. Hip at (hx, hy), ankle at (ax, ay) in the rig's local space (y down, origin at the ground).
 * Returns [thigh, shin] in degrees using the rig's convention: knee = hip + thigh(a0); ankle = knee + shin(a0+a1).
 */
export const legAngles = (hx: number, hy: number, ax: number, ay: number): [number, number] => {
  const dx = ax - hx;
  const dy = ay - hy;
  const d = clamp(Math.hypot(dx, dy), 1, T + S - 0.5);
  const base = Math.atan2(dx, dy) * R2D;
  const alpha = Math.acos(clamp((T * T + d * d - S * S) / (2 * T * d), -1, 1)) * R2D;
  const a0 = base + alpha; // knee bends forward
  const kx = hx + Math.sin(a0 * D2R) * T;
  const ky = hy + Math.cos(a0 * D2R) * T;
  const phi = Math.atan2(ax - kx, ay - ky) * R2D;
  return [a0, phi - a0];
};

/** Both legs of one dancer for count `n`: front leg (hip +30) and back leg (hip -30). */
export const dancerLegs = (n: number, front: 'lead' | 'follow') => {
  const f = footAt(front === 'lead' ? PATTERN.leadFront : PATTERN.followFront, n);
  const b = footAt(front === 'lead' ? PATTERN.leadBack : PATTERN.followBack, n);
  const legF = legAngles(30, -264, f.x, -f.lift);
  const legB = legAngles(-30, -264, b.x, -b.lift);
  return {legF, legB};
};
