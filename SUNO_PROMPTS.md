# Suno AI — Audio Generation Prompts

**Project:** NeuralSync Pro Launch Video  
**Group:** biu-he01 | **Assignment:** 06

---

## Track 1 — Background Music (Ambient Electronic)

**Target:** 60-second loop, 120 BPM, for the full video

**Suno Prompt:**
```
[Intro]
Cinematic ambient electronic, 120 BPM, ethereal synth pads, subtle pulse,
deep sub-bass drone, futuristic corporate feel, no lyrics,
blue-toned emotional atmosphere, builds slowly in intensity

[Verse - 0:10]
Add arpeggiated synth melody in E minor, soft hi-hats at 120 BPM,
layered atmospheric pads, gentle tension rising,
reminiscent of Hans Zimmer meets Imogen Heap

[Build - 0:22]
Crescendo begins, deeper bass kick enters, string synth swells,
metallic percussion hits every 4 bars, emotional peak approaching

[Chorus - 0:38]
Full orchestral electronic explosion, powerful but controlled,
triumphant without being aggressive, corporate innovation feel,
driving rhythm, all elements combined at full intensity

[Outro - 0:52]
Gradual fade, return to sparse synth pads, single sustained note held,
fades to silence at exactly 60 seconds

Style: Ambient Electronic, Cinematic, Corporate Innovation
Mood: Inspiring, Futuristic, Empowering, Emotional
Tempo: 120 BPM
Key: E minor → G major (resolution at 0:52)
Duration: exactly 60 seconds
No vocals, instrumental only
Reference artists: Hans Zimmer, M83, Daft Punk (Tron Legacy era)
```

---

## Track 2 — Voiceover Script (for TTS / Voice Actor)

**Target:** Synced to video scenes, calm authoritative male voice, slight reverb

**BPM sync:**  
- 120 BPM = 0.5 seconds per beat = each sentence lands on a 2-bar boundary

**Script with timing marks:**

```
[0:00 – 0:10 — Scene 1: Hook — NO VO, music only]

[0:10 – 0:22 — Scene 2: Problem]
(Measured, thoughtful)
"The human brain generates an intention... in fifty microseconds.
Your keyboard responds... in three hundred milliseconds.
That gap? Six thousand lost moments. Every hour."

[0:22 – 0:38 — Scene 3: Solution]
(Slight awe, building excitement)
"NeuralSync Pro reads your neural intent...
in under fifty milliseconds.
No keyboard. No mouse. No voice commands.
You think it. It happens."

[0:38 – 0:52 — Scene 4: Features]
(Confident, proud)
"Fifty milliseconds.
Ninety-nine point seven percent accuracy.
And built from day one... for every human on earth."

[0:52 – 1:00 — Scene 5: CTA]
(Quieter, intimate, almost a whisper)
"The future... doesn't wait for your hands."
```

**TTS Generation Prompt (for ElevenLabs / Suno / Play.ht):**
```
Voice style: Deep, calm, authoritative male, slight British or neutral accent
Pace: 70% of normal speed — deliberate pauses between phrases
Emotion: Quiet wonder, confidence, slight reverence
Processing: Add 15% reverb (medium room), subtle compression
EQ: Boost 2-4kHz presence, cut 200Hz muddiness
Output: 44.1kHz WAV, mono
```

---

## Track 3 — Neural Ping SFX (Scene 3 — Device connections)

**Target:** 4 short pings at frames 840, 900, 960, 1020

**Suno Prompt:**
```
Very short sound effect (0.3 seconds), clean electronic ping,
ascending minor 3rd interval, electric neural feel,
cyberpunk UI sound, like a synapse firing
Pitch: C5 → Eb5, sine wave with fast attack, slow decay
No reverb, tight and precise
```

**Alternative — Web Audio API generation (programmatic):**
```javascript
// Generate neural ping in browser (no external dependency)
const ctx = new AudioContext();
const osc = ctx.createOscillator();
const gain = ctx.createGain();
osc.connect(gain);
gain.connect(ctx.destination);
osc.frequency.setValueAtTime(523, ctx.currentTime);          // C5
osc.frequency.exponentialRampToValueAtTime(622, ctx.currentTime + 0.15); // Eb5
gain.gain.setValueAtTime(0.8, ctx.currentTime);
gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
osc.start();
osc.stop(ctx.currentTime + 0.3);
```

---

## Track 4 — Transition Whoosh SFX

**Suno Prompt:**
```
Short cinematic whoosh sound effect, 0.5 seconds,
high-frequency air movement, modern tech brand transition,
similar to Apple Keynote slide transitions but more futuristic,
descending pitch sweep from 4kHz to 800Hz
Stereo wide, slight white noise component
```

---

## Music BPM Sync Chart

| Scene | Time | Frame | Beat # (at 120 BPM) | Musical Moment |
|---|---|---|---|---|
| Hook | 0:00 | 0 | 1 | Intro pad enters |
| Problem | 0:10 | 300 | 21 | Melody begins |
| Solution | 0:22 | 660 | 45 | Build starts |
| Features | 0:38 | 1140 | 77 | Full peak |
| CTA | 0:52 | 1560 | 105 | Resolution + fade |
| End | 1:00 | 1800 | 121 | Silence |

**Frame-to-beat formula:** `beat = frame / (fps / (BPM / 60))` = `frame / (30 / 2)` = `frame / 15`
