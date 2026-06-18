import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { FeatureCard } from "../components/FeatureCard";
import { FRAMES_PER_BAR } from "../bpm";

// BPM-aligned slide-ins: each card enters on a 2-bar boundary (every 8 beats = 120 frames)
const CARD_1_BEAT = 0;                      // bar 1 — immediate
const CARD_2_BEAT = FRAMES_PER_BAR * 2;    // bar 3 — frame 120
const CARD_3_BEAT = FRAMES_PER_BAR * 4;    // bar 5 — frame 240

export const SceneFeatures: React.FC = () => {
  const frame = useCurrentFrame();

  // Beat pulse: 1.0 on the downbeat, decays to 0 before next beat
  const beatPulse = 1 - ((frame % FRAMES_PER_BAR) / FRAMES_PER_BAR);

  const bgOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #05080F 0%, #0A0E27 50%, #05080F 100%)",
        opacity: bgOpacity,
      }}
    >
      {/* Section header — fades in on beat 1 */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
          opacity: interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        <div
          style={{
            fontSize: 16,
            letterSpacing: 4,
            color: "#00D4FF",
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          Why NeuralSync Pro
        </div>
        <div
          style={{
            width: 60 + beatPulse * 20,
            height: 2,
            background: "#00D4FF",
            margin: "0 auto",
            boxShadow: `0 0 ${8 * beatPulse}px #00D4FF`,
          }}
        />
      </div>

      {/* Feature cards — BPM-locked slide-ins */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -45%)",
          display: "flex",
          gap: 40,
          alignItems: "stretch",
        }}
      >
        <FeatureCard
          icon="⚡"
          headline="50ms Response"
          body="Sub-thought latency. Faster than a blink."
          slideInFrame={CARD_1_BEAT}
          glowColor="#00D4FF"
        />
        <FeatureCard
          icon="🎯"
          headline="99.7% Precision"
          body="Intent recognition that knows exactly what you mean."
          slideInFrame={CARD_2_BEAT}
          glowColor="#FFFFFF"
        />
        <FeatureCard
          icon="∞"
          headline="Universal Access"
          body="Works with any OS. Works with any body."
          slideInFrame={CARD_3_BEAT}
          glowColor="#00D4FF"
        />
      </div>

      {/* VO subtitle */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: "50%",
          transform: "translateX(-50%)",
          color: "rgba(255,255,255,0.65)",
          fontSize: 24,
          textAlign: "center",
          maxWidth: 900,
          lineHeight: 1.6,
          opacity: interpolate(frame, [0, 40, 380, 420], [0, 1, 1, 0], { extrapolateRight: "clamp" }),
        }}
      >
        50ms. 99.7% accuracy. Built for every human on earth.
      </div>

      {/* Subtle grid lines for depth */}
      <svg
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04 }}
        viewBox="0 0 1920 1080"
      >
        {Array.from({ length: 20 }, (_, i) => (
          <line key={`v${i}`} x1={i * 96} y1={0} x2={i * 96} y2={1080} stroke="#00D4FF" strokeWidth={1} />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <line key={`h${i}`} x1={0} y1={i * 90} x2={1920} y2={i * 90} stroke="#00D4FF" strokeWidth={1} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
