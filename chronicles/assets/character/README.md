# Character assets & references

## Visual references (reference only — NOT rendered in-scene)
- `roshan-character-concept.png` — user-approved concept board (`1672×941` PNG).
- `roshan-turnaround.png` — clean 4-view (`FRONT`, `SIDE`, `3/4`, `BACK`) stylized 3D turnaround sheet (`1376×768` PNG) derived from `1691432513528.jpeg` and `roshan-character-concept.png`.
- `Roshan Coding in a Chair.png` — Chapter 01 seated-typing pose concept reference (`1536×1024` `RGBA` PNG, `1,435,564` B; note: `roshan-sitting-typing-concept.png` was not found on disk).
  - Alpha/transparency: genuinely transparent background (`1,176,474` pixels at `alpha == 0`, `396,390` pixels in `1..254`, `0` pixels at `255`).
  - Limitations: chair and laptop (with lid logo) plus sneaker swooshes are baked into the image, not isolated from props; not ready for runtime compositing; concept reference only, not an animation sprite.

Do **not** display these sheets inside the movie, stretch them, use them as backgrounds, or claim a static image is a rigged 3D character.

## Production character assets (planned — not yet supplied)
- Rigged 3D model: `roshan.glb` / `roshan.gltf` (+ `roshan.blend` + textures) with named `AnimationClip`s (`Idle`, `Walk`, `Run`, `Sit`, `Type`, `LookAround`, `Point`, `Wave`, `Think`, `Salute`, `TransitionIn`, `TransitionOut`), **or**
- Transparent 2D pose/clip sequences (`roshan.sitting.*`, `roshan.typing.*`, `roshan.walking-01..12.*`, etc.).

## Current runtime state
Until production character sprites or a rigged `roshan.glb` are supplied, `chronicles/chronicles.js` renders the consistent procedural stylized-SVG 2.5D fallback on its own independent `.rc-layer-char` layer (matching the verified visual identity in `../character-spec.md`).
