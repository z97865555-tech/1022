"use client";

import { useId } from "react";

interface StarSpec {
  x: number;
  y: number;
  size: number;
  rotate: number;
  opacity: number;
}

export const envelopeStarField: StarSpec[] = [
  { x: 28, y: 24, size: 7, rotate: -12, opacity: 0.55 },
  { x: 58, y: 42, size: 5.5, rotate: 18, opacity: 0.48 },
  { x: 92, y: 18, size: 8, rotate: -8, opacity: 0.52 },
  { x: 124, y: 36, size: 5, rotate: 22, opacity: 0.46 },
  { x: 158, y: 52, size: 6.5, rotate: -15, opacity: 0.5 },
  { x: 188, y: 22, size: 7.5, rotate: 10, opacity: 0.44 },
  { x: 222, y: 44, size: 5.5, rotate: -20, opacity: 0.48 },
  { x: 256, y: 16, size: 8.5, rotate: 6, opacity: 0.42 },
  { x: 292, y: 38, size: 6, rotate: -10, opacity: 0.5 },
  { x: 328, y: 54, size: 5, rotate: 14, opacity: 0.45 },
  { x: 362, y: 26, size: 7, rotate: -6, opacity: 0.47 },
  { x: 398, y: 42, size: 6.5, rotate: 16, opacity: 0.43 },
  { x: 72, y: 68, size: 5.5, rotate: -18, opacity: 0.5 },
  { x: 142, y: 74, size: 6, rotate: 8, opacity: 0.46 },
  { x: 214, y: 66, size: 7, rotate: -12, opacity: 0.48 },
  { x: 286, y: 78, size: 5, rotate: 20, opacity: 0.44 },
  { x: 356, y: 70, size: 6.5, rotate: -8, opacity: 0.47 },
];

const STAR_PATH =
  "M0,-1 L0.24,-0.31 L0.95,-0.31 L0.38,0.12 L0.62,0.81 L0,0.42 L-0.62,0.81 L-0.38,0.12 L-0.95,-0.31 L-0.24,-0.31 Z";

interface EnvelopeStarsProps {
  className?: string;
  viewBox?: string;
  stars?: StarSpec[];
}

export function EnvelopeStars({
  className = "",
  viewBox = "0 0 440 110",
  stars = envelopeStarField,
}: EnvelopeStarsProps) {
  const gradientId = useId();

  return (
    <svg className={className} viewBox={viewBox} aria-hidden>
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8E7FA8" />
          <stop offset="45%" stopColor="#B8AEC9" />
          <stop offset="100%" stopColor="#6E6478" />
        </linearGradient>
      </defs>
      {stars.map((star, index) => (
        <path
          key={index}
          d={STAR_PATH}
          fill={`url(#${gradientId})`}
          opacity={star.opacity}
          transform={`translate(${star.x} ${star.y}) rotate(${star.rotate}) scale(${star.size})`}
        />
      ))}
    </svg>
  );
}
