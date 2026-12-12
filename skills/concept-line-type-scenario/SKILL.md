---
name: concept-line-type-scenario
description: |
  Combine explainer-video (concept + one metaphor + story arc) with kinetic-typography
  (type that moves with meaning) for Persian 9:16 line-art + type reels. Use when writing
  the animation scenario before coding Remotion scenes.
version: 1.0.0
---

# Concept → Line-art + Kinetic Type Scenario

Use **after** reading `explainer-video` and `kinetic-typography`, and with project style
`persian-motion-explainer` v3 (dark ground, neon accent, type hero + line support).

## Hard rules from the installed skills

From **explainer-video**:
1. One core idea in one sentence — everything else is cut.
2. Arc: Problem → Stakes → Solution → How (1–3 steps) → Payoff/CTA.
3. **One metaphor for the whole film** — not a new icon each beat.
4. Visuals illustrate the idea; not decorative lines under text.
5. Subject fills the frame; few words (~6) on screen; no step numbers/chrome.
6. Motion continues; elements carry across cuts when possible.
7. If a still could be a static slide, rebuild the beat.

From **kinetic-typography**:
1. Static type right first (size, weight, tracking), then motion.
2. Prefer mask/clip word or line reveals over random fades.
3. Type motion should **mean** something (shrink = smaller habit, barrier = resistance).
4. Short copy only; character stagger only for very short strings.

## Scenario output format (required before code)

```
CORE IDEA: <one sentence>

METAPHOR: <one physical analogy for the whole film>

| # | Time | Stage | On-screen text (≤6 words) | What the metaphor does | Type motion | Line/shape motion |
```

Every row must answer: *If the sound is off, does this beat alone teach its part of the idea?*
