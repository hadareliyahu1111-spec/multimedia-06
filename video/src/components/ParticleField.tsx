import React from "react";
import { useCurrentFrame } from "remotion";

interface Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  phase: number;
}

const PARTICLES: Particle[] = Array.from({ length: 80 }, (_, i) => ({
  x: (i * 137.508) % 100,
  y: (i * 97.3) % 100,
  size: 1 + (i % 3),
  speed: 0.003 + (i % 5) * 0.001,
  opacity: 0.15 + (i % 4) * 0.08,
  phase: (i * 43) % (Math.PI * 2),
}));

export const ParticleField: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <svg
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
    >
      {PARTICLES.map((p, i) => {
        const y = (p.y + frame * p.speed * 10) % 100;
        const drift = Math.sin(frame * p.speed + p.phase) * 0.5;
        return (
          <circle
            key={i}
            cx={p.x + drift}
            cy={y}
            r={p.size * 0.15}
            fill="#00D4FF"
            opacity={p.opacity}
          />
        );
      })}
    </svg>
  );
};
