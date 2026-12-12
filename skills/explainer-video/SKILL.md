---
name: explainer-video
description: |
  Script → storyboard → scene build for 30–90s explainers. One core idea, one metaphor,
  Problem→Stakes→Solution→How→Payoff. Subject fills frame; few words; no chrome; continuous motion.
  Installed from iart-ai/motion-skills for claude-motion-reels concept pipeline.
version: 0.1.0
source: https://github.com/iart-ai/motion-skills/tree/master/skills/explainer-video
---

# Explainer Video (installed subset for this repo)

Full upstream: https://github.com/iart-ai/motion-skills/tree/master/skills/explainer-video

## Non-negotiables

1. **One core idea** in one sentence. Drop everything that does not serve it.
2. Arc in order: **Problem → Stakes → Solution → How (1–3 steps) → Payoff/CTA**.
3. **One metaphor** for the whole film — reuse it; do not switch analogies per beat.
4. Earn the “how” with **stakes** — do not jump from problem to mechanism.
5. Look: **film, not slides** — subject ~80% of useful frame; ≤~6 words on screen; no step numbers/progress bars.
6. **Motion carries across cuts** — element from one beat becomes the next when possible.
7. If a still works as a static slide or consecutive stills only change text → rebuild.

## Script formula (runtime share)

| Beat | Job | Share |
|------|-----|-------|
| Problem | Name pain in viewer’s words | ~20% |
| Solution | The fix in one line | ~15% |
| How | Mechanism, 1–3 concrete steps | ~45% |
| Payoff | After-state + one CTA | ~20% |

Stakes can sit inside Problem or between Problem and Solution.

## Pacing

- Problem/Stakes: brisk
- Solution: one clear hold
- How: slowest, each step readable
- Payoff: hold end card

## For muted / no-VO reels

Picture carries the explanation. Key term or number on screen only — not full script as captions.
