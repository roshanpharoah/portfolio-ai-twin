# CHAPTER 01 — UPPER-BODY CHARACTER PRODUCTION SPEC

**Context:**  
The previous full-body candidate [`roshan-ch01-seated-typing-candidate.jpg`](../assets/character/roshan-ch01-seated-typing-candidate.jpg) (audit in [`CHAPTER-01-SEATED-CHARACTER-REGENERATION.md`](CHAPTER-01-SEATED-CHARACTER-REGENERATION.md)) proved that an opaque `RGB` `.jpg` fails transparency requirements and a chairless full-body figure placed in `.rc-layer-char` (`z-index: 2`) in front of [`midground.webp`](../assets/environments/chapter-01/midground.webp) creates a mid-air levitation artifact. This document refines the production target to a **genuine transparent `RGBA` PNG waist-up seated character** aligned to the `1376×768` Chapter 01 scene.

**Important Honesty Note on Tooling & Existing State:**  
- The built-in workspace `image-generator` tool emits opaque `RGB` `.jpg` images only and **cannot** natively output a transparent `32-bit RGBA` PNG. Because unreliable background removal and fake `.jpg -> RGBA` conversion are strictly rejected, **no fabricated transparent PNG has been created**. Use the prompt and specifications below in an external transparent-capable render pipeline (e.g., Blender 3D with `Film > Transparent` -> RGBA PNG, or a native RGBA-output generator).
- Runtime code ([`chronicles.js`](../chronicles.js), [`chronicles.css`](../chronicles.css)), timing, interactions, existing character references, and QA outputs (`01`–`09`) remain untouched.

---

## 1. Final Generation Prompt

Supply [`roshan-character-concept.png`](../assets/character/roshan-character-concept.png), [`roshan-turnaround.png`](../assets/character/roshan-turnaround.png), and [`Roshan Coding in a Chair.png`](../assets/character/Roshan%20Coding%20in%20a%20Chair.png) as character likeness/outfit references, and [`midground.webp`](../assets/environments/chapter-01/midground.webp) + [`background.webp`](../assets/environments/chapter-01/background.webp) for Chapter 01 lighting direction:

```text
Stylized 3D animated feature-film character render of Roshan (exact visual identity matching the approved reference sheets: ~21-year-old South Asian man, medium-brown complexion, naturally voluminous dark curly hair, youthful facial proportions, thick dark eyebrows, expressive dark eyes, short trimmed beard and moustache).

Costume:
- Smart-casual dark navy-charcoal pullover hoodie with kangaroo pocket, hood resting neatly behind collar, mid-forearm pushed-up sleeves, and a subtle cyan `</>` coding emblem on the left chest.
- Matte dark smartwatch on left wrist only (nothing on right wrist).
- Upper portion of dark charcoal cargo trousers visible at waist only.
- ZERO third-party brand logos anywhere.

Framing & Pose (Upper-Body / Waist-Up):
- Seated posture framed strictly from the waist/hip belt line upward (do NOT include thighs, knees, shins, or sneakers).
- Three-quarter side view positioned left-of-center and facing upper-right/center-right toward an unseen desktop monitor on camera-right.
- Head tilted slightly upward/right with a focused, curious expression gazing toward eye-level monitor height (NOT looking down into his lap).
- Shoulders angled comfortably toward the desk; both forearms extended smoothly forward to desk-surface level with natural shoulder/elbow anatomy.
- Both hands positioned cleanly in a relaxed curved typing posture hovering just above an unseen horizontal desktop keyboard, with accurate 5-finger anatomy and zero detached skin/cloth artifacts beneath the wrists or arms.
- Clean horizontal/rounded lower-torso termination below the hoodie hem/waistband so the waist can be tucked cleanly behind or aligned against the study desk boundary.

Lighting (matching Chapter 01 night bedroom):
- Soft warm amber rim illumination along his viewer-left back, hair curls, and left shoulder (matching the warm desk lamp).
- Soft cool cyan monitor bounce light illuminating his face, front hair curls, fingers, and dark navy hoodie chest.

Critical Exclusions (DO NOT RENDER):
- NO laptop.
- NO office chair, backrest, armrest, or stool.
- NO wooden desk, table, keyboard, mouse, monitor, lamp, books, or notes.
- NO background room, walls, floor, ground shadow, or studio grey backdrop.
- NO legs or shoes.
- NO third-party logos.

Technical Output:
- True 32-bit RGBA PNG with genuine alpha transparency (A = 0 everywhere outside silhouette, A = 255 solid opaque across character interior, clean 1–3 px anti-aliased hair curl & cuff edges with zero dark or grey halo).
```

---

## 2. Exact Scene Positioning Measurements (`1376 × 768` Chapter 01 Frame)

Measured directly on [`midground.webp`](../assets/environments/chapter-01/midground.webp) and documented in [`chronicles/production/character-qa/09-upper-body-placement-grid.png`](character-qa/09-upper-body-placement-grid.png):

### Existing Landmark & Hotspot Coordinates (`1376 × 768`)
| Element | Pixel Bounds `(x1, y1) -> (x2, y2)` | Percentage Bounds (`left / top / w / h`) | Notes |
| --- | --- | --- | --- |
| **Desk Lamp** | `(315, 100) -> (445, 340)` | `22.9%–32.3% X`, `13.0%–44.3% Y` | Warm key/rim source on left |
| **Upright Books + Mug** | `(447, 210) -> (553, 333)` | `32.5%–40.2% X`, `27.3%–43.4% Y` | Between lamp and monitor |
| **`.rc-hotspot-monitor`** | `(556, 117) -> (827, 289)` | `left: 40.4%, top: 15.2%, w: 19.7%, h: 22.4%` | Interactive terminal screen |
| **`.rc-hotspot-notes`** | `(303, 333) -> (564, 399)` | `left: 22.0%, top: 43.4%, w: 19.0%, h: 8.6%` | Open spiral notebook + loose sheet |
| **Keyboard** | `(590, 335) -> (795, 375)` | `42.9%–57.8% X`, `43.6%–48.8% Y` | Typing target center at `~50.4% X, 46.2% Y` |
| **Desk Front Bevel Lip** | `(234, 405) -> (1142, 422)` | `17.0%–83.0% X`, `52.7%–55.0% Y` | Horizontal wood front edge across desk |
| **`.rc-hotspot-notes2`** | `(875, 324) -> (1071, 399)` | `left: 63.6%, top: 42.2%, w: 14.2%, h: 9.8%` | Right-side math notes |

### Recommended Character Target Slot & Scale
To maintain natural human head scale (`~105–120 px` tall relative to the `172 px`-tall 27" monitor screen), align typing fingertips to the keyboard (`x ≈ 43%..51%, y ≈ 44%..48%`), keep `.rc-hotspot-monitor` (`>= 40.4% X, <= 37.6% Y`) completely unobstructed, and preserve `.rc-hotspot-notes`:

- **Slot bounding box (`1376×768` stage):**
  - `left: 28.0%` (`385 px`) to `right: 52.0%` (`715 px`) -> **width `24.0%` (`~330 px`)**
  - `top: 23.0%` (`177 px`) to `bottom/waist: 61.5%` (`472 px`) -> **height `38.5%` (`~295 px`)**
- **Internal feature anchor points inside the slot:**
  - **Crown of curly hair & face:** `x ≈ 31.5%..40.0%` (`433..550 px`), `y ≈ 23.0%..38.0%` (`177..292 px`) — sits cleanly **to the left of the Monitor (`40.4%`)** and **to the right of the Lamp (`32.3%`)**, remaining fully visible and catching warm amber lamp rim on left + cyan screen light on right.
  - **Fingertips / typing hands:** extend right across the gap below the monitor stand to **`x ≈ 43.0%..51.5%` (`592..709 px`), `y ≈ 43.5%..47.5%` (`334..365 px`)**, resting directly over the left/center keys of the **Keyboard** (`42.9%..57.8%`).
  - **Shoulders & upper chest:** `x ≈ 29.0%..40.5%`, `y ≈ 38.0%..52.0%`. Note geometrically: the existing CSS `.rc-hotspot-notes` covers `22.0%..41.0% X, 43.4%..52.0% Y` (spanning right up to the coffee mug). Keep `.rc-layer-char { pointer-events: none; }` so clicks never block Notes, and angle the 3/4 chest slightly further right (`torso X ≈ 35%..43%` leaning forward toward keyboard) or tighten `.rc-hotspot-notes` left/right padding if needed during later UI polish so the open notebook stays readable (`x ≈ 22%..36%`).
  - **Lower-torso concealment geometry (IMPORTANT architectural note):** Because `midground.webp` renders the wooden desk as a single flat `RGBA` layer (`z-index: 1`) while `.rc-layer-char` renders above it (`z-index: 2`), placing the waist edge at `y = 53.5%..61.5%` over the wooden desk front apron requires **either**:
    1. Splitting a thin foreground desk-top/keyboard strip (`y ≈ 46%..55%`) or clipping/masking the lower waist line cleanly at the desk front lip (`y = 53.5% = 411 px`) if positioned *behind/under* the desk bevel (with forearms extending *above* the mask onto the keyboard at `y = 43.5%..47.5%`), **or**
    2. Using a subtle foreground depth vignette / separate chair backrest element behind the waist (`y = 48%..62%`) so the waist does not terminate awkwardly in open space over the wood panel.

---

## 3. Required Output Dimensions

* **Recommended Asset Canvas (tightly cropped, no wasted transparent margins):**
  * **1x runtime WebP / PNG target:** `360 × 320` px to `420 × 380` px (or `2x` master **`720 × 640` px** to **`840 × 760` px** `RGBA` PNG for crisp GSAP camera zoom `1.00 -> 1.14` without upscaling blur).
  * *(Alternative full-stage overlay format)*: Exact `1376 × 768` (`@1x`) or `2752 × 1536` (`@2x`) pre-positioned `RGBA` PNG with the character painted directly in the `(385, 177) -> (715, 472)` pocket so `left: 0; top: 0; width: 100%; height: 100%` aligns pixel-for-pixel with `midground.webp`.
* **Padding rule:** If delivered cropped rather than full-stage `1376×768`, keep padding `<= 16 px` on top/left/right and clean bottom termination at waist level (`>= 60%` horizontal/vertical active pixel fill — unlike the previous `1536×1024` sheet which wasted ~47% width).

---

## 4. Transparency Verification Criteria

Every candidate must pass automated Python/Pillow verification and visual inspection before entering [`manifest.json`](../assets/manifest.json) as a runtime asset:

1. **Color mode & genuine alpha channel:** `Image.format == "PNG"` (master) / `"WEBP"` (runtime), `mode == "RGBA"`, `getbands() == ('R', 'G', 'B', 'A')`.
2. **True clear background (`A = 0`):** Every background pixel outside the tight character silhouette (`1–3 px` beyond anti-aliased edge) must equal `A = 0`. **Zero** faint dust pixels (`A = 1..15`) floating outside the figure (`0` out-of-bounds pixels).
3. **True opaque interior (`A = 255`):** Solid interior surfaces (skin, hoodie fabric, `</>` print, watch, cuffs, inner hair mass) must reach `A = 255` — **never** capped at `252–254` across the body.
4. **Hair curl edge fidelity:** Inspect `2x–3x` zoomed crops of the curly crown composited over both `#000000` and `#FFFFFF`:
   - Zero grey or white matte halo on `#000000`.
   - Zero heavy dark crushed blockout or ragged step-aliasing on `#FFFFFF`.
5. **No detached fragments:** Zero stray isolated pixel islands under wrists, fingers, shoulders, curls, or below the waist cutoff (`connected components == 1` for main character at `A > 15`).
6. **Anatomy & clean exclusions:** Exactly 5 separated natural fingers per hand, smartwatch strictly on the **left** wrist, zero third-party logos, zero baked chair/laptop/desk/keyboard/monitor pixels.

---

## 5. Integration Readiness Checklist

Do **not** modify runtime code until every box below passes on the actual delivered asset:

- [ ] **Asset file exists on disk** as a genuine `32-bit RGBA` PNG (e.g., `chronicles/assets/character/roshan-ch01-seated-upper.png` + optimized runtime `.webp`) — never a re-saved `.jpg`.
- [ ] **Pillow alpha histogram verified:** `A = 0` background clean, `A = 255` solid interior present, `0` out-of-bounds haze pixels (`A = 1..15` outside silhouette == `0`).
- [ ] **Compositing QA previews generated and visually inspected** against `#FFFFFF`, `#000000`, `background.webp`, and `midground.webp` (saved under `chronicles/production/character-qa/`).
- [ ] **Hotspot & desk alignment verified at `1376×768` (desktop) and mobile viewport:**
  - Head & curls sit cleanly left of `.rc-hotspot-monitor` (`< 40.4%`) and right of Desk Lamp (`> 32.3%`).
  - Typing fingers align over Keyboard (`42.9%..57.8% X, 43.6%..48.8% Y`).
  - Open notebook / Notes cue remains visually legible and clickable.
  - Lower waist termination looks physically grounded against the desk/foreground vignette with zero mid-air cut.
- [ ] **Motion & accessibility plan verified:** Supports Chapter 01 `sit looking-around` -> `sit` -> `sit typing` visual beat readability (either discrete expression/typing variants or subtle CSS breathing/tilt) and respects `prefers-reduced-motion: reduce`.
- [ ] **Manifest updated honestly** ([`chronicles/assets/manifest.json`](../assets/manifest.json)) only after verification passes.
