export const MIN_PARTICLES = 0;
export const MAX_PARTICLES_DESKTOP = 100;
export const MAX_PARTICLES_MOBILE = 50;
export const DEFAULT_PARTICLES = 50;
export const MOBILE_BREAKPOINT_QUERY = "(max-width: 767px)";

export const SPARKLES_COLOR_VAR = "--sparkles-color";
export const SPARKLES_COLORS = {
  dark: "#ffffff",
  light: "#3b82f6",
} as const;

/**
 * Clamps a particle count to the inclusive range [MIN_PARTICLES, max].
 */
export const clampParticleCount = (
  count: number,
  max: number = MAX_PARTICLES_DESKTOP,
): number => {
  if (!Number.isFinite(count)) {
    return Math.min(DEFAULT_PARTICLES, max);
  }
  return Math.min(max, Math.max(MIN_PARTICLES, Math.round(count)));
};
