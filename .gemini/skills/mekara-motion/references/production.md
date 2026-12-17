# Implementation and review

Run from the repository root with Node 22+ and npm. Install with npm ci. Local font imports are bundled. Keep all Remotion packages on the same release. If a browser executable is missing use npx remotion browser ensure. Use npm run studio to scrub the timeline.

## Implementation

- Derive time from useCurrentFrame() and useVideoConfig().fps. For a nested Sequence, the frame is local. Convert seconds to frames with Math.round(seconds * fps) once, then share boundaries. An end frame is exclusive. If the first card should already be visible, start the entrance before zero.
- Clamp both ends of interpolate(). Use spring() for a physical arrival where a small rebound reads naturally. Use bezier for flat typography. Give each property a distinct reason to move. Offsets in a repeated pattern must end before the next reveal.
- Never use wall-clock time, unseeded random values, CSS transitions or frame-dependent mutations. React components may render out of order. Seed decoration by episode and item index. Keep SVG path IDs unique across simultaneous scenes.
- Bundle licensed fonts and approved media locally. Use staticFile for public assets, Img for raster sources and the installed Remotion audio component. Avoid autoplay, network calls and asynchronous state in render functions. Use CSS only for layout and frame-derived styling.
- Set voice first when available. Mark actual phrase boundaries by ear. Keep captions in sense groups of one or two lines, typically 3–8 words. Check measured width in the final font. Do not time-stretch the speaker to rescue a cut. Retiming a film also requires retiming every sound hit, caption and composition duration. If no voice, estimate timing and label the result an animatic. Ensure the script is readable without headphones.
- Only add sound to material events. Try a short paper impact, a pair of tones for two comparable outcomes, or silence on the reveal. Keep effects below speech. Never duplicate the E14 audio bed across episodes.

## Verification

Run npm run check for TypeScript, source links, ownership and E14 text integrity. For a new episode also add a test that would catch an actual factual or timing error. Example commands for a new registered composition:

    npx remotion still src/index.tsx Mekara-N09 out/N09-open.png --frame=0
    npx remotion render src/index.tsx Mekara-N09 out/N09.mp4 --concurrency=2
    node scripts/inspect.mjs out/N09.mp4 out/N09-review.png

The last command requires ffmpeg and ffprobe. Open the contact sheet, then render stills immediately before and after each difficult transition. Manually check accent collisions, text wrap, sponsor attribution, wrong account names, seams, line lengths and whether any hidden answer is visible too soon. Listen to speech and check sync in real time if available. Precisely describe gaps in review. Fix and rerender failures.

## Reject the cut if any are true

- No one can explain the reveal without reading a paragraph.
- Frames 0, middle and end differ only by text or accent.
- Numbers appear without the context needed to interpret them.
- A shot implies a real result, platform capability or quote that the source does not support.
- A caption covers the evidence or disappears mid-thought.
- A claimed group entry lacks all required participants.
- An asset or code sample exposes personal account details or hidden campaign data.

References: https://www.remotion.dev/docs/flickering and https://www.remotion.dev/docs/render .
