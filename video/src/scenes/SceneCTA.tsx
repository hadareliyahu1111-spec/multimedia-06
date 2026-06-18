import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { TypewriterText } from "../components/TypewriterText";
import { FRAMES_PER_BEAT, FRAMES_PER_BAR } from "../bpm";

// BPM-locked CTA timings (relative to scene start, which is frame 1560 globally)
// Logo: bar 1 (immediate) | "Think it.": bar 3 (frame 90) | "Do it.": bar 4+2 (frame 150) | URL: bar 6 (frame 180)
const TAGLINE_1_FRAME = FRAMES_PER_BAR * 3;                    // 90  — "Think it."
const TAGLINE_2_FRAME = FRAMES_PER_BAR * 4 + FRAMES_PER_BEAT * 2; // 150 — "Do it."
const URL_FRAME       = FRAMES_PER_BAR * 6;                    // 180 — URL

const Star: React.FC<{ x: number; y: number; size: number; twinklePhase: number }> = ({
  x, y, size, twinklePhase,
}) => {
  const frame = useCurrentFrame();
  const opacity = 0.3 + Math.abs(Math.sin(frame * 0.03 + twinklePhase)) * 0.7;
  return <circle cx={x} cy={y} r={size} fill="white" opacity={opacity} />;
};

const STARS = Array.from({ length: 200 }, (_, i) => ({
  x: (i * 967.3) % 1920,
  y: (i * 543.7) % 1080,
  size: 0.5 + (i % 3) * 0.5,
  twinklePhase: (i * 0.7) % (Math.PI * 2),
}));

export const SceneCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({ frame, fps, config: { damping: 18, stiffness: 70 }, from: 0.4, to: 1 });
  const logoOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });

  // Logo glow pulses in sync with BPM (one full cycle = one beat = 15 frames)
  const glowPulse = 0.4 + Math.abs(Math.sin((frame / FRAMES_PER_BEAT) * Math.PI)) * 0.6;

  const urlOpacity = interpolate(frame, [URL_FRAME, URL_FRAME + 30], [0, 1], { extrapolateRight: "clamp" });

  const fadeOut = interpolate(frame, [220, 240], [0, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at center, #0d1540 0%, #050A1A 50%, #000000 100%)",
      }}
    >
      {/* Starfield */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 1920 1080">
        {STARS.map((s, i) => <Star key={i} {...s} />)}
      </svg>

      {/* Logo */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "36%",
          transform: `translate(-50%, -50%) scale(${logoScale})`,
          opacity: logoOpacity,
          textAlign: "center",
        }}
      >
        {/* Logo icon */}
        <div
          style={{
            fontSize: 80,
            marginBottom: 16,
            filter: `drop-shadow(0 0 ${30 * glowPulse}px #00D4FF)`,
          }}
        >
          ◈
        </div>

        {/* Logo wordmark */}
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            color: "#FFFFFF",
            letterSpacing: 4,
            textShadow: `0 0 ${40 * glowPulse}px rgba(0,212,255,0.8)`,
          }}
        >
          NeuralSync Pro
        </div>

        {/* Tagline line */}
        <div
          style={{
            width: 300,
            height: 1,
            background: "linear-gradient(to right, transparent, #00D4FF, transparent)",
            margin: "24px auto",
            opacity: glowPulse,
          }}
        />
      </div>

      {/* "Think it." — enters on bar 3 downbeat */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "55%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
        }}
      >
        <TypewriterText
          text="Think it."
          startFrame={TAGLINE_1_FRAME}
          framesPerChar={2}
          style={{
            display: "block",
            fontSize: 88,
            fontWeight: 700,
            color: "#FFFFFF",
            letterSpacing: 2,
            textShadow: "0 0 30px rgba(255,255,255,0.3)",
          }}
        />
      </div>

      {/* "Do it." — enters on bar 4 beat 2 (1 bar + 2 beats after "Think it.") */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "68%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
        }}
      >
        <TypewriterText
          text="Do it."
          startFrame={TAGLINE_2_FRAME}
          framesPerChar={2}
          style={{
            display: "block",
            fontSize: 88,
            fontWeight: 700,
            color: "#00D4FF",
            letterSpacing: 2,
            textShadow: "0 0 40px rgba(0,212,255,0.6)",
          }}
        />
      </div>

      {/* VO subtitle */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: "50%",
          transform: "translateX(-50%)",
          color: "rgba(255,255,255,0.6)",
          fontSize: 24,
          textAlign: "center",
          fontStyle: "italic",
          opacity: interpolate(frame, [0, 30, 160, 190], [0, 1, 1, 0], { extrapolateRight: "clamp" }),
        }}
      >
        "The future doesn't wait for your hands."
      </div>

      {/* URL badge */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: "50%",
          transform: "translateX(-50%)",
          color: "rgba(255,255,255,0.65)",
          fontSize: 28,
          letterSpacing: 2,
          opacity: urlOpacity,
          borderBottom: "1px solid rgba(0,212,255,0.4)",
          paddingBottom: 4,
        }}
      >
        neuralsyncpro.com
      </div>
    </AbsoluteFill>
  );
};
