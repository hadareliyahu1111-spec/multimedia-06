import React from "react";
import { AbsoluteFill, Sequence, Audio, staticFile, Easing, interpolate } from "remotion";
import { SceneHook } from "./scenes/SceneHook";
import { SceneProblem } from "./scenes/SceneProblem";
import { SceneSolution } from "./scenes/SceneSolution";
import { SceneFeatures } from "./scenes/SceneFeatures";
import { SceneCTA } from "./scenes/SceneCTA";
import { FRAMES_PER_BEAT, FRAMES_PER_BAR, FPS } from "./bpm";

// Scene boundaries — all multiples of FRAMES_PER_BAR (60) for BPM-locked cuts
const SCENES = {
  hook:     { from: 0,    duration: FRAMES_PER_BAR * 5  }, // 300  frames / 20 beats
  problem:  { from: 300,  duration: FRAMES_PER_BAR * 6  }, // 360  frames / 24 beats
  solution: { from: 660,  duration: FRAMES_PER_BAR * 8  }, // 480  frames / 32 beats
  features: { from: 1140, duration: FRAMES_PER_BAR * 7  }, // 420  frames / 28 beats
  cta:      { from: 1560, duration: FRAMES_PER_BAR * 4  }, // 240  frames / 16 beats
} as const;

// ── LAYER 1: Background music volume envelope (Suno track) ──────────────────
// Crisp UI easing (Easing.bezier per timing.md best-practice)
function musicVolume(frame: number): number {
  const ramps: [number, number, number, number][] = [
    [0,    30,   0.0,  0.35],  // fade-in over 1s
    [300,  360,  0.35, 0.45],  // lift at scene 2
    [660,  720,  0.45, 0.55],  // build for solution
    [1140, 1200, 0.55, 0.65],  // peak at features
    [1560, 1620, 0.65, 0.40],  // drop for CTA intimacy
    [1750, 1799, 0.40, 0.00],  // final fade-out
  ];
  for (const [s, e, from, to] of ramps) {
    if (frame >= s && frame <= e) {
      const t = interpolate(frame, [s, e], [0, 1], {
        easing: Easing.bezier(0.45, 0, 0.55, 1),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      return from + (to - from) * t;
    }
  }
  // Between ramps — hold the last defined level
  if (frame < 30)   return 0;
  if (frame < 300)  return 0.35;
  if (frame < 660)  return 0.45;
  if (frame < 1140) return 0.55;
  if (frame < 1560) return 0.65;
  if (frame < 1750) return 0.40;
  return 0;
}

// ── LAYER 2: Voiceover volume (full, with 0.5s soft entry) ──────────────────
function voVolume(sceneLocalFrame: number): number {
  return interpolate(sceneLocalFrame, [0, FPS * 0.5], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

// ── LAYER 3: SFX trigger helper ─────────────────────────────────────────────
// Each SFX plays within a 1-frame Sequence, volume fades quickly
const SFX_WHOOSH = "https://remotion.media/whoosh.wav";
const SFX_DING   = "https://remotion.media/ding.wav";
const SFX_SWITCH = "https://remotion.media/switch.wav";

const Sfx: React.FC<{ src: string; volume?: number }> = ({ src, volume = 0.7 }) => (
  <Audio src={src} volume={volume} />
);

export const NeuralSyncAd: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#0A0E27", fontFamily: "'Space Grotesk', sans-serif" }}>

      {/* ═══ LAYER 1 — Background music (Suno) ════════════════════════════ */}
      <Audio
        src={staticFile("audio/ambient_electronic.mp3")}
        volume={(f) => musicVolume(f)}
        startFrom={0}
      />

      {/* ═══ LAYER 2 — Voiceover per scene (Windows SAPI → MP3) ═══════════ */}
      {/* Scene 2 — Problem */}
      <Sequence from={SCENES.problem.from} durationInFrames={SCENES.problem.duration}>
        <Audio
          src={staticFile("audio/vo_scene2.mp3")}
          volume={(f) => voVolume(f)}
          startFrom={0}
        />
      </Sequence>

      {/* Scene 3 — Solution */}
      <Sequence from={SCENES.solution.from} durationInFrames={SCENES.solution.duration}>
        <Audio
          src={staticFile("audio/vo_scene3.mp3")}
          volume={(f) => voVolume(f)}
          startFrom={0}
        />
      </Sequence>

      {/* Scene 4 — Features */}
      <Sequence from={SCENES.features.from} durationInFrames={SCENES.features.duration}>
        <Audio
          src={staticFile("audio/vo_scene4.mp3")}
          volume={(f) => voVolume(f)}
          startFrom={0}
        />
      </Sequence>

      {/* Scene 5 — CTA */}
      <Sequence from={SCENES.cta.from} durationInFrames={SCENES.cta.duration}>
        <Audio
          src={staticFile("audio/vo_scene5.mp3")}
          volume={(f) => voVolume(f)}
          startFrom={0}
        />
      </Sequence>

      {/* ═══ LAYER 3 — SFX (remotion.media free library) ════════════════════ */}
      {/* Whoosh on each scene transition — BPM-locked to bar boundaries */}
      <Sequence from={SCENES.problem.from}  durationInFrames={2}><Sfx src={SFX_WHOOSH} volume={0.55} /></Sequence>
      <Sequence from={SCENES.solution.from} durationInFrames={2}><Sfx src={SFX_WHOOSH} volume={0.55} /></Sequence>
      <Sequence from={SCENES.features.from} durationInFrames={2}><Sfx src={SFX_WHOOSH} volume={0.55} /></Sequence>
      <Sequence from={SCENES.cta.from}      durationInFrames={2}><Sfx src={SFX_WHOOSH} volume={0.55} /></Sequence>

      {/* Ding when devices connect in Scene 3 (BPM bars 6-9) */}
      <Sequence from={660 + FRAMES_PER_BAR * 6} durationInFrames={2}><Sfx src={SFX_DING} volume={0.65} /></Sequence>
      <Sequence from={660 + FRAMES_PER_BAR * 7} durationInFrames={2}><Sfx src={SFX_DING} volume={0.65} /></Sequence>
      <Sequence from={660 + FRAMES_PER_BAR * 8} durationInFrames={2}><Sfx src={SFX_DING} volume={0.65} /></Sequence>
      <Sequence from={660 + FRAMES_PER_BAR * 9} durationInFrames={2}><Sfx src={SFX_DING} volume={0.65} /></Sequence>

      {/* Switch click when each feature card slides in (Scene 4 BPM-locked) */}
      <Sequence from={1140 + FRAMES_PER_BAR * 0} durationInFrames={2}><Sfx src={SFX_SWITCH} volume={0.5} /></Sequence>
      <Sequence from={1140 + FRAMES_PER_BAR * 2} durationInFrames={2}><Sfx src={SFX_SWITCH} volume={0.5} /></Sequence>
      <Sequence from={1140 + FRAMES_PER_BAR * 4} durationInFrames={2}><Sfx src={SFX_SWITCH} volume={0.5} /></Sequence>

      {/* ═══ Video scenes ════════════════════════════════════════════════════ */}
      <Sequence from={SCENES.hook.from}     durationInFrames={SCENES.hook.duration}>
        <SceneHook />
      </Sequence>
      <Sequence from={SCENES.problem.from}  durationInFrames={SCENES.problem.duration}>
        <SceneProblem />
      </Sequence>
      <Sequence from={SCENES.solution.from} durationInFrames={SCENES.solution.duration}>
        <SceneSolution />
      </Sequence>
      <Sequence from={SCENES.features.from} durationInFrames={SCENES.features.duration}>
        <SceneFeatures />
      </Sequence>
      <Sequence from={SCENES.cta.from}      durationInFrames={SCENES.cta.duration}>
        <SceneCTA />
      </Sequence>

    </AbsoluteFill>
  );
};
