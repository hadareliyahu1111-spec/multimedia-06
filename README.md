# עבודה 06 — NeuralSync Pro Launch Video

**קבוצה:** biu-he01  
**מטלה:** 06 — ארכיטקטורת מולטימדיה מונחית Vibe Coding  
**תאריך:** 2026-06-18  
**מוצר:** NeuralSync Pro — ממשק מוח-מחשב לא-פולשני

---

## תקציר

סרטון הסברה יצירתי של 60 שניות המציג את **NeuralSync Pro** — מכשיר BCI (Brain-Computer Interface) עתידני המאפשר שליטה בכל מכשיר דיגיטלי באמצעות מחשבה בלבד. הסרטון הופק לפי מתודולוגיית **Vibe Coding Playbook** תוך שימוש ב-React/Remotion לעיבוד וידאו.

---

## מבנה הפרויקט

```
עבודה 6/
├── PRD.md                    ← מסמך דרישות מוצר (קהל יעד, מסר, מבנה)
├── PLAN.md                   ← ארכיטקטורה טכנית ותהליך פיתוח
├── TODO.md                   ← רשימת משימות עם מעקב
├── script.fountain           ← תסריט מלא בפורמט Fountain תקני
├── scene_spec.json           ← חוזה JSON קשיח — מקור האמת היחיד
├── SUNO_PROMPTS.md           ← פרומפטים ליצירת מוזיקה וקריינות ב-Suno/ElevenLabs
├── TRANSPARENCY_REPORT.md   ← דוח שקיפות: מודל, טוקנים, עלות
├── output/                   ← תיקיית פלט (neuralsync_ad.mp4 נוצר כאן)
└── video/                    ← פרויקט Remotion
    ├── package.json
    ├── tsconfig.json
    ├── remotion.config.ts
    ├── public/audio/         ← קבצי MP3 (מייצרים עם פרומפטי Suno)
    └── src/
        ├── index.ts
        ├── Root.tsx
        ├── Composition.tsx   ← ציר זמן ראשי (1800 פריימים)
        ├── scenes/
        │   ├── SceneHook.tsx       (פריימים 0-299,    10 שניות)
        │   ├── SceneProblem.tsx    (פריימים 300-659,  12 שניות)
        │   ├── SceneSolution.tsx   (פריימים 660-1139, 16 שניות)
        │   ├── SceneFeatures.tsx   (פריימים 1140-1559,14 שניות)
        │   └── SceneCTA.tsx        (פריימים 1560-1799, 8 שניות)
        └── components/
            ├── NeuralWave.tsx      ← גלי SVG אנימציה
            ├── TypewriterText.tsx  ← טקסט מסוג typewriter
            ├── ParticleField.tsx   ← שדה חלקיקים רקע
            └── FeatureCard.tsx     ← כרטיסי פיצ'רים עם spring animation
```

---

## מבנה הסרטון

| סצנה | זמן | פריימים | תיאור | רגש |
|---|---|---|---|---|
| 1 — Hook | 0:00–0:10 | 0–299 | מפתח טובע בלשוניות, זיעה על פרק היד, דיאלוגי שגיאה | מצוקה → סקרנות |
| 2 — Problem | 0:10–0:22 | 300–659 | מסך מפוצל: יד אנושית 300ms vs. אות עצבי 0.05ms | תסכול → תובנה |
| 3 — Solution | 0:22–0:38 | 660–1139 | גילוי רצועת NeuralSync, גלי עצב, מכשירים מתחברים | פלא → התרגשות |
| 4 — Features | 0:38–0:52 | 1140–1559 | 3 כרטיסי פיצ'רים: מהירות / דיוק / נגישות | אמון → רצון |
| 5 — CTA | 0:52–1:00 | 1560–1799 | לוגו, "Think it. Do it.", כתובת אתר | פעולה |

---

## מפרט טכני

| פרמטר | ערך |
|---|---|
| Framework | Remotion v4.0.250 |
| Language | TypeScript (strict mode) |
| Resolution | 1920×1080 (16:9 Full HD) |
| Frame Rate | 30 fps |
| Duration | 1800 frames = exactly 60 seconds |
| React | 18.3.1 |
| Animation | Remotion `interpolate()` + `spring()` |
| Styling | Inline styles + CSS variables |

---

## פלטת צבעים

| שם | HEX | שימוש |
|---|---|---|
| Deep Space | `#0A0E27` | רקע ראשי |
| Electric Cyan | `#00D4FF` | אקצנט, גלים, LED |
| White | `#FFFFFF` | טקסט ראשי |
| Dark Card | `#111827` | כרטיסי פיצ'רים |
| Danger Red | `#FF3B3B` | הודעות שגיאה (סצנה 1) |

---

## הוראות הרצה — Reproducibility Guide

### דרישות מוקדמות
- Node.js ≥ 18
- npm ≥ 9

### שלב 1 — התקנת תלויות
```bash
cd video
npm install
```

### שלב 2 — פתיחת Remotion Studio (Preview)
```bash
npm run start
# פתח http://localhost:3000 בדפדפן
```

### שלב 3 — הכנת קבצי אודיו (אופציונלי)
1. השתמש בפרומפטים מ-`SUNO_PROMPTS.md` ב-[suno.com](https://suno.com)
2. הורד את הקבצים ושמור:
   - `video/public/audio/ambient_electronic.mp3`
   - `video/public/audio/voiceover.mp3`
   - `video/public/audio/neural_ping.mp3`
   - `video/public/audio/whoosh.mp3`

### שלב 4 — רינדור הסרטון
```bash
npm run render
# הסרטון נשמר ב: output/neuralsync_ad.mp4
```

### רינדור מלא עם פרמטרים:
```bash
npx remotion render src/index.ts NeuralSyncAd ../output/neuralsync_ad.mp4 \
  --codec=h264 \
  --fps=30 \
  --width=1920 \
  --height=1080
```

---

## עקרונות Vibe Coding שיושמו

### 1. Planning First
לפני כל קוד — נוצרו PRD.md, PLAN.md ו-TODO.md המגדירים קהל יעד, מסר שיווקי ושלבים טכניים.

### 2. Management Contract (JSON Spec)
`scene_spec.json` נכתב **לפני** כתיבת רכיבי ה-React. הוא משמש כחוזה קשיח המגדיר:
- מספרי פריים מדויקים לכל סצנה
- טקסטי קריינות
- פלטת צבעים
- תזמוני אודיו
- אנימציות ותכנים

### 3. Show, Don't Tell
התסריט (Fountain) מתאר פעולות ויזואליות אקטיביות:
- ✅ "זיעה על פרק היד, תופסת את האור הכחול של הצג" — לא "הוא מרגיש לחוץ"
- ✅ "מונה דיגיטלי: 300ms — עולה לאט, מכני" — לא "זה איטי"
- ✅ "המשתמש **חושב** — והמילה COMPILE מופיעה" — לא "זה עובד מדהים"

### 4. Reproducibility
כל קוד מקור, מפרטים ופרומפטים קיימים במאגר. הרצת `npm install && npm run render` תפיק פלט זהה.

---

## Stack אודיו

| שכבה | מקור | ווליום | תזמון |
|---|---|---|---|
| מוזיקת רקע | Suno AI (ambient electronic 120 BPM) | 40% | כל הסרטון |
| קריינות | ElevenLabs TTS | 100% | סצנות 2-5 |
| SFX עצבי | Suno / Web Audio API | 80% | פריימים 840, 900, 960, 1020 |
| SFX מעבר | Suno | 70% | בין סצנות |

---

## עלות ייצור כוללת

| שירות | עלות |
|---|---|
| Claude Sonnet 4.6 | $0.23 |
| Suno AI (מוזיקה) | $0.20 |
| ElevenLabs (קריינות) | $0.04 |
| **סה"כ** | **$0.47** |

> ייצור וידאו מסחרי מסורתי: $5,000–$25,000  
> **חיסכון: פי 10,000** תוך 32 דקות עבודה

ראה פירוט מלא ב-[TRANSPARENCY_REPORT.md](TRANSPARENCY_REPORT.md)

---

## Screenshots — הוכחת ריצה

פריימים אמיתיים שחולצו מ-`output/neuralsync_ad.mp4` באמצעות ffmpeg של Remotion:

```
ffmpeg -ss 00:00:02 -i neuralsync_ad.mp4 -frames:v 1 frame_0002_hook.png
ffmpeg -ss 00:00:13 -i neuralsync_ad.mp4 -frames:v 1 frame_0013_problem.png
ffmpeg -ss 00:00:46 -i neuralsync_ad.mp4 -frames:v 1 frame_0046_features.png
ffmpeg -ss 00:00:55 -i neuralsync_ad.mp4 -frames:v 1 frame_0055_cta.png
```

---

### סצנה 1 — Hook (0:02) | פריים 60

> מפתח טובע ב-47 לשוניות, הודעות שגיאה, Slack 132 הודעות בלתי-נקראות. רקע חלקיקים כחול.

![Scene 1 — Hook](output/screenshots/frame_0002_hook.png)

---

### סצנה 2 — Problem (0:13) | פריים 390

> מסך מפוצל: אות עצבי 0.05ms (ימין, ציאן) מול קלט אנושי 300ms (שמאל). כתוביות קריינות בתחתית.

![Scene 2 — Problem](output/screenshots/frame_0013_problem.png)

---

### סצנה 4 — Features (0:46) | פריים 1380

> כרטיסי פיצ'רים נכנסים BPM-locked: "50ms Response" ו-"99.7% Precision" עם גלו ציאן. כותרת "WHY NEURALSYNC PRO".

![Scene 4 — Features](output/screenshots/frame_0046_features.png)

---

### סצנה 5 — CTA (0:55) | פריים 1650

> שדה כוכבים, לוגו NeuralSync Pro עם גלו דופק, טייפ-רייטר מתחיל "Think it." / "Do it.", קריינות בראש הפריים.

![Scene 5 — CTA](output/screenshots/frame_0055_cta.png)

---

### נתוני הרינדור הסופי

```
Remotion v4.0.250 | React 18.3.1 | TypeScript strict
Codec: H.264 | Resolution: 1920×1080 | FPS: 30
Duration: 1800 frames = 60.00 seconds
Output: output/neuralsync_ad.mp4 — 9.4 MB

Audio layers:
  [1] ambient_electronic.mp3   6.1 MB   Suno AI — emotional music, 120 BPM
  [2] vo_scene2.mp3            278 KB   Voiceover scene 2 (Windows SAPI TTS)
  [3] vo_scene3.mp3            255 KB   Voiceover scene 3
  [4] vo_scene4.mp3            179 KB   Voiceover scene 4
  [5] vo_scene5.mp3             65 KB   Voiceover scene 5
  [6] SFX — whoosh x4          remote   remotion.media/whoosh.wav
  [7] SFX — ding x4            remote   remotion.media/ding.wav
  [8] SFX — switch x3          remote   remotion.media/switch.wav

Render log:
  Bundled code  ━━━━━━━━━━━━━━━━━━ 100%
  Stitched 1800/1800
  ○  ../output/neuralsync_ad.mp4   9.4 MB
```

### BPM Sync — נוסחת הסנכרון

```
frames_per_beat = (fps × 60) / bpm = (30 × 60) / 120 = 15
frames_per_bar  = frames_per_beat × 4 = 60
```

| אירוע אנימציה | פריים גלובלי | Beat # | Bar # | שכבת אודיו |
|---|---|---|---|---|
| Scene 1 → Scene 2 | 300 | 20 | 5 | whoosh SFX |
| Scene 2 → Scene 3 | 660 | 44 | 11 | whoosh SFX |
| Device 1 connects | 1020 | 68 | 17 | ding SFX |
| Device 2 connects | 1080 | 72 | 18 | ding SFX |
| Scene 3 → Scene 4 | 1140 | 76 | 19 | whoosh SFX |
| Card 1 slide-in | 1140 | 76 | 19 | switch SFX |
| Card 2 slide-in | 1260 | 84 | 21 | switch SFX |
| Card 3 slide-in | 1380 | 92 | 23 | switch SFX |
| Scene 4 → Scene 5 | 1560 | 104 | 26 | whoosh SFX |
| "Think it." typewriter | 1650 | 110 | 27.5 | — |
| "Do it." typewriter | 1710 | 114 | 28.5 | — |

---

## קישורים

- [scene_spec.json](scene_spec.json) — חוזה JSON מלא
- [script.fountain](script.fountain) — תסריט Fountain
- [SUNO_PROMPTS.md](SUNO_PROMPTS.md) — פרומפטים לאודיו
- [TRANSPARENCY_REPORT.md](TRANSPARENCY_REPORT.md) — דוח שקיפות ועלויות
- [PLAN.md](PLAN.md) — ארכיטקטורה טכנית
- [PRD.md](PRD.md) — דרישות המוצר

---

*Generated with Claude Sonnet 4.6 | biu-he01 | Assignment 06 | 2026-06-18*
