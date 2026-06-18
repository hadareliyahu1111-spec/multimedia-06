import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { ParticleField } from "../components/ParticleField";

const TABS = Array.from({ length: 47 }, (_, i) => `Tab ${i + 1}`);

const ErrorDialog: React.FC<{ x: number; y: number; visible: boolean }> = ({ x, y, visible }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      background: "#1e1e2e",
      border: "1px solid #FF3B3B",
      borderRadius: 8,
      padding: "12px 20px",
      color: "#FF3B3B",
      fontSize: 18,
      fontWeight: 600,
      opacity: visible ? 1 : 0,
      transition: "opacity 0.1s",
      zIndex: 10,
      boxShadow: "0 0 20px rgba(255,59,59,0.4)",
    }}
  >
    ⚠ ERROR: Unhandled exception
  </div>
);

export const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();

  const slackCount = Math.floor(128 + interpolate(frame, [0, 200], [0, 15], { extrapolateRight: "clamp" }));

  const monitorShake = frame > 180 ? Math.sin(frame * 0.8) * 3 : 0;

  const flashOpacity = interpolate(frame, [270, 285, 299], [0, 1, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulseProgress = interpolate(frame, [280, 299], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulseX = pulseProgress * 1920;

  return (
    <AbsoluteFill style={{ background: "#050816" }}>
      <ParticleField />

      {/* Monitor frame */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: `translate(-50%, -50%) rotate(${monitorShake}deg)`,
          width: 1100,
          height: 660,
          background: "#0d1117",
          border: "2px solid #21262d",
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 0 80px rgba(0,0,0,0.8)",
        }}
      >
        {/* Tab bar */}
        <div style={{ display: "flex", background: "#161b22", padding: "6px 8px", gap: 3, flexWrap: "wrap", height: 72, overflow: "hidden" }}>
          {TABS.slice(0, 18).map((t, i) => (
            <div
              key={i}
              style={{
                background: i === 0 ? "#1f2937" : "#0d1117",
                border: "1px solid #30363d",
                borderRadius: "4px 4px 0 0",
                padding: "4px 10px",
                fontSize: 11,
                color: i === 0 ? "#c9d1d9" : "#6e7681",
                whiteSpace: "nowrap",
                maxWidth: 90,
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {t}
            </div>
          ))}
          <div style={{ color: "#6e7681", fontSize: 12, padding: "4px 6px", alignSelf: "center" }}>
            +29 more
          </div>
        </div>

        {/* Code area */}
        <div style={{ padding: 24, fontFamily: "monospace", fontSize: 14, color: "#8b949e", lineHeight: 1.6 }}>
          <div style={{ color: "#ff7b72" }}>TypeError: Cannot read properties of undefined</div>
          <div style={{ color: "#79c0ff" }}>  at processRequest (index.js:847)</div>
          <div style={{ color: "#79c0ff" }}>  at async Handler.run (server.js:203)</div>
          <div style={{ marginTop: 16, color: "#8b949e" }}>{">"} compilation failed. 47 errors, 12 warnings</div>
        </div>

        {/* Slack notification */}
        <div
          style={{
            position: "absolute",
            bottom: 20,
            right: 20,
            background: "#4a154b",
            borderRadius: 8,
            padding: "10px 16px",
            color: "white",
            fontSize: 16,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span style={{ fontSize: 20 }}>💬</span>
          <span>Slack</span>
          <span
            style={{
              background: "#FF3B3B",
              borderRadius: 12,
              padding: "2px 8px",
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            {slackCount}
          </span>
        </div>
      </div>

      {/* Sweat detail */}
      {frame > 60 && (
        <div
          style={{
            position: "absolute",
            bottom: "28%",
            right: "27%",
            opacity: interpolate(frame, [60, 100], [0, 0.8], { extrapolateRight: "clamp" }),
          }}
        >
          {[{ x: 0, y: 0 }, { x: 20, y: 15 }, { x: -10, y: 25 }].map((drop, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: drop.x,
                top: drop.y + (frame - 60) * 0.3,
                width: 6,
                height: 10,
                background: "#00D4FF",
                borderRadius: "50% 50% 50% 50% / 30% 30% 70% 70%",
                opacity: 0.6,
              }}
            />
          ))}
        </div>
      )}

      {/* Error dialogs */}
      <ErrorDialog x={320} y={280} visible={frame > 120} />
      <ErrorDialog x={680} y={200} visible={frame > 180} />
      <ErrorDialog x={900} y={350} visible={frame > 210} />

      {/* VO text */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: "50%",
          transform: "translateX(-50%)",
          color: "rgba(255,255,255,0.7)",
          fontSize: 28,
          fontStyle: "italic",
          opacity: interpolate(frame, [140, 170, 250, 270], [0, 1, 1, 0], { extrapolateRight: "clamp" }),
        }}
      >
        "There has to be a faster way..."
      </div>

      {/* Flash to black */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#000",
          opacity: flashOpacity,
          pointerEvents: "none",
        }}
      />

      {/* Cyan pulse line */}
      {frame >= 280 && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            width: pulseX,
            height: 3,
            background: "linear-gradient(to right, transparent, #00D4FF, transparent)",
            boxShadow: "0 0 20px #00D4FF",
            transform: "translateY(-50%)",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
