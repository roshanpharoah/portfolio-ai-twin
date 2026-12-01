# Exact files & formats to supply (additive; nothing fabricated)

## Character -> `chronicles/assets/character/`
- **Primary reference:** `roshan-character-concept.png` (approved concept board; reference only; not in-scene; not background; not stretched; not rigged-3D). Identity + consistency + rigged GLB/GLTF named-clip reqs: `character-spec.md`.
- Reference views: `roshan.front.svg|png`, `roshan.side.svg|png`, `roshan.back.svg|png`, `roshan.silhouette.svg`.
- Poses/clips (transparent, consistent canvas): `roshan.standing.*`, `roshan.walking-01…12.*` (or sprite sheet + `.json`), `roshan.sitting.*`, `roshan.typing.*`, `roshan.looking-around.*`, `roshan.idle.*`, `roshan.point.*`, `roshan.wave.*`, `roshan.think.*`.
- PNG `@1x`+`@2x` transparent; SVG; **or** AI-generated artwork; **or** `roshan.glb`/`roshan.gltf` + `roshan.blend` + textures (rigged + named clips `Standing/Walking/Sitting/Typing/LookAround`).
- `animation/`: sprite sheets / Lottie / JSON / GLB clips.

## Environments → `chronicles/assets/environments/chapter-0X/`
`background.(webp|png|svg)`, `midground.*`, `foreground.*`, `interactive.*`, `@2x`, `layer.json`, lighting variants `light-*.*`. 
Chapters: `chapter-01` bedroom/desk · `chapter-02` VIT Bhopal · `chapter-03` AI lab · `chapter-04` workshop · `chapter-05` mentoring · `chapter-06` space observatory · `chapter-07` sunrise.

## Sound → `chronicles/assets/sound/chapter-0X/`
- `narration.mp3` (or `.wav`/`.ogg`) **+ `subtitles.json`** cues `[{ "start":0, "end":2.4, "text":"…" }]`.
- `music.mp3`, `ambience.mp3`, `sfx/*.mp3` (e.g. `transition.mp3`, `click.mp3`, `reveal.mp3`, `chime.mp3`).
- `chapter-0X.json` (manifest). Real **licensed or original** audio. **No synthetic-beep/Web-Speech final.**

## Subtitle cues JSON
```json
{ "chapter": 1, "narration": "narration.mp3", "music": "music.mp3",
  "cues": [{ "start": 0.0, "end": 2.3, "text": "Some people know exactly where they are going." }] }
```

## Formats
SVG/PNG/WebP (transparent PNG `@2x`), MP3/WAV/OGG, JSON, GLB/GLTF, `.blend`. No fabricated art; no placeholder stock.