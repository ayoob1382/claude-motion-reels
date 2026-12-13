---
name: narration-lineart
description: Turns a narrator's script or voice-over into a line-art plus kinetic-typography animation (MP4) that visually explains the meaning, not just captions it. Use whenever the user gives narration, voice-over text or TTS audio and wants an animation, motion graphic or explainer video, in Persian or English.
---

# Narration to line art + typography

Goal: with the sound off, a viewer should still get the idea of each sentence.

## 1. Split the narration into beats
One beat = one idea (usually one sentence, 2.5-7 s). If audio exists, take beat times from the audio (ffprobe per TTS clip, or pauses). Never guess timing when audio is available.

## 2. For each beat, write before drawing
- idea: the claim in one short line
- relation: growth | cause | comparison | cycle | obstacle | connection | part-whole | change
- metaphor: a concrete scene that shows that relation (obstacle = figure + wall; growth = seed to tree). Not a generic icon of the topic.
- action: what visibly CHANGES during the beat. A static drawing is a failed beat.
- keyword: 1-4 words, the takeaway, not the whole sentence.

Do not use the same composition in two consecutive beats.

## 3. Draw
- Stage 1280x720. Art lives in y 40-500; typography owns y 530-700.
- Only strokes (fill none), one ink color plus one accent. The accent marks the single thing the narrator is talking about.
- Few confident paths (5-20 per beat). People: circle head, one spine path, limbs with a joint (elbow/knee), feet on a ground line.
- Order paths by narration: each element's `at` (seconds from beat start) matches the word that names it.

## 4. Scene file
```json
{"lang":"fa","beats":[{"dur":4,"keyword":"...","paths":[
 {"d":"M..","at":0,"len":1,"accent":false,"keys":[[2,100,0]]}]}]}
```
`keys` is a list of [time, dx, dy] positions reached after drawing: use it for the action. Feet must stay on surfaces (on stairs: up, then across). Keys translate the whole path; limbs do not bend. Parts of one figure need identical `at`, `len` and `keys`, or they separate.

## Library (prefer over hand-drawn paths)
- `actors`: jointed walking figure. `{"from":[x,groundY],"to":[x,groundY],"start":1,"end":4,"accent":true}`. Omit `to` to stand. Keep under 250 px/s. Use this for every person.
- `props`: `{"type":"mountain|flag|cloud|house|door|tree|sun|box","x":..,"y":..,"s":1,"at":0}`. (x,y) is the base centre (cloud, sun: centre).
- `camera`: `{"zoom":[1,1.15],"focus":[x,y]}`. Vary wide and close shots; never zoom art into the text.

## 5. Timing
With a voice file: `python scripts/timing.py voice.mp3` gives durations split at pauses. Match them to sentences and fix by hand if the count differs.

## 6. Render and check
`python scripts/render.py scenes.json out.mp4 --res 1080 --fps 60 [--audio voice.mp3]`

Exit code 3: run the same command again, finished beats are cached. Fix every WARN. For videos over 2 minutes, write scenes a chapter at a time and check each chapter's sheet before continuing.
Open `out_sheet.png`: does each frame explain its idea, are consecutive beats different, is anything overlapping? A still sheet does not verify motion smoothness or audio sync; say so.
