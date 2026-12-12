---
name: remotion-code-motion-explainer
description: |
  Create polished, code-driven Remotion motion explainers from scripts, narration,
  subtitles, or abstract concepts. Prioritize continuous spatial logic, visible
  cause and effect, and concept-first visual states. Use for concept explainers,
  line-art + typography reels, and any video where the picture must prove the idea.
source: vibe-motion/remotion-code-motion-explainer (adapted for this repo)
version: 1.0.0
---

# Remotion Code Motion Explainer

Build an abstract explanation as one continuous visual system.
**Show how each concept changes** — do not decorate narration with unrelated motion.

## Core rule

Every sentence must become:

| Field | Meaning |
|-------|--------|
| statement | on-screen / spoken line |
| purpose | why this beat exists |
| input state | what the viewer sees at start |
| dominant verb | shrink, block, open, stack, cut… |
| visible transformation | what changes |
| output state | end of beat |
| handoff | what continues into next beat |

Gate: if a beat has no visible transformation, rewrite it.

## Workflow

### 1. Language → visual states
- Split script into clause-level beats.
- Fill the table above for every beat.
- Identify **persistent objects** that survive across scenes.
- Prefer simplest accurate form: type, line, box, path, gap — not decoration.

### 2. One visual world
- One stage for the whole film (shared ground, accent, type scale).
- Subject fills frame; few words (~6) per beat.
- No step numbers, progress bars, slide resets.

### 3. Deterministic Remotion
- `useCurrentFrame` + `interpolate` / `spring` only.
- Primary motion lasts the full beat (no enter-then-freeze).
- Persistent objects stay mounted; mutate state across beats.

### 4. Continuity
- Hand off one element into the next beat.
- Silent film must still explain the idea.

### 5. Verify
- Sample early / mid / late frames per beat.
- Reject: freeze, empty frame, text-only change, metaphor mismatch.

## Reject
Arbitrary motion, generic neon lines with no job, full-screen fade resets,
invented facts, unreadable walls of text.
