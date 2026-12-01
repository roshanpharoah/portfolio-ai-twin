# Character production specification — "Roshan" (THE ROSHAN CHRONICLES)

One consistent protagonist across all seven chapters. **Not seven unrelated designs.**
Visual references are supplied below; **nothing here fabricates finished 3D/audio production assets.**

## Approved visual references (reference only — NOT shipped in-scene)
1. **`chronicles/assets/character/roshan-character-concept.png`** (`1672×941` PNG, user-approved concept board)
   - Contains hero bust, 4 turnaround views (`FRONT`, `SIDE`, `BACK`, `3/4`), 6 expressions, 7 pose studies, details/props, animation checklist, and 7 chapter thumbnails.
2. **`chronicles/assets/character/roshan-turnaround.png`** (`1376×768` PNG, clean studio turnaround derived from reference photo `1691432513528.jpeg` + approved concept board)
   - Clean neutral-studio full-body `FRONT`, `SIDE`, `3/4`, and `BACK` views of the single character.
3. **`chronicles/assets/character/Roshan Coding in a Chair.png`** (`1536×1024` `RGBA` PNG, `1,435,564` bytes; Chapter 01 seated-typing pose concept reference — note: `roshan-sitting-typing-concept.png` was not present on disk)
   - Shows seated-typing pose wearing dark navy hoodie with cyan `</>` symbol, wristwatch, dark cargo joggers, and cream/navy sneakers in a rolling black office chair typing on a silver laptop.
   - Alpha inspection: genuine RGBA transparent background (`1,176,474` pixels at `alpha == 0`, `396,390` semi-transparent/foreground pixels in `1..254`, `0` pixels at `255`).
   - Limitations: chair and laptop (including lid logo) plus sneaker swooshes are baked into the pose, conflicting with separate midground desk/monitor assets; **not ready for runtime compositing**; static concept reference only, not an animation sprite.
4. **Usage rules:**
   - **Do NOT** display the concept board or turnaround sheet inside the movie, use them as backgrounds, or stretch them across the viewport.
   - Treat individual poses and expressions on the sheets as **visual references only**, not ready-to-use animation clips.
   - **Do NOT** claim a static reference image is a rigged 3D character.

## Verified visual identity (keep identical in EVERY chapter)
Inspected directly from `roshan-character-concept.png`, `1691432513528.jpeg`, and `roshan-turnaround.png`:
- **Name & Role:** Roshan B., ~21-year-old South Asian (Indian) B.Tech Computer Science (AI & ML) student at VIT Bhopal.
- **Face & Skin:** Medium-brown complexion (`#c2845c` lit / `#9d613e` shadow), youthful facial proportions, thick natural dark eyebrows, expressive dark brown eyes, straight nose, short trimmed beard and moustache.
- **Hairstyle:** Naturally voluminous curly dark hair (`#181211`–`#281e1c`) framing the crown and forehead with recognizable curl silhouette from front, side, 3/4, and back views.
- **Clothing & Silhouette:**
  - Dark navy/charcoal smart-casual pullover hoodie (`#2b3648`–`#1b2330`) with drawstring hood, kangaroo pocket, mid-forearm pushed-up sleeves, and subtle cyan `</>` coding symbol (`#38bdf8`) on the left chest.
  - Dark charcoal cargo trousers (`#3a3d42`–`#26292e`) with side thigh pockets.
  - Off-white/cream sneakers (`#ece8df`) with navy/blue side stripes/heel tab (`#253858`) and tan/gum sole trim (`#a87c4f`).
  - Optional scene props shown on concept board: dark padded backpack, silver laptop, left-wrist watch.
- **Consistency rules:** One rig, one palette, one face, one hairstyle, one hoodie + `</>` emblem, fixed proportions, and consistent silhouette across every chapter. Expressions and poses change; **identity never changes**.

## Documented expressions (same face; brow/eye/mouth variation only)
- Concept board set: `Neutral`, `Curious`, `Happy`, `Thinking`, `Surprised`, `Determined`.
- Scene extensions: `focused`, `concerned`, `amazed`, `proud`, `listening`, `teaching`.

## Documented poses & animation clips (separate clips; consistent rig)
- **Core turnaround:** `roshan.front`, `roshan.side`, `roshan.34`, `roshan.back`, `roshan.silhouette`.
- **Concept board pose studies:** `Standing`, `Walking`, `Sitting`, `Typing`, `Thinking`, `Looking Up`, `Waving`.
- **Named `AnimationClip` set (for rigged GLB/GLTF or transparent sprite sequences):**
  - `Idle`, `Walk` (8–12 frame cycle + in-place + L/R), `Run`, `Sit` (including sit-down/stand-up transitions), `Type` (hands on keyboard, eyes to screen), `LookAround`, `Point`, `Wave`, `Think`, `Salute`, `Teach`, `TransitionIn`, `TransitionOut`.

## Character asset pipeline & best production method
1. **Recommended 3D production target (planned, not yet supplied):**
   - Build **one** rigged 3D model in Blender from `roshan-turnaround.png` + `roshan-character-concept.png`: `chronicles/assets/character/roshan.glb` / `roshan.gltf` (+ `roshan.blend` + PBR textures).
   - Fixed humanoid skeleton, consistent bind pose, facial blendshapes for the 6+ expressions, and separate named `AnimationClip`s (`Idle`, `Walk`, `Run`, `Sit`, `Type`, `LookAround`, `Point`, `Wave`, `Think`, `Salute`, `TransitionIn`, `TransitionOut`).
   - Loaded via a future **lazy Three.js** adapter (`chronicles.js` stays vanilla HTML/JS with no upfront bundle weight).
2. **2D / 2.5D transparent sprite alternative (planned if 2D pipeline is chosen):**
   - Separate transparent `@1x` + `@2x` PNG/WebP sequences (`roshan.sitting.webp`, `roshan.typing-01..08.webp`, `roshan.walking-01..12.webp`, etc.) or sprite sheet + JSON.
3. **Currently shipped fallback (active today):**
   - Consistent procedural stylized **SVG 2.5D** protagonist (`protagonist()` in `chronicles/chronicles.js`), updated to match Roshan's verified visual identity (voluminous dark curly hair, medium-brown skin, short beard & moustache, dark hoodie with cyan `</>` symbol, dark cargo trousers, off-white/blue sneakers) with seated-to-typing, standing, walking, looking-around, thinking, pointing, and waving states plus `prefers-reduced-motion` static support.
   - **Never baked into environment images**—rendered on its own independent `.rc-layer-char` layer.
