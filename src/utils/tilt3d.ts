export interface TiltState {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
  isActive: boolean;
}

export const NEUTRAL_TILT_STATE: TiltState = {
  rotateX: 0,
  rotateY: 0,
  glareX: 50,
  glareY: 50,
  isActive: false,
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Computes bounded 3D perspective rotation and dynamic glare coordinates
 * from pointer coordinates inside a card bounding rect.
 */
export function computeTiltFromPointer(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxAngleDeg = 10
): TiltState {
  if (rect.width <= 0 || rect.height <= 0) {
    return NEUTRAL_TILT_STATE;
  }

  const ratioX = clamp((clientX - rect.left) / rect.width, 0, 1);
  const ratioY = clamp((clientY - rect.top) / rect.height, 0, 1);

  const rotateY = Number(((ratioX - 0.5) * 2 * maxAngleDeg).toFixed(2));
  const rotateX = Number(((0.5 - ratioY) * 2 * maxAngleDeg).toFixed(2));

  return {
    rotateX,
    rotateY,
    glareX: Number((ratioX * 100).toFixed(1)),
    glareY: Number((ratioY * 100).toFixed(1)),
    isActive: true,
  };
}
