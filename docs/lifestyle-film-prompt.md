# Lifestyle room film — generation prompt

Use with an image-to-video model (Veo, Sora, Runway Gen-4, Kling) or as a director's brief. The goal is one believable morning: curtains opening on their own, sunrise entering, no technology visible.

## Before you generate

- Preferred approach: **image-to-video from the existing still** (`public/images/lifestyle/morning.webp`) so the room matches the site exactly. Crop it to **16:10** first; the source is 1799×1200 (3:2) and the card crops to 16:10.
- Generate **5 seconds**, then extend or generate a second 5-second segment that continues the light, rather than asking one model for a long shot.
- Keep camera motion **off** and motion strength **low–medium**. High motion invents objects and warps fabric.
- Generate several seeds. Curtains are the hardest element; judge physical plausibility, not polish.

## Master prompt (copy-paste)

> Photoreal cinematic architectural film, 16:10, locked-off camera at bed height with a 35 mm lens, absolutely no camera movement. A serene luxury primary bedroom in a South African home at first light. Floor-to-ceiling curtains hang on a concealed motorised track; they begin fully closed and open slowly and evenly over eight seconds, the fabric moving with natural weight and soft folds. Cool pre-dawn blue light fills the room, then warm sunrise light enters through the opening, spreading across crisp white linen bedding, a low oak bench and a pale stone floor; fine dust motes drift in the beam. The bed is neatly made, one ceramic cup sits on a side table. No people, no hands, no remote control, no phone, no tablet, no wall keypad, no visible motor, no curtain track, no wires, no app interface anywhere in frame or in reflections. Only the bed, window, curtains and quiet architecture are visible. Restrained warm grade, soft highlight roll-off, gentle filmic grain, realistic physics, editorial luxury interior photography, calm and understated. Single continuous take, 24 fps, silent.

## Image-to-video prompt (use with the existing still)

> Animate this exact room. Keep the architecture, furniture, camera position, framing and lens unchanged. The only moving element is the curtains: they start closed and open slowly and evenly over eight seconds, the fabric unfolding with natural weight. As they open, warm sunrise light gradually enters, brightening the bed and floor and revealing soft shadows; fine dust drifts in the light. Do not add, remove or move any object. No people, no hands, no remote, phone, tablet, keypad, switch, motor, track, wire or user interface. No camera movement, no cuts, no zoom. Photoreal, gentle filmic grain, restrained warm grade, 16:10, 24 fps, silent.

## Negative prompt

> people, hands, arms, person in bed, remote control, phone, smartphone, tablet, wall keypad, light switch, thermostat, control panel, app UI, screen, visible motor, curtain track, rail, wires, cables, text, letters, watermark, logo, captions, camera movement, pan, tilt, zoom, dolly, handheld shake, cut, transition, fast motion, flicker, strobing, warping, melting fabric, duplicated curtains, extra windows, warped architecture, deformed furniture, cartoon, CGI, video game, HDR glow, lens flare, teal-and-orange grade, oversaturation, fisheye distortion, low resolution, blur.

If the tool has no negative-prompt field, append to the main prompt: *“The room contains only the bed, window, curtains, side table and floor; every control is hidden or outside the frame.”*

## Structured version (for tools with separate fields)

**Subject:** luxury primary bedroom, first light, made bed, floor-to-ceiling curtains, concealed motorised track, pale stone floor, oak bench.

**Action and timing:**
- 0–2 s — curtains closed; cool blue pre-dawn light; room still.
- 2–8 s — curtains open slowly and evenly; sunrise light grows across bedding and floor; dust motes drift.
- 8–10 s — curtains fully open; light holds steady, ready to loop.

**Camera:** locked-off tripod, bed height, 35 mm equivalent, no movement, 16:10.

**Light:** practical sunrise only; cool ambient before opening, warm directional light after; soft highlight roll-off, no blown window.

**Style:** editorial architectural photography, restrained luxury, realistic physics, fine grain, muted warm grade.

**Exclusions:** people, hands, controls, devices, visible hardware, text, logos, camera motion, cuts.

## Optional variants

**Wider room:** “A wider 28 mm view showing the foot of the bed, a linen bench and the window wall; curtains still the only movement; no controls anywhere.”

**Detail insert:** “Close detail of sheer fabric edge and sunlight moving across linen, shallow depth of field, locked-off, no people or devices.” Useful as a second shot if the main take is weak.

## Post-production

Assemble to **8–10 seconds**, 1920×1200, 24 fps. Keep the first and last frames compatible so the loop is invisible; a 0.5–1 s crossfade at the seam is acceptable, a reverse/ping-pong loop is not (the light would run backwards).

```bash
ffmpeg -i take.mov \
  -vf "scale=1920:1200:force_original_aspect_ratio=increase,crop=1920:1200,fps=24" \
  -c:v libx264 -profile:v high -crf 20 -preset slow -pix_fmt yuv420p \
  -movflags +faststart -an \
  public/media/lifestyle/morning-curtains.mp4
```

Target 3–5 MB (never above 6 MB). No audio track. Restrained grade: warm highlights, neutral shadows; avoid the teal-and-orange look.

## Quality check before publishing

- No remote, phone, tablet, keypad, switch, thermostat or UI in any frame — check mirrors, glass and polished floor reflections.
- No visible motor, track, rail or wires.
- Curtains move evenly with real weight; no melting, tearing, duplicated folds or rubbery edges.
- Sunlight direction stays consistent; shadows move plausibly with the opening.
- No people, hands or body parts.
- No text, logos or watermarks.
- No camera movement, cuts or flicker.
- Loop seam invisible; file is 16:10, under 6 MB, silent.
- On the site: plays muted, pauses off-screen, respects reduced motion, and falls back to the still if it fails.

## Reality check

AI video still struggles with fabric continuity and tends to invent a controller or keypad when asked for a “smart bedroom” — which is exactly what this shot must not show. If a generation keeps adding hardware, crop tighter on the window and bed, or commission a real locked-off shoot; a 10-second practical take will always beat a synthetic one for believability.
