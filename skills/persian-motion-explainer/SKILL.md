---
name: persian-motion-explainer
description: |
  Use for Persian/English motivational or educational vertical reels (9:16).
  Default visual system: kinetic typography + neon line art. Script → beats →
  type/line motion plan → Remotion. Continuous motion for full beat duration.
  FORBIDS enter-then-freeze. Stick figures are optional secondary only.
version: 3.0.0
---

# Persian Motion Explainer Skill (v3)

**Default style: kinetic typography + line art** (not stick-figure theater).

Goal: vertical 1080×1920 Remotion reel where:
1. Words and lines **show the concept**
2. Primary motion runs for the **entire** beat (no pop-in then freeze)

---

## 0. Quality bar

Muted viewer must:
1. Get the idea from type + lines alone.
2. See clear change between early / mid / late frames of **each** beat.

Mid ≈ post-enter still → **reject**. Do not ship enter-then-freeze.

---

## 1. Visual system (default)

### Hero: type
- One idea per beat; **≤ ~6 words** on screen.
- Large Persian type (titles ~56–72px, secondary ~40–48px).
- Font: Vazirmatn (or project `PersianText`).
- Accent color on the **key word**; rest white/muted.
- Type **moves** across the beat: scale, slide, weight emphasis, underline draw,
  cross-out, word swap, tracking — not only opacity fade.

### Support: line art
- Simple neon strokes on dark ground (`#050505`, accent `#00e676`).
- Lines **draw**, gaps **open**, connectors **grow**, boxes **trace** — tied to full-beat progress.
- No photos, no complex illustration, no UI chrome (progress bars, step numbers).

### Stick figure (optional only)
- Not the default. Use only if the user asks or a beat truly needs a body.
- If used: secondary to type/lines; never the sole motion; no whole-SVG `rotate`.

### Canvas
- 1080×1920, 30fps (60 optional later).
- Type + line group should dominate the useful frame; avoid a tiny mark in a void.

---

## 2. Pipeline (never skip)

1. Core idea in one sentence.
2. 4–7 beats (Problem → Truth → Mechanism → Payoff when it fits).
3. Beat table **before coding**:

```
| # | On-screen text | Concept | Line motif | Type motion (full duration) | Line motion (full duration) |
```

4. Implement with progress-driven motion (§5).
5. Render → 3-frame motion check per beat → fix → deliver.

---

## 3. Concept → type + line motifs

| Concept              | Type idea                         | Line motif                          |
|----------------------|-----------------------------------|-------------------------------------|
| Pain / contradiction | Question word pulses / scales     | Broken line; two nodes far apart    |
| False belief         | Word crossed out over the beat    | Stack of strokes / false checkmarks |
| Real problem         | Key phrase slides in / holds      | Gap widens between two labels       |
| Knowing vs doing     | «دانستن» dim, «انجام» brightens   | Map stroke vs ground path           |
| Stuck                | Same word loops position slightly | Circle / loop path draws            |
| CTA / first step     | Imperative grows or underlines    | Path draws forward                  |

Rules:
- Every beat needs **type motion** and/or **line motion** lasting the full beat.
- Fade-in of static text alone is not enough.
- Prefer one line motif per beat; do not clutter.

---

## 4. Motion execution

### 4.1 Progress owns the scene

```ts
const frame = useCurrentFrame();
const t = interpolate(frame, [0, sceneLength - 1], [0, 1], {
  easing: Easing.inOut(Easing.cubic),
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
// primary type scale / x / underline / cross-out uses t
// primary line dashoffset / gap / length uses t
```

Short springs only for micro-accents — **never** the only motion ending by ~20% of the scene.

### 4.2 Forbidden: enter-then-freeze

Illegal: spring/fade done early, then static hold until cut.
Required: at least one of type or line still changing near the end of the beat.

### 4.3 Preferred primary motions (full beat)

| Motion            | How                                                      |
|-------------------|----------------------------------------------------------|
| Underline draw    | Line under key word; dashoffset 0→done over full beat    |
| Cross-out         | Stroke grows over the wrong word over full beat          |
| Scale emphasis    | Key word scale eases 0.92→1.08 (or similar) with `t`     |
| Slide / swap      | Word moves or replaces another across the beat           |
| Path / line draw  | `strokeDashoffset` from length→0 over full beat          |
| Gap open          | Distance between two anchors grows with `t`              |
| Stack strokes     | Strokes appear staggered across full duration            |
| Loop / circle     | Arc draws or dot travels on path with `t`                |

### 4.4 Text timing

- Readable type on screen early (within first ~10–15 frames).
- Continuous emphasis after that (scale, underline, color hold on key word).
- No long empty lead-in.

### 4.5 Transitions

- Avoid cuts to near-empty frames.
- Next beat should already have type or line visible at local frame 0.
- Hard cut OK only if both sides are readable.

### 4.6 Technical

- Frame-driven only: `useCurrentFrame`, `interpolate`, `spring`, `Easing`.
- No CSS transitions/animations for core motion.
- `useCurrentFrame()` inside `<Sequence>` is local to that sequence.
- Clamp extrapolations.

---

## 5. Scene checklist

- [ ] On-screen text ≤ ~6 words; key word accented.
- [ ] Primary type and/or line motion uses nearly full `[0, sceneLength-1]`.
- [ ] Early / mid / late frames differ.
- [ ] No progress bar / step numbers.
- [ ] Stick figure absent unless explicitly required.
- [ ] If figure used: secondary; no whole-group spin.

---

## 6. Composition

```tsx
export const MyReel: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#050505', overflow: 'hidden'}}>
    <Sequence from={0} durationInFrames={150}>
      <SceneA />
    </Sequence>
  </AbsoluteFill>
);
```

Register in `Root.tsx` with exact total duration. Typical 25–45s at 30fps.

Reuse `PersianText` and shared line helpers under `src/components/` when present.

---

## 7. Verification (mandatory)

After render, for **each** beat sample ~15% / ~50% / ~85% local frames:

1. **Motion:** clear change in type and/or line primary motion?
2. **Concept:** does type+line match the idea?
3. **Readability:** text short and legible?

Fail and fix before delivery if:
- Freeze after early enter
- Only opacity flicker while layout is static all beat
- Long empty frames
- Unreadable wall of text

Motion failures outrank minor padding issues.

---

## 8. What this skill is NOT

- Not stick-figure choreography as the default.
- Not “fade text in and hold”.
- Not solved by 60fps alone.
- Not a full paragraph on screen.

---

## 9. Agent quick start

1. Output beat table with type motion + line motion columns.
2. Confirm only if user asked or metaphors are ambiguous.
3. Build scenes: type hero + line support, progress-based.
4. Render → 3-frame check → fix freezes → deliver link.

**Past failure mode:** character animation that freezes or breaks.
**Current standard:** kinetic type + drawing lines, moving for the whole beat.
