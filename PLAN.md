# PLAN — Implementation Architecture

**Group:** biu-he01 | **Assignment:** 06

---

## Phase 1 — Planning & Script (Step 1-2)

1. Write `PRD.md` — product, audience, message ✅
2. Write `PLAN.md` — architecture decisions ✅
3. Write `TODO.md` — task checklist ✅
4. Write `script.fountain` — full cinematic script in Fountain format
5. Write `scene_spec.json` — rigid JSON contract for Remotion scenes

## Phase 2 — Remotion Project Scaffold (Step 3)

```
video/
├── package.json          ← Remotion + React dependencies
├── tsconfig.json
├── remotion.config.ts    ← FPS, width, height, output settings
└── src/
    ├── index.ts          ← entry point
    ├── Root.tsx          ← registers all compositions
    ├── Composition.tsx   ← master 60-second composition
    ├── scenes/
    │   ├── SceneHook.tsx       (frames 0-299)
    │   ├── SceneProblem.tsx    (frames 300-659)
    │   ├── SceneSolution.tsx   (frames 660-1139)
    │   ├── SceneFeatures.tsx   (frames 1140-1559)
    │   └── SceneCTA.tsx        (frames 1560-1799)
    └── components/
        ├── NeuralWave.tsx      ← SVG animated waveform
        ├── TypewriterText.tsx  ← character-by-character reveal
        ├── ParticleField.tsx   ← floating particle background
        ├── FeatureCard.tsx     ← animated feature tile
        └── AudioTrack.tsx      ← multi-layer audio composition
```

## Phase 3 — Scene Implementation (Step 4)

### Scene 1 — Hook (frames 0–299, 10s)
- Background: dark particles slowly drifting
- Foreground: split screen — chaotic desktop (browser tabs, Slack pings, error dialogs)
- Sweat-drops animation on avatar silhouette
- Sudden cut to black → NeuralSync logo blinks in

### Scene 2 — Problem (frames 300–659, 12s)
- Split screen comparison
- LEFT: human hand clicking at ~300ms latency (slow counter)
- RIGHT: brain signal waveform at 0.05ms (fast counter)
- Caption: "Your brain moves at the speed of thought. Your hands don't."

### Scene 3 — Solution (frames 660–1139, 16s)
- NeuralSync headband model (CSS 3D transform) floats in
- Neural waveform radiates outward (SVG path animation)
- Connected devices (phone, laptop, AR glasses) light up sequentially
- Voiceover: "NeuralSync Pro reads your intent in under 50 milliseconds."

### Scene 4 — Features (frames 1140–1559, 14s)
- 3 cards slide in staggered (200ms apart):
  - ⚡ "50ms Response" — sub-thought latency
  - 🎯 "99.7% Precision" — intent recognition accuracy
  - ♿ "Universal Access" — works with any OS, any disability
- Each card: icon + headline + one-line description

### Scene 5 — CTA (frames 1560–1799, 8s)
- Full bleed gradient background (blue → black)
- NeuralSync logo scales up with glow
- "Think it. Do it." fades in letter by letter
- "neuralsyncpro.com" appears bottom center
- Pulse animation on the logo

## Phase 4 — Audio Stack

| Layer | Source | Volume |
|---|---|---|
| Background music | royalty-free ambient electronic | 40% |
| Voiceover | Web Speech API TTS (generated text) | 100% |
| UI SFX (scene transitions) | programmatic tone via AudioContext | 70% |
| Neural-ping SFX (solution scene) | synthesized blip | 80% |

## Phase 5 — Render & Export

```bash
cd video
npm install
npx remotion render src/index.ts NeuralSyncAd output/neuralsync_ad.mp4
```

## Architecture Decision Log

| Decision | Chosen | Rationale |
|---|---|---|
| Video framework | Remotion v4 | React-native, declarative, reproducible |
| Animation | CSS + Remotion `interpolate` | No canvas complexity, easy keyframes |
| Audio | Remotion `<Audio>` component | Frame-accurate sync |
| Styling | Inline styles + CSS vars | Zero build-tool overhead in Remotion |
| Type | TypeScript strict | Assignment reproducibility requirement |
