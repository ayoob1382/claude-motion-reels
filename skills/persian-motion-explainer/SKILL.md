---
name: persian-motion-explainer
description: |
  Use this skill whenever the user gives a Persian (or English) motivational/educational
  script and wants a vertical motion-graphics reel (9:16). This skill turns a script into
  a well-composed Remotion video: concept analysis → metaphor selection → scene design
  with strong visual hierarchy → frame-driven animation. Do NOT hand-craft one-off videos
  outside this process. Follow every rule below so the result looks intentional, not sparse.
version: 1.0.0
---

# Persian Motion Explainer Skill

Goal: from a short script, produce a vertical (1080×1920) Remotion composition whose
visuals **show the concept**, not just put text on a black screen.

This skill combines:
- concept → metaphor mapping
- execution rules from strong explainer practice (subject fills the frame, few words,
  continuous motion, no chrome)

---

## 1. Never skip these steps

1. **Lock the core idea** — one sentence the viewer should remember.
2. **Break the script into beats** (4–7 beats for a 25–45s reel).
3. **For every beat, decide one metaphor** that makes the idea visible.
4. **Design the visual system once** (colors, scale rules, stick-figure size).
5. **Build scenes so the subject fills ~70–85% of the useful frame**.
6. **Verify with stills** before calling the video done.

Do not jump straight to writing React components.

---

## 2. Script → beats

Split the script into narrative beats. Prefer this arc when it fits:

| Stage        | Job                                      |
|--------------|------------------------------------------|
| Problem      | Name the pain in the viewer’s words      |
| Truth        | Show why the usual approach fails        |
| Mechanism    | Show how the better way works (1–3 steps)|
| Payoff       | The after-state + clear invitation       |

Rules:
- One idea per beat.
- Prefer short spoken lines. On-screen text ≤ ~6 words per beat.
- Estimate duration: ~2.2–2.5 words/sec of VO, or 3–6 seconds per visual beat if no VO yet.

Output a table:

```
| # | Beat text (short) | Concept | Metaphor |
|---|-------------------|---------|----------|
```

---

## 3. Concept → metaphor mapping

Choose **one clear visual action** per concept. Prefer concrete, physical metaphors.

| Concept family              | Good metaphors                                      |
|----------------------------|-----------------------------------------------------|
| Fear / hesitation          | Closed door, figure frozen, incomplete circle       |
| Start / first step         | Foot crossing a line, path lighting up              |
| Growth / compound          | Seed → plant, snowball, stacking items              |
| Progress                   | Rising steps, path extending from “zero”            |
| Incomplete / imperfect     | Crooked line that still goes forward                |
| Invitation / action        | Door opening, figure walking through                |
| Accumulation               | Books stacking, marks adding up                     |

Rules:
- One metaphor per beat. Do not switch analogies mid-video without a clear reason.
- Metaphor must be drawable with simple SVG + stick figure (no photos, no complex illustration).
- Prefer metaphors that **move** (draw, grow, open, walk) over static icons.

---

## 4. Visual system (lock before coding)

### Canvas
- 1080 × 1920, 30 fps, dark ground (`#050505` or pure black).
- Accent: one neon color (default `#00e676`). White/gray for secondary text.

### Scale (critical — this is where previous videos failed)
- **Main subject** (door, circle, path, figure+object) must occupy roughly **70–85% of the
  width or height of the active area**. If a still shows mostly empty black, scale up.
- Stick figure: use a large scale (body height ~280–400 px in the 1920 frame, not tiny).
- Text: titles 48–64 px, secondary 36–44 px. Prefer two short lines over one long sentence.

### Chrome ban
- No progress bars.
- No step numbers (`01`, `Step 2`).
- No decorative corner tags.

### Motion principles
- Everything is a function of `useCurrentFrame()` + `interpolate` / `spring`. No CSS transitions.
- Enter with spring or eased interpolate; hold long enough to read; exit or transform into the next beat.
- Prefer **continuous motion** inside a beat (path drawing, circle filling, figure walking)
  over a static pose with only text fading in.
- When possible, let an element from one beat become the seed of the next (same door that
  was closed later opens; the same figure keeps walking).

---

## 5. Scene implementation checklist

For each scene component:

- [ ] Subject is large enough (test: does it feel close to the camera?).
- [ ] Figure scale ≥ 1.3 relative to a 1080-wide design, often 1.4–1.6.
- [ ] On-screen text is short and large; never a full paragraph.
- [ ] At least one meaningful motion happens during the hold (draw, grow, walk, open).
- [ ] Timing uses named frame ranges or clear local constants, not magic numbers scattered.
- [ ] Opacity / enter / exit are clamped.

Reusable pieces already in the repo:
- `PersianText`
- `StickFigure` / metaphor components under `src/components/metaphors/`

Prefer improving those over inventing new one-off drawings every time.

---

## 6. Composition structure

```tsx
// Typical pattern
export const MyReel: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#050505', overflow: 'hidden' }}>
      <Sequence from={0} durationInFrames={...}>
        <SceneOne />
      </Sequence>
      {/* more sequences */}
    </AbsoluteFill>
  );
};
```

- Register in `Root.tsx` with correct `durationInFrames`.
- Total length: usually 25–45 seconds for a single short script (750–1350 frames at 30 fps).

---

## 7. Verification (do not skip)

Before telling the user “done”:

1. Trigger the GitHub Actions render (or local `npx remotion render`).
2. Extract stills at the middle of **each** beat.
3. For every still ask:
   - Is the main subject large, or is the frame mostly empty?
   - Does the visual match the spoken/written concept?
   - Is text short and readable?
4. If most stills fail the size test, **fix the skill rules were not followed** — go back and
   increase scales / redesign layout. Do not ship sparse frames.

Optional helper: contact sheet of stills for a quick overview.

---

## 8. What this skill is NOT

- Not a place to hand-tune one video while ignoring the process.
- Not kinetic typography only (text-only is a failure mode for “show the concept”).
- Not a license to add progress bars, step numbers, or tiny icons in the center of a void.

---

## 9. Quick start for the agent

When the user gives a new script:

1. Output the beat table (text / concept / metaphor).
2. Wait for a short confirmation if the metaphors are non-obvious; otherwise proceed.
3. Implement the composition following sections 4–6.
4. Render → sample stills → fix scale/composition if needed → deliver link.

The quality bar is: a stranger watching muted should still understand the idea from the
pictures alone.
