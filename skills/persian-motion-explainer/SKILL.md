---
name: persian-motion-explainer
description: |
  Use this skill whenever the user gives a Persian (or English) motivational/educational
  script and wants a vertical motion-graphics reel (9:16). Turns script → beats → metaphors
  → continuously animated Remotion scenes. FORBIDS enter-then-freeze. Every scene must
  keep a primary motion running for its full duration. Verify motion across multiple
  frames per beat before delivery.
version: 2.0.0
---

# Persian Motion Explainer Skill (v2)

Goal: a vertical (1080×1920) Remotion reel where visuals **show the concept** and
**keep moving** for the whole beat — not a quick pop-in and a static hold.

---

## 0. Non-negotiable quality bar

A stranger watching **muted** must:
1. Understand the idea from the pictures alone.
2. See **meaningful change** between early / mid / late frames of **each** beat.

If mid-scene frames look almost the same as the post-enter frame → **reject and rewrite**.
Do not ship enter-then-freeze.

---

## 1. Pipeline (never skip)

1. Lock one core idea (one sentence).
2. Split into 4–7 beats.
3. For each beat: concept + **one moving metaphor** + **primary motion type**.
4. Implement with progress-driven motion (see §5).
5. Render → verify **motion**, not only layout → fix → deliver.

Output before coding:

```
| # | Beat text | Concept | Metaphor | Primary motion (full duration) |
```

Primary motion examples: `walk-along-path`, `path-draw`, `stack-stagger`,
`gap-open`, `orbit-in-place`, `door-open`, `circle-fill`, `line-grow`.

---

## 2. Script → beats

Prefer: Problem → Truth → Mechanism (1–3) → Payoff.

- One idea per beat.
- On-screen text ≤ ~6 words per beat; large type.
- ~3–6 seconds per beat without VO; or time from VO (~2.2–2.5 words/sec).

---

## 3. Concept → metaphor

| Concept family        | Metaphors that can MOVE                              |
|-----------------------|------------------------------------------------------|
| Fear / hesitation     | Closed door + slight sway; incomplete circle filling |
| Knowing vs doing      | Map vs ground path; gap between two nodes            |
| Start / first step    | Figure walks; path draws ahead                         |
| Growth / compound     | Seed grows; snowball; items stack over time          |
| Stuck / only learning | Orbit walk in a circle (not whole-SVG rotate)        |
| Invitation / CTA      | Door opens through the beat; figure steps through    |

Rules:
- Metaphor must support **continuous** motion for the full beat duration.
- Static icons with only text fade-in are forbidden as the only motion.
- Drawable with SVG + stick figure only.

---

## 4. Visual system

- Canvas: 1080×1920, 30fps (60fps optional later), ground `#050505`, accent `#00e676`.
- Subject fills ~70–85% of useful frame; figure body height ~280–400px.
- Text: 48–64 / 36–44. No progress bars, step numbers, corner chrome.

Scale matters, but **motion correctness outranks empty-space perfection**.
Never sacrifice continuous motion to obsess over padding.

---

## 5. Motion execution (the core fix)

### 5.1 Progress owns the scene

Inside each scene, define:

```ts
const frame = useCurrentFrame();
const {durationInFrames} = useVideoConfig(); // or pass sceneLength
const progress = frame / Math.max(1, sceneLength - 1); // 0 → 1 across FULL scene
```

Drive the **primary** motion from `progress` (or from `interpolate(frame, [0, sceneLength-1], ...)`).

Optional short spring only for secondary accents (text pop, small overshoot) —
**never** as the only motion that ends at 20% of the scene.

### 5.2 Forbidden pattern: enter-then-freeze

**Illegal:**
```ts
// BAD: spring done by frame 25, then 120 frames of stillness
const enter = spring({frame, fps, from: 0, to: 1});
// ... draw static pose using enter only
```

**Required:**
```ts
// GOOD: position/path/growth tied to full scene length
const t = interpolate(frame, [0, sceneLength - 1], [0, 1], {
  easing: Easing.inOut(Easing.cubic),
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
const x = startX + t * (endX - startX);
// walk cycle still runs from `frame` even while translating
```

### 5.3 Primary motion must last the whole beat

| Intent            | Correct approach                                      | Wrong approach                    |
|-------------------|-------------------------------------------------------|-----------------------------------|
| Walk              | Translate with `t` + leg cycle from `frame` all beat  | Spring to point, then freeze      |
| Path / line       | `strokeDashoffset` from full length → 0 over whole beat | Draw in 20 frames, hold           |
| Stack             | Items keep appearing / settling across the beat       | All in by 1s, then static pile     |
| Gap               | Distance grows with `t` until end                     | Snap open, hold                   |
| Stuck / spin      | Walk on circle OR torso yaw; feet on ground           | `rotate()` entire figure SVG      |
| Door              | Open angle eases across most of the beat              | Spring open instantly, hold       |

### 5.4 Stick figure rules

- Leg/arm swing: function of `frame` (ongoing cycle), not only of enter spring.
- **Never** rotate the whole figure group to mean “confused / stuck”.
  Use: path around a circle, or small left-right pace, or head/torso turn.
- Anchor feet logically; rotation origin at feet/hip if any turn is needed.

### 5.5 Text timing

- Text may fade in over ~10–20 frames at scene start.
- Subject and primary motion must be visible from early frames (no long empty lead).
- Do not wait until frame 18 to show the only visual.

### 5.6 Transitions between Sequences

- Avoid cuts to nearly empty frames.
- Prefer: motion already underway at frame 0 of the new scene; or 4–8 frame overlap
  in design (shared element, continuous figure).
- Hard cut is OK only if both outgoing and incoming frames are fully readable.

### 5.7 Technical

- Frame-driven only: `useCurrentFrame`, `interpolate`, `spring`, `Easing`.
- No CSS `transition` / `animation` / `requestAnimationFrame`.
- Clamp extrapolations.
- Remotion `<Sequence>`: remember `useCurrentFrame()` is **local** to the sequence.

---

## 6. Implementation checklist (every scene)

- [ ] `sceneLength` known; primary motion uses nearly full `[0, sceneLength-1]`.
- [ ] Early / mid / late frames of this scene would look different.
- [ ] No whole-figure `rotate` for “stuck”.
- [ ] Walk = translate + ongoing leg cycle.
- [ ] Text short; subject readable early.
- [ ] No progress bar / step index chrome.

Prefer shared primitives under `src/components/` when they exist
(`WalkCycle`, `DrawPath`, etc.). If missing, implement progress-based motion
in the scene — do not fall back to enter-then-freeze.

---

## 7. Composition structure

```tsx
export const MyReel: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#050505', overflow: 'hidden'}}>
    <Sequence from={0} durationInFrames={150}>
      <SceneA />
    </Sequence>
    {/* ... */}
  </AbsoluteFill>
);
```

- Register in `Root.tsx` with exact total `durationInFrames`.
- Typical total: 25–45s (750–1350 frames at 30fps).

---

## 8. Verification (mandatory — motion first)

After render:

1. Sample **at least 3 frames per beat**: ~15%, ~50%, ~85% of that beat’s local timeline.
2. For each beat ask:
   - **Motion:** Do the three frames show clear change in the primary motion?
   - **Concept:** Does the motion match the metaphor?
   - **Readability:** Is text short and legible when present?
3. Fail conditions (must fix before delivery):
   - Mid ≈ early after enter (freeze).
   - Whole stickman spinning upside down.
   - Long stretch of empty or near-empty frame.
   - Only text changes while drawing stays static for the whole beat.
4. Layout/scale issues are secondary; fix motion failures first.

Do not tell the user “done” if step 2 fails for any beat.

---

## 9. What this skill is NOT

- Not kinetic typography only.
- Not “spring in + hold pose + swap text”.
- Not a license to ignore continuous motion because the metaphor table looked good.
- Not solved by switching to 60fps alone (fps does not fix enter-then-freeze).

---

## 10. Agent quick start

1. Beat table including **Primary motion (full duration)** column.
2. Confirm with user if metaphors are non-obvious.
3. Code each scene with progress-based primary motion (§5).
4. Render → 3-frame motion check per beat → fix freezes → deliver link.

**Root cause of past failures:** treating “has a spring somewhere” as animation.
**Correct standard:** primary motion is a function of time across the **entire** beat.
