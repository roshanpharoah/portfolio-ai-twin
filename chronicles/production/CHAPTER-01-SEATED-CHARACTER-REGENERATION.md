# CHAPTER 01 — SEATED TYPING CHARACTER REGENERATION SPEC

**Reviewed References:**
- [`chronicles/character-spec.md`](../character-spec.md)
- [`chronicles/production/SEATED-TYPING-COMPOSITING-QA.md`](SEATED-TYPING-COMPOSITING-QA.md)
- [`chronicles/assets/manifest.json`](../assets/manifest.json)

**Baseline Asset:** [`chronicles/assets/character/Roshan Coding in a Chair.png`](../assets/character/Roshan%20Coding%20in%20a%20Chair.png) (`REFERENCE ONLY — REGENERATE WITHOUT LAPTOP/CHAIR`).  
**Runtime Status:** [`chronicles.js`](../chronicles.js), [`chronicles.css`](../chronicles.css), [`protagonist()`](../character-spec.md#L50), scene timing, interactions, all existing references, and all existing QA previews (`01`–`07`) remain completely unchanged.

---

## 1. Final Image-Generation Prompt

Use the prompt below with [`roshan-character-concept.png`](../assets/character/roshan-character-concept.png) and [`roshan-turnaround.png`](../assets/character/roshan-turnaround.png) as character identity locks, and [`midground.webp`](../assets/environments/chapter-01/midground.webp) / [`background.webp`](../assets/environments/chapter-01/background.webp) as the target lighting and perspective reference:

```text
Stylized 3D animated feature-film character render of Roshan (same identity as the approved reference sheet: ~21-year-old South Asian man, medium-brown skin, naturally voluminous dark curly hair, youthful facial proportions, thick dark eyebrows, expressive dark eyes, short trimmed beard and moustache).

Outfit: smart-casual dark navy-charcoal pullover hoodie with mid-forearm pushed-up sleeves, kangaroo pocket, and subtle cyan `</>` emblem on the left chest; left-wrist matte dark smartwatch (no watch on right wrist); dark charcoal cargo trousers; clean off-white/cream and navy sneakers with tan soles and ZERO brand logos or swooshes.

Pose & Camera Angle:
- Seated full-body typing pose in a three-quarter rear-side view facing upper-right/center-right toward a desktop computer monitor in front of him (aligned cleanly to a 1376x768 desk composition where the monitor sits slightly left-of-center ahead of him).
- Torso leaned slightly forward toward an unseen desktop keyboard; head tilted slightly upward and toward the screen with a focused, curious expression (eyes directed forward/up at monitor level, NOT looking down at his lap).
- Both arms raised naturally to mid-chest / desk-surface typing height; both hands cleanly modeled with 5 distinct fingers hovered in a natural curved typing posture over an unseen desktop keyboard, with zero floating skin/cloth artifacts beneath the wrists or forearms.
- Knees bent cleanly ~90 degrees in a natural seated silhouette.

Lighting (matching Chapter 01 bedroom scene):
- Soft warm amber rim light grazing his viewer-left / rear shoulder, sleeve folds, and hair curls (matching the warm desk lamp on the left side of the desk).
- Soft cool cyan ambient illumination across his face, front curls, hands, fingers, and chest (matching the glowing cyan computer monitor ahead of him).

Critical Exclusions (MUST NOT APPEAR):
- NO laptop.
- NO office chair, stool, or seat of any kind.
- NO wooden desk, table, desk lamp, keyboard, mouse, books, notes, or computer monitor.
- NO room background, wall, window, floor, ground plane, or cast shadows.
- NO third-party logos (no Apple logo, no Nike swoosh, no trademarked icons).

Output Requirements:
- Isolated cleanly against a genuine transparent alpha background (32-bit RGBA PNG, A=255 solid interior, smooth anti-aliased edge transition without halos, A=0 outside silhouette) suitable for 1376x768 desk layer compositing.
```

---

## 2. Generated Candidate Audit (`roshan-ch01-seated-typing-candidate.jpg`)

A generation pass was executed via `image-generator` and saved separately for inspection at:
- [`chronicles/assets/character/roshan-ch01-seated-typing-candidate.jpg`](../assets/character/roshan-ch01-seated-typing-candidate.jpg)
- Visual QA & placement check saved separately at: [`chronicles/production/character-qa/08-regenerated-candidate-inspection.png`](character-qa/08-regenerated-candidate-inspection.png)

### Verified Properties
| Property | Measured Value |
| --- | --- |
| Format / Color Mode | `JPEG` / `RGB` (no alpha channel) |
| Dimensions | `1376×768` (`251,233` bytes) |
| Background Corners | Solid neutral grey `(172..174, 180..183, 188..189)` |
| Character Bounding Box (`dist > 16`) | `(504, 37, 943, 737)` -> `439×700` px |

### Direct Inspection Findings
* **What passed visually:**
  * Completely removes the laptop, office chair, desk, monitor, floor, shadows, and third-party logos (clean `</>` hoodie emblem, unbranded cream/navy/tan-sole sneakers).
  * Accurately matches Roshan's hair curls, facial likeness, expression (looking upward/forward with curiosity), navy-charcoal hoodie, cargo trousers, warm left-side amber rim light, and cool cyan monitor bounce.
* **Why the candidate is NOT ready for runtime integration:**
  1. **No genuine alpha channel:** The `generate_image` output is an opaque `RGB` `.jpg` on flat studio grey rather than a true `RGBA` PNG with alpha transparency (`08-regenerated-candidate-inspection.png` explicitly marks the scene placement overlay as a temporary matte check only).
  2. **Stray forearm artifact & wrist watch swap:** A small pale cream artifact (`x ≈ 730..750, y ≈ 315..325`) protrudes beneath the near forearm near the typing fingers, and the wristwatch appears on the near (right) wrist rather than the left wrist (`character-spec.md`).
  3. **Desk elevation & floating-seat constraint against `midground.webp`:** In `08-regenerated-candidate-inspection.png`, positioning a completely chairless full-body figure on `.rc-layer-char` (`z-index: 2`, in front of the desk) leaves the hips suspended in front of the open under-desk space (`x = 376..852`) looking like he is levitating, while hands aligned to typing height either hover below the desk top (`y ≈ 350–365`) or force the head upward across the monitor screen. Additionally, his body angle (`~75°` profile) aims slightly too far right relative to the centered monitor.

---

## 3. Required Output Specifications (For Final Production Asset)

| Requirement | Specification |
| --- | --- |
| **Delivery Format** | 32-bit `RGBA` PNG (source master) + lossless/high-quality WebP runtime export |
| **Genuine Alpha Channel** | True transparency (`A = 0` everywhere outside character boundary; `A = 255` across all solid clothing, skin, and sneaker interiors — never capped at `253`/`254` and never compressed `RGB` `.jpg` with baked studio grey) |
| **Edge Quality** | Clean anti-aliased `1–3 px` transition around dark curly hair, cuffs, and shoes with zero bright haloing on `#000000` and zero dark fringes on `#FFFFFF` |
| **Target Resolution & Crop** | High-resolution render tightly framed or cleanly aligned to `1376×768` (`16:9` Chapter 01 stage) without ~47% wasted horizontal padding |
| **Layering / Chair Architecture Fix** | Either: **(a)** pair the chairless character with a separate transparent `chair.webp` asset on a dedicated sub-layer (`z-index` behind character, never baked into character PNG or desk PNG), **or (b)** frame/crop a clean rear-3/4 seated upper-body/desk-aligned integration with forearms reaching `midground.webp` keyboard height (`y ≈ 44%–47%`) without floating hips in front of empty floor |
| **Pose & Gaze** | 3/4 rear/side angle angled *into* the centered desktop monitor (`left: 40.4%..60.1%`), 5 distinct fingers per hand curved cleanly above the desktop keyboard |
| **Exclusions** | Zero laptop, zero baked chair, zero desk/monitor/keyboard/floor/shadows, zero Apple/Nike or other third-party logos |

---

## 4. Integration Acceptance Criteria

Before any regenerated character image may replace or upgrade [`protagonist('sit looking-around', false, { variant: 'desk-34' })`](../chronicles.js#L224) in Chapter 01 runtime:

1. **Genuine Alpha Verified via Pillow:**
   - Color mode is `RGBA` with true `A = 0` background (`0` stray `A = 1..15` smudges outside the tight silhouette bounding box) and `A = 255` opaque body/garment interior.
   - No reliable-alpha fabrication from `.jpg` unless cleanly edge-matted, decontaminated, and verified halo-free on both `#000000` and `#FFFFFF` compositing tests.
2. **Anatomical & Artifact Check Passed:**
   - All fingers on both hands cleanly articulated (5 digits, natural spacing, zero extra/merged fingers).
   - Zero stray pixel blobs under forearms, cuffs, curls, or sneakers; watch positioned consistently on left wrist.
3. **Exclusion Audit Passed:**
   - Zero baked laptop, chair, desk, monitor, keyboard, floor shadow, or third-party logos.
4. **1376×768 Scene & Hotspot Compatibility Passed:**
   - Placed in `.rc-layer-char` against `background.webp` + `midground.webp` without overlapping `.rc-hotspot-monitor` (`left: 40.4%..60.1%, top: 15.2%..37.6%`) or obscuring `.rc-hotspot-notes` (`left: 22.0%..41.0%, top: 43.4%..52.0%`).
   - Hands align cleanly with the desktop keyboard height (`y ≈ 44%–47%`), head/eyes track the desktop monitor, and seated posture looks physically grounded (via separate chair layer or camera framing) with no levitation illusion.
5. **Animation / State Readiness:**
   - Supports Chapter 01's 40-second `CH1_BEATS` transitions (`sit looking-around` -> `sit` -> `sit typing`) cleanly, with `prefers-reduced-motion` static fallback preserved.
