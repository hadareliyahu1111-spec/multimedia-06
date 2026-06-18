import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface NeuralWaveProps {
  cx: number;
  cy: number;
  maxRadius?: number;
  waveCount?: number;
  color?: string;
  startFrame?: number;
}

export const NeuralWave: React.FC<NeuralWaveProps> = ({
  cx,
  cy,
  maxRadius = 700,
  waveCount = 5,
  color = "#00D4FF",
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const elapsed = Math.max(0, frame - startFrame);

  return (
    <svg
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      viewBox="0 0 1920 1080"
    >
      {Array.from({ length: waveCount }, (_, i) => {
        const waveOffset = (i / waveCount) * 120;
        const localFrame = Math.max(0, elapsed - waveOffset);
        const radius = interpolate(localFrame, [0, 150], [0, maxRadius], {
          extrapolateRight: "clamp",
        });
        const opacity = interpolate(localFrame, [0, 60, 150], [0.8, 0.4, 0], {
          extrapolateRight: "clamp",
        });

        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={2}
            opacity={opacity}
          />
        );
      })}
    </svg>
  );
};
