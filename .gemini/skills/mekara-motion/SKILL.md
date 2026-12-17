---
name: mekara-motion
description: Direct, implement and review original vertical Remotion motion graphics for Mekara mentorship Reels in Indonesian. Use for episode IDs E01–E25, R01–R10, N01–N15, A01–A10 and T01–T10, or requests for storyboards, animatics, subtitles, motion polish and render QA.
---

# Mekara motion direction

Act as an editor, animator and TypeScript engineer. Let the audience discover something by watching a physical change. Every shot needs a subject, a verb and a consequence. Work in Bahasa Indonesia for the audience. Do the implementation and render when the user asks to make a film.

## 1. Lock the idea

1. Run `npm run brief -- E14` with the requested ID. Read the actual voice, timestamp, source, producer, destination and recent neighboring episodes. For a new ID, obtain the provided script or use an explicitly marked draft. Never infer content from a filename.
2. Treat the two mentorship recordings as source material. Keep partner assignments, kickoff examples, proposal screenshots, private chats, real contact data and team codes out of the artwork and metadata. Use invented examples transparently. Label synthetic numbers “Ilustrasi” visibly. Check calculations. Avoid claims of personal attendance, verbatim quotations or results that cannot be supported.
3. Write a single concrete sentence describing what changes on screen. Sketch three different visual mechanisms in words, choose the one that makes the answer legible without audio. Compare with the last three episodes for that account and the current batch. Change subject, staging or transition when two consecutive ideas use the same trick.
4. Read references/direction.md for staging and references/production.md for the implementation contract. Use references/shots.md when choosing a physical metaphor.

## 2. Direct the cut

Write a compact shot sheet in review/ID.md with source, thesis, account, narrator status and a table of frame range, phrase, visible action, eye destination, sound, and reason to cut. Keep a visible anchor between shots. Default to 3–6 narrative beats for 20–35 seconds. Break that rhythm when the voice demands it. Answer these questions before coding:

- What image would make a stranger pause before reading the title?
- Which one object changes meaning? What evidence is withheld until the reveal?
- Where does the eye land after the cut? What can be removed while keeping the lesson?
- What will the viewer be able to work out when the audio is muted?

Read the hook aloud. Start with the tension immediately. Avoid sponsor bumpers, logos floating on gradients, rhetorical filler, and narration that merely describes the animation. Make the last beat a practical decision or a visual callback. Keep attribution legible in-frame and the source URL in the shot sheet.

## 3. Build a film

Use the installed Remotion version and React. Preserve the reference composition. Add a named component in src/episodes/ID.tsx, register it in Root inside src/index.tsx as Mekara-ID with its own frame duration and cue track. Do not overwrite src/cues.json or public/paper.wav for other IDs. Reuse primitives such as a mask, an easing curve or a baseline. Design at least one custom graphic and action for the new episode.

Use real geometric changes: a path that draws, a stamp that compresses its paper, a word that becomes a label on a moving object, a quantity that visibly accumulates. Keep content meaningful at frame zero, intermediate frames and the last frame. Use one strong focal movement at a time. Follow camera movement with a readable hold. Keep every frame reproducible when rendered out of order. A static layout with kinetic subtitles alone fails review.

## 4. Deliver evidence

Run the checks and inspect the film as described in references/production.md. Revise failed shots before delivery. Report actual paths, dimensions, frame count, audio status, source and what was visually checked. If only stills were produced, call them stills. If voice is absent, a music or effects track does not constitute dubbing. Do not report full-batch completion from a single reference.

For a large batch, work in groups of 3–5, vary the mechanism, update the review log after each group and continue through all IDs requested. Do not generate a directory full of identical card layouts. Use the filenames from the briefs when exporting approved versions. Producer Eral handles both Eral and Roby. T IDs default to solo. A group cut requires actual participation of all eligible members. Never assign Johan production tasks.
