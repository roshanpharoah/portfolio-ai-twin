# Character Sheet Inspection Report — `download (6).png`

**Inspected file:** `chronicles/assets/character/download (6).png`  
**Preservation:** Original file left untouched on disk as a visual reference only. Existing Chapter 01 implementation was not modified.

---

## 1. Verified Image Properties

Inspected visually and programmatically via Python/Pillow (`PIL.Image`):

| Property | Verified Value |
| :--- | :--- |
| **File path** | `chronicles/assets/character/download (6).png` |
| **File size** | `2,423,951` bytes |
| **Format** | `PNG` |
| **Dimensions** | `1672 × 941` px (`1,573,352` total pixels) |
| **Color mode** | `RGB` (24-bit, no alpha channel) |
| **PNG `info` metadata** | `[]` (no `transparency` chunk) |
| **Alpha channel check** | Converted to `RGBA`: `alpha` extrema `(255, 255)`; `0` transparent pixels (`alpha == 0`); `0` semi-transparent pixels (`1..254`); `1,573,352` opaque pixels (`alpha == 255`) |
| **SHA-256** | `fa31daddf262ce7b5b8c7ee971b5215e329448f23d69acd3d131a80078d2422a` *(byte-for-byte identical to `chronicles/assets/character/roshan-character-concept.png`)* |

---

## 2. Transparency & Background Assessment

- **Is transparency genuine?** **No.** The image is an opaque `RGB` PNG with zero alpha transparency.
- **Is there a checkerboard background?** **No.** Top-left and interior background samples are dark cosmic/navy UI backdrop pixels (e.g., `(16..91, 9..56, 13..74)`), with glowing thin card borders, warm floor gradients, and concrete seating blocks rendered behind the characters.
- **Conclusion:** Neither genuine alpha transparency nor a clean separable studio backdrop is present.

---

## 3. Pose Crop Coordinates (`1672 × 941` Canvas)

Measured from column/row intensity profiles and verified visually against an overlay on `download (6).png`:

### `POSES & ANIMATIONS` Strip
| Label on Sheet | Crop Box `(x1, y1, x2, y2)` | Size `(W × H)` | Notes |
| :--- | :--- | :--- | :--- |
| `Standing` | `(58, 496, 130, 720)` | `72 × 224` px | Hands in hoodie pocket, dark backdrop |
| `Walking` | `(182, 496, 278, 720)` | `96 × 224` px | Mid-stride side-3/4 with backpack |
| `Sitting` | `(332, 506, 466, 720)` | `134 × 214` px | Seated on gray stone block (`x=314..495`) holding small device |
| `Typing` | `(496, 526, 636, 720)` | `140 × 194` px | Seated on stone block with silver laptop; block overlaps `Sitting` block |
| `Thinking` | `(680, 504, 780, 720)` | `100 × 216` px | Seated on dark block, chin resting on right hand |
| `Looking Up` | `(832, 496, 916, 720)` | `84 × 224` px | Standing, slight upward gaze |
| `Waving` | `(980, 496, 1090, 720)` | `110 × 224` px | Standing, left hand raised |

### `CHARACTER REFERENCE` Turnaround Panel
| View | Crop Box `(x1, y1, x2, y2)` | Size `(W × H)` |
| :--- | :--- | :--- |
| `FRONT` | `(692, 55, 808, 425)` | `116 × 370` px |
| `SIDE` | `(824, 55, 900, 425)` | `76 × 370` px |
| `BACK` | `(932, 55, 1040, 425)` | `108 × 370` px |
| `3/4` | `(1054, 55, 1158, 425)` | `104 × 370` px |

### `EXPRESSIONS` Grid
- `Neutral`: `(1208, 52, 1348, 224)` (`140 × 172` px)
- `Curious`: `(1356, 52, 1498, 224)` (`142 × 172` px)
- `Happy`: `(1504, 52, 1644, 224)` (`140 × 172` px)
- `Thinking`: `(1208, 260, 1348, 424)` (`140 × 164` px)
- `Surprised`: `(1356, 260, 1498, 424)` (`142 × 164` px)
- `Determined`: `(1504, 260, 1644, 424)` (`140 × 164` px)

---

## 4. Extraction Risks

Clean transparent extraction from `download (6).png` is **not reliable** for production runtime use due to:
1. **Dark-on-dark edge bleeding:** Curly dark hair (`RGB ~18–38`) and the dark charcoal/navy hoodie (`RGB ~26–48`) sit directly over a dark navy/violet card background (`RGB ~18–55`), so automated background removal risks eroding hair curls, shoulder edges, and trouser silhouettes.
2. **Low sprite resolution:** Seated poses measure only `100–140 × 194–224` px, which softens and pixelates when composited over the `1376 × 768` Chapter 01 environment.
3. **Baked blocks, props, and shadows:** `Sitting`, `Typing`, and `Thinking` include baked concrete blocks and cast floor shadows; `Typing` includes a baked silver laptop on Roshan's lap (conflicting with the separate desk/keyboard/monitor in `chapter-01/midground.webp`); and the `Sitting`/`Typing` stone blocks overlap horizontally.
4. **Missing Chapter 01 desk-ready poses:** The sheet does not include clean, un-occluded desk poses for `seated idle` (without phone/stone block), `seated looking at monitor`, or `leaning forward`.

---

## 5. Proposed Extraction Plan & Recommendation for Chapter 01 Poses

Because slicing and matting `download (6).png` risks damaging hair/hoodie edges and produces low-resolution cutouts with baked props, **do not extract runtime sprites from this sheet.** Instead, keep `download (6).png` as a visual reference and **generate individual studio-isolated pose images** (minimum `768–1024` px tall, uniform neutral studio backdrop or clean alpha, consistent 3/4-right desk angle without baked desk/laptop/stone block) matching the verified identity in `download (6).png` and `roshan-turnaround.png`:

| Chapter 01 Pose | Sheet Status | Recommended Production Method | Recommended Filename (`chronicles/assets/character/`) |
| :--- | :--- | :--- | :--- |
| **Seated idle** | Partial reference (`Sitting` has stone block + phone + backpack) | Generate individual isolated 3/4 seated pose (no chair/block occlusion or matching Chapter 01 chair) | `roshan.sitting-idle.webp` *(+ `.png` archive)* |
| **Seated looking at monitor** | Not on sheet (only standing `Looking Up`) | Generate individual isolated 3/4 seated pose gazing toward monitor | `roshan.sitting-looking-monitor.webp` *(+ `.png` archive)* |
| **Seated typing** | Partial reference (`Typing` has baked laptop + stone block + backpack) | Generate individual isolated 3/4 seated typing pose with hands positioned for desk keyboard (no baked laptop) | `roshan.sitting-typing.webp` *(+ `.png` archive)* |
| **Leaning forward** | Not on sheet | Generate individual isolated 3/4 seated attentive lean-forward pose | `roshan.leaning-forward.webp` *(+ `.png` archive)* |
| **Thinking** | Partial reference (`Thinking` has stone block + front angle) | Generate individual isolated 3/4 seated thinking pose (chin resting on hand) | `roshan.thinking.webp` *(+ `.png` archive)* |

*(Long-term alternative: rig a single `chronicles/assets/character/roshan.glb` model with named clips `Sit`, `LookAround`, `Type`, `Think`, etc., as documented in `chronicles/character-spec.md`.)*

---

## 6. Runtime Integration Readiness

- **Ready for runtime integration?** **No.**
- `chronicles/assets/character/download (6).png` is a composite concept board (`RGB`, no alpha channel, low per-pose resolution, baked props/shadows) and **must not** be used as a runtime animation sprite or in-scene asset.
- Preserve `download (6).png` untouched as a reference while Chapter 01 continues using its independent `.rc-layer-char` procedural SVG fallback until individual transparent pose assets (or a rigged `roshan.glb`) are generated and verified.
