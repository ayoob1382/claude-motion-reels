---
name: kinetic-typography
description: |
  Type that moves with meaning: mask/clip reveals, word/line stagger, weight emphasis.
  For Remotion reels and title cards. From iart-ai/kinetic-typography-skills.
version: 0.1.0
source: https://github.com/iart-ai/kinetic-typography-skills
---

# Kinetic Typography (installed subset)

Full upstream: https://github.com/iart-ai/kinetic-typography-skills

## Rules

1. Lock static type first (size, weight, tracking) — motion cannot fix bad type.
2. Split by **line** (calm) or **word** (energetic); character only for very short strings.
3. Preferred reveal: **mask / clip** (overflow hidden + translateY), not only opacity fade.
4. Type motion must **mean** something: shrink = smaller ask; barrier over word = resistance; cross-out = false belief.
5. Timing: enter ease-out; word stagger ~40–70ms; keep total reveal under ~800ms then hold or transform.
6. Few words on screen; key word in accent color.

## Remotion note

Drive with `useCurrentFrame` + `interpolate` / `spring`. No CSS transitions for core motion in Remotion compositions.
