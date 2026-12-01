# CHAPTER 01 — SEATED CHARACTER COMPOSITING QA

**Inspected Asset:** [`chronicles/assets/character/Roshan Coding in a Chair.png`](../assets/character/Roshan%20Coding%20in%20a%20Chair.png)  
**Scene Targets:**  
- Background (`1376×768`): [`chronicles/assets/environments/chapter-01/background.webp`](../assets/environments/chapter-01/background.webp) (`.rc-layer-bg`, `z-index: 0`)  
- Midground (`1376×768` RGBA): [`chronicles/assets/environments/chapter-01/midground.webp`](../assets/environments/chapter-01/midground.webp) (`.rc-layer-mg`, `z-index: 1`)  
- Runtime slot: `.rc-layer-char` (`z-index: 2`) / `.rc-ch1-hero-slot` (`left: 29.5%; top: 27%; width: 24.5%; height: 63%`) in [`chronicles.css`](../chronicles.css#L141-L146)

**Status of Existing Application:** Runtime JavaScript ([`chronicles.js`](../chronicles.js)), CSS ([`chronicles.css`](../chronicles.css)), and original character files were **not modified**.

---

## Final Decision

> **`Reference only; regenerate without laptop/chair.`**

Even if minor alpha-matte cleanup were applied, the image cannot be integrated into Chapter 01 runtime because a **silver Apple-branded laptop**, an **angled rolling office chair**, and **branded sneaker swooshes** are baked into a sideways 3/4 lap-typing pose that directly contradicts the wooden study desk, glowing desktop monitor, desktop keyboard, and straight-on front perspective of `midground.webp`.

---

## 1. Alpha Quality Inspection

### Measured Properties (`1536×1024`, `PNG`, `RGBA`, `1,435,564` bytes)
| Metric | Value | Percentage of `1,572,864` px | Notes |
| --- | ---: | ---: | --- |
| Transparent (`A = 0`) | `1,176,474` | `74.798%` | Genuine background transparency |
| Very faint haze / dust (`A = 1..15`) | `17,787` | `1.131%` | Mean luma `53.67` (`46.44%` dark `<45`, `0%` `>200`) |
| Low semi-alpha (`A = 16..63`) | `2,586` | `0.164%` | Hair curl tips, casters, edge transitions |
| Mid semi-alpha (`A = 64..127`) | `2,385` | `0.152%` | Anti-aliased silhouette edge band |
| High semi-alpha (`A = 128..191`) | `2,655` | `0.169%` | Anti-aliased silhouette edge band |
| Near-opaque fringe (`A = 192..239`) | `4,438` | `0.282%` | Tight outer rim |
| Sub-peak interior (`A = 240..253`) | `363,452` | `23.108%` | Dominated by `A = 253` (`289,479`) and `A = 252` (`50,347`) |
| Peak interior (`A = 254`) | `3,087` | `0.196%` | Maximum alpha in the entire file is `254` |
| Strictly opaque (`A = 255`) | **`0`** | **`0.000%`** | Entire character body allows ~0.4%–1.2% bleed-through |

* **Alpha extrema:** `(0, 254)` — sampled solid interiors (hair `(34, 21, 29, 253)`, forehead skin `(213, 128, 90, 253)`, hoodie `(36, 31, 54, 253)`, cargo pants `(75, 55, 66, 253)`, chair backrest `(54, 59, 95, 253)`) sit at `A = 253` rather than `255`.
* **Bounding box inflation & stray pixels:**
  * `BBox (A > 0)`: `(0, 7, 1426, 1008)` (`1426×1001` px)
  * `BBox (A > 15)`: `(422, 11, 1150, 1000)` (`728×989` px)
  * **`628` non-zero alpha pixels** (`A = 1..15` background dust/smudges) sit completely outside the tight `728×989` silhouette—most visibly a faint magenta haze cluster to the upper-right of the character (`x ≈ 1080..1190, y ≈ 150..260`) and stray flecks stretching out to `x = 0` and `x = 1426` (visible in [`03-alpha-heatmap.png`](character-qa/03-alpha-heatmap.png)).

### Edge & Boundary Visual Inspection
Inspected in [`01-composite-white.png`](character-qa/01-composite-white.png), [`02-composite-black.png`](character-qa/02-composite-black.png), [`03-alpha-heatmap.png`](character-qa/03-alpha-heatmap.png), and zoomed crops in [`04-edge-crops-sheet.png`](character-qa/04-edge-crops-sheet.png):

1. **Hair curls:** Visually clean overall silhouette on both white and black with soft feathering and dark-navy ambient tint that sits naturally on dark backgrounds (`02-composite-black.png`). Tiny outer curl gaps drop into `A = 16..127` with minor `1–3 px` dark-tinted fringe on white, plus scattered `A = 1..15` haze around the crown.
2. **Hoodie edges (`</>` emblem):** Smooth `1–3 px` anti-aliased edge with dark navy color containment (mean edge luma `60.51` across `A = 16..180`; only `2` pixels `>200`). Zero bright white halo on black; slight softness visible at extreme zoom on pure white.
3. **Hands & laptop edge:** Hands rest naturally on the laptop deck with clean edges between fingers and dark hoodie cuffs. Along the angled silver laptop lid edge, a narrow `1–3 px` `A = 1..15` fringe is visible in the heatmap (`03-alpha-heatmap.png`), and the laptop lid includes a baked **Apple-style logo**.
4. **Shoes:** Crisp outer edges around cream/navy soles and laces, **zero ground contact shadow**, and a `2–5 px` faint `A = 1..15` haze underneath the soles. Both sneakers display baked **Nike-like dark navy swooshes**.
5. **Chair boundaries:** Noticeable `3–8 px` low-alpha (`A = 1..15`) halo/feathering wraps around the 5-star base, casters, pneumatic stem, height lever, armrest, and curved backrest. Additionally, the chair's "mesh" backrest is solid (`A = 253`) rather than open/semi-transparent mesh.

---

## 2. Scene Compatibility (`1376 × 768` Chapter 01 Layout)

Inspected in [`05-scene-composite-bg-only.png`](character-qa/05-scene-composite-bg-only.png), [`06b-composite-midground-only.png`](character-qa/06b-composite-midground-only.png), [`06-scene-composite-css-slot.png`](character-qa/06-scene-composite-css-slot.png), and [`07-scene-compatibility-comparison.png`](character-qa/07-scene-compatibility-comparison.png):

1. **Chair duplication / conflict:**
   * `midground.webp` intentionally omits a chair and leaves an open under-desk span (`x = 376..852`, width `476 px` at `y = 560`). So the chair does not duplicate another chair prop, **but** its elevated 3/4 camera-right perspective clashes with the straight-on front perspective of the wooden desk (`front legs at y = 400..717`, desk surface `y ≈ 380..415`), making Roshan appear pulled back and turned sideways *next to* rather than *seated into* the desk.
2. **Laptop vs. Desktop Monitor & Keyboard conflict:**
   * **Yes — major conflict.** Chapter 01 revolves around Roshan working at the desk's glowing cyan **Monitor** (`.rc-hotspot-monitor`: `left: 40.4%..60.1%, top: 15.2%..37.6%`), **Keyboard**, and **Handwritten Notes** (`.rc-hotspot-notes`: `left: 22.0%..41.0%, top: 43.4%..52.0%`), leading into the GSAP `#rc-portal-fx` monitor expansion.
   * In `Roshan Coding in a Chair.png`, Roshan holds a **silver laptop on his lap** and looks down/right at the laptop rather than up at the desktop monitor or onto the desktop keyboard. Placing him at `.rc-ch1-hero-slot` (`z-index: 2`, in front of the desk) puts the baked laptop directly below the desktop keyboard and puts his head/chair across the lower-left monitor corner and left notebook hotspot (`06-scene-composite-css-slot.png`, `06b-composite-midground-only.png`).
3. **Natural positioning at the desk:**
   * **In front of desk (`z-index: 2`, top panel of `07-scene-compatibility-comparison.png`):** When centered beneath the monitor at realistic ergonomic scale (`485 px` tall against the `317 px` tall under-desk legroom / `717 px` floor line), his head overlaps the bottom edge of the monitor screen and his hands stay on the laptop in his lap—unreachable from the desk surface (`y ≈ 385 px`).
   * **Behind desk (`z < 1`, bottom panel of `07-scene-compatibility-comparison.png`):** Cannot work either—the desk's solid wooden modesty panel (`y = 400..568`) and the monitor stand/screen occlude his torso, laptop, and almost his entire face.
4. **Proportions & Framing fit (`1536×1024` vs. `1376×768`):**
   * Native `1536×1024` (`3:2` aspect ratio) carries heavy horizontal padding (`~47%` empty transparent space around the `728×989` tight bbox) and differs from the `16:9` stage (`1376×768`).
   * **Positive takeaway for reference:** Character identity (curly hair, short beard, facial proportions, dark hoodie with `</>` chest symbol, wristwatch, cargo trousers) and dual lighting (warm amber rim on viewer-left/back shoulder matching the desk lamp; cool cyan/blue fill from viewer-right/front) align closely with the Chapter 01 palette.

---

## 3. Generated QA Previews (`chronicles/production/character-qa/`)

| File | Purpose |
| --- | --- |
| [`01-composite-white.png`](character-qa/01-composite-white.png) | Full `1536×1024` composite over pure `#FFFFFF` (checks dark fringes & silhouette cleanliness) |
| [`02-composite-black.png`](character-qa/02-composite-black.png) | Full `1536×1024` composite over pure `#000000` (checks bright halos & stray semi-alpha dust) |
| [`03-alpha-heatmap.png`](character-qa/03-alpha-heatmap.png) | Alpha channel classification map showing `A=0`, `A=1..15` stray halo/dust, edge bands, and interior `A=252..254` ceiling (`0` px at `255`) |
| [`04-edge-crops-sheet.png`](character-qa/04-edge-crops-sheet.png) | Side-by-side detail crops on white, black, and alpha matte for hair curls, hoodie, hands/laptop, sneakers, and chair casters |
| [`05-scene-composite-bg-only.png`](character-qa/05-scene-composite-bg-only.png) | `1376×768` Chapter 01 background-only composite testing environment lighting & perspective match |
| [`06b-composite-midground-only.png`](character-qa/06b-composite-midground-only.png) | `1376×768` Chapter 01 midground-only composite exposing monitor/notes occlusion & laptop vs. keyboard prop clash |
| [`06-scene-composite-css-slot.png`](character-qa/06-scene-composite-css-slot.png) | `1376×768` full BG+MG+Character composite inside `.rc-ch1-hero-slot` with monitor/slot bounding overlays |
| [`07-scene-compatibility-comparison.png`](character-qa/07-scene-compatibility-comparison.png) | 2-up comparison at natural ergonomic scale (`485 px` height): `z=2` in front of desk vs. `z<1` behind desk |

---

## 4. Recommendations (Do Not Integrate As-Is)

1. **Keep the current procedural SVG `protagonist(..., { variant: 'desk-34' })` active** in Chapter 01 until a compatible replacement is produced.
2. **Keep `Roshan Coding in a Chair.png` strictly as visual reference (`inScene: false`)** for face likeness, curly hair silhouette, hoodie fold detail, and amber/cyan rim-light balance.
3. **If regenerating a seated 2D/3D asset for Chapter 01:**
   * **Remove the laptop completely** (and avoid third-party logos such as the Apple lid logo or Nike sneaker swooshes).
   * **Separate or re-orient the seat/character for the actual desk:** Either render Roshan **facing into the desk** (rear-3/4 or side-3/4 seated posture matching the straight-on desk plane) with forearms raised to desktop keyboard height rather than lap height, **or** split the desk/chair layers so the chair sits naturally in front/under the desk while Roshan's gaze tracks the **desktop cyan monitor** (`midground.webp`) rather than looking downward at his knees.
   * **Clean matte requirements for any runtime PNG/WebP:** Trim empty padding tightly around the character, verify `A = 255` opaque solid interior pixels (`0` unwanted semi-transparency inside body/garments), and ensure `A = 0` everywhere outside the silhouette edge (`0` stray `1..15` alpha dust).
