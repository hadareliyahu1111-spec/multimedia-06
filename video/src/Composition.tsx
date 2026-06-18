import React from "react";
import { AbsoluteFill, Sequence, Audio, staticFile } from "remotion";
import { SceneHook } from "./scenes/SceneHook";
import { SceneProblem } from "./scenes/SceneProblem";
import { SceneSolution } from "./scenes/SceneSolution";
import { SceneFeatures } from "./scenes/SceneFeatures";
import { SceneCTA } from "./scenes/SceneCTA";
import { FRAMES_PER_BEAT, FRAMES_PER_BAR } from "./bpm";

// All scene boundaries are multiples of FRAMES_PER_BAR for tight visual-audio lock
const SCENES = {
  hook:     { from: 0,    duration: FRAMES_PER_BAR * 5   }, // 300  frames = 20 beats
  problem:  { from: 300,  duration: FRAMES_PER_BAR * 6   }, // 360  frames = 24 beats
  solution: { from: 660,  duration: FRAMES_PER_BAR * 8   }, // 480  frames = 32 beats
  features: { from: 1140, duration: FRAMES_PER_BAR * 7   }, // 420  frames = 28 beats
  cta:      { from: 1560, duration: FRAMES_PER_BAR * 4   }, // 240  frames = 16 beats
} as const;

// Audio volume envelope: soft intro → full → gentle fade at CTA
const AUDIO_VOLUME_KEYFRAMES = [
  { frame: 0,    volume: 0.0 },
  { frame: 30,   volume: 0.35 }, // fade in over 1 second
  { frame: 300,  volume: 0.45 }, // slight lift at scene 2
  { frame: 660,  volume: 0.55 }, // build during solution reveal
  { frame: 1140, volume: 0.65 }, // peak at features
  { frame: 1560, volume: 0.40 }, // drop for CTA voiceover intimacy
  { frame: 1750, volume: 0.15 }, // fade out final 50 frames
  { frame: 1799, volume: 0.0  },
];

function getVolume(frame: number): number {
  for (let i = 0; i < AUDIO_VOLUME_KEYFRAMES.length - 1; i++) {
    const a = AUDIO_VOLUME_KEYFRAMES[i];
    const b = AUDIO_VOLUME_KEYFRAMES[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const t = (frame - a.frame) / (b.frame - a.frame);
      return a.volume + (b.volume - a.volume) * t;
    }
  }
  return 0;
}

export const NeuralSyncAd: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#0A0E27", fontFamily: "'Space Grotesk', sans-serif" }}>
      {/* BPM-synced background music from Suno */}
      <Audio
        src={staticFile("audio/ambient_electronic.mp3")}
        volume={(frame) => getVolume(frame)}
        startFrom={0}
      />

      <Sequence from={SCENES.hook.from} durationInFrames={SCENES.hook.duration}>
        <SceneHook />
      </Sequence>

      <Sequence from={SCENES.problem.from} durationInFrames={SCENES.problem.duration}>
        <SceneProblem />
      </Sequence>

      <Sequence from={SCENES.solution.from} durationInFrames={SCENES.solution.duration}>
        <SceneSolution />
      </Sequence>

      <Sequence from={SCENES.features.from} durationInFrames={SCENES.features.duration}>
        <SceneFeatures />
      </Sequence>

      <Sequence from={SCENES.cta.from} durationInFrames={SCENES.cta.duration}>
        <SceneCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
