import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

const AnimatedCounter: React.FC<{
  target: number;
  decimals?: number;
  unit: string;
  label: string;
  color: string;
  animDuration: number;
  startFrame: number;
}> = ({ target, decimals = 0, unit, label, color, animDuration, startFrame }) => {
  const frame = useCurrentFrame();
  const elapsed = Math.max(0, frame - startFrame);
  const value = interpolate(elapsed, [0, animDuration], [0, target], {
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: 18, color: "rgba(255,255,255,0.5)", marginBottom: 8, letterSpacing: 2, textTransform: "uppercase" }}>
        {label}
      </div>
      <div style={{ fontSize: 96, fontWeight: 700, color, lineHeight: 1 }}>
        {value.toFixed(decimals)}
        <span style={{ fontSize: 36, marginLeft: 8 }}>{unit}</span>
      </div>
    </div>
  );
};

// Neural spark lines
const NeuralSpark: React.FC<{ index: number }> = ({ index }) => {
  const frame = useCurrentFrame();
  const phase = (index * 37) % 60;
  const active = (frame + phase) % 45 < 8;
  const x1 = 10 + (index * 53) % 80;
  const x2 = x1 + 10 + (index * 29) % 30;
  const y = 20 + (index * 41) % 60;

  return (
    <line
      x1={`${x1}%`} y1={`${y}%`}
      x2={`${x2}%`} y2={`${y}%`}
      stroke="#00D4FF"
      strokeWidth={active ? 2 : 0.5}
      opacity={active ? 1 : 0.2}
    />
  );
};

export const SceneProblem: React.FC = () => {
  const frame = useCurrentFrame();

  const dividerOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });

  const mergeProgress = interpolate(frame, [280, 330], [0, 1], { extrapolateRight: "clamp" });

  const superOpacity = interpolate(frame, [330, 360], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#0A0E27" }}>

      {/* LEFT — Human Hand Side */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: `${50 - mergeProgress * 25}%`,
          height: "100%",
          background: "#E8EDF5",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 40,
          overflow: "hidden",
        }}
      >
        {/* Keyboard animation */}
        <div style={{ fontSize: 120 }}>⌨️</div>
        <div
          style={{
            width: 80,
            height: 80,
            background: mergeProgress > 0.5 ? "#FF3B3B" : "#6B7280",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 36,
            animation: "click 1s infinite",
          }}
        >
          👆
        </div>
        <AnimatedCounter
          target={300}
          unit="ms"
          label="Human Reaction"
          color="#374151"
          animDuration={180}
          startFrame={0}
        />
      </div>

      {/* RIGHT — Brain Signal Side */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: `${50 - mergeProgress * 25}%`,
          height: "100%",
          background: "#0A0E27",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 40,
          overflow: "hidden",
        }}
      >
        {/* Neural sparks */}
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          {Array.from({ length: 20 }, (_, i) => <NeuralSpark key={i} index={i} />)}
        </svg>

        <div style={{ fontSize: 120 }}>🧠</div>
        <AnimatedCounter
          target={0.05}
          decimals={2}
          unit="ms"
          label="Neural Signal"
          color="#00D4FF"
          animDuration={30}
          startFrame={0}
        />
      </div>

      {/* Divider line */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 0,
          width: 3,
          height: "100%",
          background: "#00D4FF",
          boxShadow: "0 0 15px #00D4FF",
          opacity: dividerOpacity,
          transform: `translateX(-50%) scaleX(${1 - mergeProgress})`,
          transformOrigin: "center",
        }}
      />

      {/* VO subtitles */}
      <div
        style={{
          position: "absolute",
          bottom: 50,
          left: "50%",
          transform: "translateX(-50%)",
          width: "80%",
          textAlign: "center",
          color: "rgba(255,255,255,0.8)",
          fontSize: 26,
          lineHeight: 1.6,
          opacity: interpolate(frame, [0, 30, 260, 285], [0, 1, 1, 0], { extrapolateRight: "clamp" }),
          background: "rgba(0,0,0,0.5)",
          padding: "12px 24px",
          borderRadius: 8,
        }}
      >
        Your brain moves at 0.05ms. Your keyboard at 300ms. That gap is 6,000 lost moments every hour.
      </div>

      {/* SUPER: bottleneck text */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: superOpacity,
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "#FFFFFF",
            textAlign: "center",
            textShadow: "0 0 40px rgba(0,212,255,0.6)",
          }}
        >
          Your hands are the bottleneck.
        </div>
      </div>
    </AbsoluteFill>
  );
};
