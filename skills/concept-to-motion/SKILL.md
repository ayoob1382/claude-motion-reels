---
name: concept-to-motion
description: Convert spoken concepts and scripts into relevant visual metaphors and Remotion animations for minimalist neon educational reels. Use when creating motion graphics from a Persian or English script, choosing visual metaphors, or building concept-driven scenes instead of pure text animations.
---

# Concept → Visual Metaphor Engine

Turn abstract ideas into concrete, animated visual metaphors that match the minimalist neon line-art style of high-performing educational Instagram Reels.

## Core Principle

Text should support the visual, not the other way around.  
Every major sentence or idea must have a matching visual action.

## Metaphor Mapping Table

| Concept / Phrase | Recommended Visual Metaphor | Animation Behavior |
|------------------|-----------------------------|--------------------|
| عادت کوچک / small habit | Seed / tiny plant | Grows slowly from ground |
| تکرار روزانه / daily repetition | Footsteps / path | Steps appear one by one forming a long path |
| نتیجه بزرگ در آینده | Tall tree / big structure | Grows from small to large over time |
| بهره مرکب / compound effect | Snowball | Rolls and grows exponentially |
| ۱٪ بهتر شدن | Rising steps / staircase | Small steps stacking upward |
| هدف بزرگ و ترسناک | Huge mountain + tiny person | Person looks up, feels small |
| جمع شدن پیشرفت | Stacking books / blocks | Items pile up one by one |
| شروع کردن | Spark / first step | Small ignition that starts movement |
| مقایسه قبل و بعد | Split screen or morph | Clear transformation |
| تداوم / consistency | Continuous line / unbroken path | Line that never breaks |

## How to Build a Scene

1. Read the current sentence/idea.
2. Pick the strongest matching metaphor from the table (or invent a close one).
3. Make the visual the hero — large, centered or well-composed.
4. Keep text short and place it as support (top or bottom).
5. Animate the metaphor meaningfully (grow, stack, roll, climb...).
6. Transition cleanly to the next metaphor when the idea changes.

## Visual Style Rules (must follow)

- Background: pure black (`#000000`)
- Main color: neon green (`#00ff78`)
- Secondary text: white or light gray
- Line art only (no filled shapes except very subtle)
- Stick figures for humans
- Smooth spring-based motion
- Vertical 1080×1920 composition

## Remotion Implementation Pattern

Use `Sequence` for each major idea.  
Inside each Sequence, drive the metaphor with `interpolate` and `spring` tied to the local frame.

Prefer reusable metaphor components from `src/components/metaphors/`.

## When Creating New Metaphors

- Keep SVG simple and clean
- Make the animation read clearly even without text
- Prefer continuous motion over static + fade
- Test that the visual still makes sense if text is removed
