import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";

interface FeatureCardProps {
  icon: string;
  headline: string;
  body: string;
  slideInFrame: number;
  glowColor?: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  headline,
  body,
  slideInFrame,
  glowColor = "#00D4FF",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = Math.max(0, frame - slideInFrame);

  const translateX = spring({
    frame: elapsed,
    fps,
    config: { damping: 15, stiffness: 100, mass: 0.8 },
    from: 120,
    to: 0,
  });

  const opacity = interpolate(elapsed, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  const glowIntensity = interpolate(
    elapsed,
    [60, 90, 120],
    [0, 1, 0.3],
    { extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        transform: `translateX(${translateX}px)`,
        opacity,
        background: "#111827",
        border: `1px solid rgba(0, 212, 255, 0.3)`,
        borderRadius: 16,
        padding: "40px 32px",
        width: 460,
        boxShadow: `0 0 ${30 * glowIntensity}px ${glowColor}`,
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <div style={{ fontSize: 56 }}>{icon}</div>
      <div
        style={{
          fontSize: 36,
          fontWeight: 700,
          color: "#FFFFFF",
          lineHeight: 1.2,
        }}
      >
        {headline}
      </div>
      <div
        style={{
          fontSize: 22,
          color: "rgba(255,255,255,0.65)",
          lineHeight: 1.5,
        }}
      >
        {body}
      </div>
    </div>
  );
};
