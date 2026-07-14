export interface SpiralPose {
  x: number;
  y: number;
  z: number;
  rotateY: number;
  scale: number;
  depthFactor: number;
}

export interface SpiralPathConfig {
  count: number;
  index: number;
  autoAngle: number;
  heightSpan: number;
  rMax: number;
  rMin: number;
  totalTurns: number;
}

const TAU = Math.PI * 2;

/**
 * Funnel / tornado spiral: radius peaks at mid-height, tapers at top & bottom.
 * x = r·cos(θ), y = height, z = r·sin(θ)
 */
export function computeSpiralPose(config: SpiralPathConfig): SpiralPose {
  const { count, index, autoAngle, heightSpan, rMax, rMin, totalTurns } = config;
  const t = count <= 1 ? 0 : index / (count - 1);

  const theta = t * totalTurns * TAU + autoAngle;
  const funnel = Math.sin(Math.PI * t);
  const radius = rMin + (rMax - rMin) * funnel;
  const height = (t - 0.5) * heightSpan;

  const x = radius * Math.cos(theta);
  const z = radius * Math.sin(theta);

  const rotateY = (-theta * 180) / Math.PI + 90;
  const depthFactor = 1 - funnel * 0.65;
  const scale = 0.62 + funnel * 0.28 + (z / (rMax * 2.5) + 0.5) * 0.1;

  return {
    x,
    y: height,
    z,
    rotateY,
    scale: Math.min(1.15, Math.max(0.55, scale)),
    depthFactor,
  };
}

export function computeCardJitter(
  index: number,
  time: number,
  amplitude = 1
): { x: number; y: number; z: number } {
  const phase = index * 1.37;
  return {
    x: Math.sin(time * 0.8 + phase) * 4 * amplitude,
    y: Math.sin(time * 1.1 + phase * 0.7) * 6 * amplitude,
    z: Math.cos(time * 0.9 + phase * 1.1) * 3 * amplitude,
  };
}
