import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { NeuralWave } from "../components/NeuralWave";
import { FRAMES_PER_BEAT, FRAMES_PER_BAR } from "../bpm";

// BPM-locked timings for this scene (relative to scene start)
// Neural waves pulse every 2 beats; devices light up on 4-bar boundaries
const WAVE_START     = FRAMES_PER_BAR * 3;          // bar 3  → frame 90
const DEVICE_1_FRAME = FRAMES_PER_BAR * 6;          // bar 7  → frame 180
const DEVICE_2_FRAME = FRAMES_PER_BAR * 7;          // bar 8  → frame 240 (adjusted +60)
const DEVICE_3_FRAME = FRAMES_PER_BAR * 8;          // bar 9  → frame 300 (adjusted +60)
const DEVICE_4_FRAME = FRAMES_PER_BAR * 9;          // bar 10 → frame 360 (adjusted +60)
const THOUGHT_1_FRAME = FRAMES_PER_BAR * 13 + FRAMES_PER_BEAT * 1; // ~frame 415
const THOUGHT_2_FRAME = FRAMES_PER_BAR * 14 + FRAMES_PER_BEAT * 2; // ~frame 450

interface DeviceBadgeProps {
  icon: string;
  label: string;
  x: string;
  y: string;
  lightOnFrame: number;
}

const DeviceBadge: React.FC<DeviceBadgeProps> = ({ icon, label, x, y, lightOnFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = Math.max(0, frame - lightOnFrame);

  const scale = spring({ frame: elapsed, fps, config: { damping: 12, stiffness: 120 }, from: 0.5, to: 1 });
  const opacity = interpolate(elapsed, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const glow = interpolate(elapsed, [0, 20, 60], [0, 1, 0.3], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
      }}
    >
      <div
        style={{
          fontSize: 64,
          filter: `drop-shadow(0 0 ${20 * glow}px #00D4FF)`,
        }}
      >
        {icon}
      </div>
      <div
        style={{
          color: "#00D4FF",
          fontSize: 18,
          fontWeight: 600,
          opacity: glow,
          letterSpacing: 1,
        }}
      >
        ✓ CONNECTED
      </div>
      <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>{label}</div>
    </div>
  );
};

export const SceneSolution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headbandScale = spring({ frame, fps, config: { damping: 15, stiffness: 80 }, from: 0, to: 1 });
  const headbandRotate = interpolate(frame, [0, 180], [0, 360], { extrapolateRight: "clamp" });

  const thoughtOpacity1 = interpolate(frame, [400, 420], [0, 1], { extrapolateRight: "clamp" });
  const thoughtOpacity2 = interpolate(frame, [440, 460], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at center, #0d1b3e 0%, #0A0E27 60%, #050816 100%)",
      }}
    >
      {/* Neural waves pulse on BPM-locked intervals */}
      <NeuralWave cx={960} cy={540} maxRadius={700} waveCount={6} startFrame={WAVE_START} />

      {/* NeuralSync Pro Headband — CSS 3D model */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: `translate(-50%, -50%) scale(${headbandScale})`,
          width: 320,
          height: 160,
        }}
      >
        {/* Outer arc */}
        <svg viewBox="0 0 320 160" width={320} height={160}>
          <defs>
            <linearGradient id="bandGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1A1A2E" />
              <stop offset="50%" stopColor="#2D2D5E" />
              <stop offset="100%" stopColor="#1A1A2E" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Band body */}
          <path
            d="M 20 140 Q 160 10 300 140"
            fill="none"
            stroke="url(#bandGrad)"
            strokeWidth={28}
            strokeLinecap="round"
          />
          {/* Cyan LED stripe */}
          <path
            d="M 20 140 Q 160 10 300 140"
            fill="none"
            stroke="#00D4FF"
            strokeWidth={3}
            strokeLinecap="round"
            filter="url(#glow)"
            opacity={0.6 + Math.sin(frame * 0.08) * 0.4}
          />
          {/* Center sensor pod */}
          <ellipse cx={160} cy={62} rx={22} ry={14} fill="#00D4FF" opacity={0.9} filter="url(#glow)" />
          <text x={160} y={67} textAnchor="middle" fill="#0A0E27" fontSize={10} fontWeight={700}>NS</text>
        </svg>

        {/* Product label */}
        <div
          style={{
            position: "absolute",
            bottom: -50,
            left: "50%",
            transform: "translateX(-50%)",
            color: "#FFFFFF",
            fontSize: 28,
            fontWeight: 700,
            whiteSpace: "nowrap",
            letterSpacing: 2,
            opacity: interpolate(frame, [30, 60], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          NeuralSync Pro
        </div>
      </div>

      {/* Connected devices — each lights up on a 1-bar beat boundary */}
      <DeviceBadge icon="📱" label="Smartphone" x="22%" y="50%" lightOnFrame={DEVICE_1_FRAME} />
      <DeviceBadge icon="💻" label="Laptop" x="78%" y="50%" lightOnFrame={DEVICE_2_FRAME} />
      <DeviceBadge icon="🥽" label="AR Glasses" x="50%" y="20%" lightOnFrame={DEVICE_3_FRAME} />
      <DeviceBadge icon="🏠" label="Smart Home" x="50%" y="82%" lightOnFrame={DEVICE_4_FRAME} />

      {/* Thought demo — appears on BPM-aligned beat */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: "50%",
          transform: "translateX(-50%)",
          background: "rgba(0,212,255,0.1)",
          border: "1px solid rgba(0,212,255,0.4)",
          borderRadius: 12,
          padding: "16px 32px",
          display: "flex",
          flexDirection: "column",
          gap: 10,
          opacity: thoughtOpacity1,
        }}
      >
        <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, letterSpacing: 2 }}>NEURAL INTENT DETECTED</div>
        <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
          <span style={{ color: "#00D4FF", fontSize: 22, fontWeight: 700 }}>💭 "COMPILE"</span>
          <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 18 }}>→</span>
          <span style={{ color: "#FFFFFF", fontFamily: "monospace", fontSize: 18, opacity: thoughtOpacity2 }}>
            ✓ Build started in 48ms
          </span>
        </div>
      </div>

      {/* Subtitle VO */}
      <div
        style={{
          position: "absolute",
          top: 40,
          left: "50%",
          transform: "translateX(-50%)",
          color: "rgba(255,255,255,0.7)",
          fontSize: 24,
          textAlign: "center",
          maxWidth: 900,
          lineHeight: 1.6,
          opacity: interpolate(frame, [0, 30, 350, 400], [0, 1, 1, 0], { extrapolateRight: "clamp" }),
        }}
      >
        NeuralSync Pro reads your neural intent in under 50ms. No keyboard. No mouse. No voice.
      </div>
    </AbsoluteFill>
  );
};
