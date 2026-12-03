# “The home wakes before you do.” — film brief

Short, silent loop for Experience 01 on the homepage (`components/experience/lifestyle/LifestyleRoom.tsx`). Ready-to-paste AI generation prompts are in `docs/lifestyle-film-prompt.md`.

## What the shot must feel like

A real morning, not a product demo. The curtains open on their own; the room brightens; nothing in frame explains the technology. No remote, phone, wall keypad, tablet, motor, track, or app UI should be visible — including reflections in mirrors, glass, or polished surfaces. If a control would be on the floor or nightstand, keep it out of frame and shoot tight enough that its absence feels natural rather than staged.

## Shot direction

- Locked-off tripod or slider at seated/bed height, 24–35 mm equivalent, no handheld drift.
- Framing: bed or seating in the foreground, window centred, ceiling line visible to show the curtain track is concealed.
- Start in pre-dawn blue light with the curtains closed; let the fabric move slowly and evenly, as a quality motorised track would.
- Let sunrise light spill across the floor and bedding; keep highlights soft, no blown windows.
- One continuous take of 8–12 seconds. No cuts, no speed ramps, no added camera shake.
- Practical light only: real dawn, or a large soft source outside the window. Avoid on-camera LED panels that read as “studio”.
- Grade warm but restrained; retain shadow detail and the cool-to-warm transition.

## Technical delivery

- Duration 8–12 s, seamless loop (first and last frame compatible).
- 1920×1200 or 1600×1000 (16:10), 24 or 25 fps.
- H.264 MP4, high profile, 8–12 Mbps, no audio track.
- Target file size under 6 MB; aim for 3–5 MB.
- Export without burned-in text, letterboxing, or watermarks.
- Save as `public/media/lifestyle/morning-curtains.mp4`.

The homepage is statically rendered, and the film is only wired in when that file exists at build time. After adding it, restart the dev server (or redeploy) so the page picks it up.

## Fallback behaviour (already implemented)

`ExperienceSplit` uses the existing still (`/images/lifestyle/morning.webp`) as the poster and fallback. If the file is absent, fails, or the visitor prefers reduced motion, the still image is shown. Playback starts only when the frame is at least 40% in view and pauses when it leaves, which keeps the loop from consuming bandwidth off-screen.
