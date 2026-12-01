# Phase 2 — Seven environments production plan

Each environment has **foreground / middle-ground / background** layers where
appropriate (+ interactive-object layer + lighting pass). Real artwork supplied
via `chronicles/assets/environments/chapter-0X/{foreground,midground,background}.*`.
**No fabricated art.** Procedural canvas remains as fallback.

## 1. Chapter 01 — Bedroom and computer desk (40-second opening scene)
**References:** `chronicles/assets/character/roshan-character-concept.png` and `chronicles/assets/character/roshan-turnaround.png` as protagonist references only (not in-scene; not background; not stretched; not rigged-3D-claimed). Consistent Roshan identity (see `character-spec.md`).
- **5 Independent Layers:**
  - `background` (`.rc-layer-bg`): supplied `chapter-01/background.webp` (`background.png` fallback; procedural canvas underlying).
  - `midground` (`.rc-layer-mg`): supplied transparent `chapter-01/midground.webp` (`midground.png` fallback) with interactive **Monitor** and **Handwritten Notes** hotspots (`.rc-obj`).
  - `character` (`.rc-layer-char`): independent seated-to-typing Roshan SVG fallback (never baked into environment art; upgrades cleanly when `roshan.sitting.*` / `roshan.glb` are supplied).
  - `foreground` (`.rc-layer-fg`): procedural desk-edge & atmospheric framing fallback until `chapter-01/foreground.webp` is supplied.
  - `effects` (`.rc-layer-fx`): cyan monitor glow + warm amber lamp bloom + floating particles + GSAP monitor-expansion portal (`.rc-portal-fx`).
- **40-Second Timing Specification (`CH1_TIMELINE`, syncs to `narration.mp3.currentTime` when supplied):**
  - `0.0s – 8.5s` (Establishing): Camera `scale 1.00 → 1.04`; Roshan `sit` + `looking-around`; warm lamp + soft cyan monitor glow; Cue 1 (`0.4s – 7.8s`).
  - `8.5s – 18.5s` (Curiosity): Camera `scale 1.04 → 1.08`; Roshan transitions `sit` → `typing`; cyan screen illumination strengthens; Cue 2 (`8.5s – 17.8s`).
  - `18.5s – 28.5s` (Exploration): Camera `scale 1.08 → 1.11`; sustained `typing`; interactive monitor & notes pulse gently; Cue 3 (`18.5s – 27.8s`).
  - `28.5s – 36.0s` (The Spark): Camera `scale 1.11 → 1.14`; Roshan pauses typing (`sit` attentive lean-in); monitor glow intensifies; Cue 4 (`28.5s – 35.6s`).
  - `36.0s – 40.0s` (Portal Ready): Camera holds `1.14`; **Continue to Chapter 02 ▸** highlights; Cue 5 (`36.0s – 40.0s`). Clicking Monitor opens discovery note; clicking **Continue** runs GSAP monitor expansion into Chapter 02 (`prefers-reduced-motion` safe).

## 2. Chapter 02 — VIT Bhopal-inspired university
- BG: campus/corridor/classroom + architecture; MG: Roshan walking; FG: railings/lockers/foreground props.
- Overlays (separate interactive layer): Python in air, algorithms, data flow, math → landscape, neural nets. Not a resume. 

## 3. Chapter 03 — AI research laboratory
- BG: lab back wall; MG: Roshan + five stations (AI/NLP/Computer Vision/Synthetic Data/Computational Science); FG: equipment.
- Interactive stations; pulses; lighting shifts per station. 

## 4. Chapter 04 — Project-building digital workshop
- BG: digital workshop; MG: Roshan + floating project portals; FG: tools/frames.
- Real projects (PolicyPulse; Unified Synthetic Data Platform; Plant Disease Detection; LiveLens; Customer Churn; ResumeForge; others honestly); click-to-explore; nothing fabricated. 

## 5. Chapter 05 — Collaborative mentoring environment
- BG: classroom/study; MG: Roshan mentoring + students around a computer + whiteboard; FG: board/markers.
- Real: AIML mentor + Core Team VDART; teaching; problem-solving; API integration; practical AI/ML. Warm. 

## 6. Chapter 06 — Futuristic space observatory
- BG: galaxy/starfield/planetary arc; MG: Roshan + telescope; FG: railings/console.
- Computational biology + space science as **interests**, not professional achievements; stars forming patterns; simulations. 

## 7. Chapter 07 — Sunrise finale
- BG: sunrise + expansive horizon + futuristic city; MG: Roshan at edge; FG: foreground silhouette.
- Earlier worlds reflect; name card; "Still exploring. Still building. Still becoming."; end destinations. 

## Layering + format
`{foreground,midground,background}.(webp|png|svg)`, `@2x`, optional `layer.json`
(parallax speed, anchor, blend). Keep FG/MG/BG separate for parallax + camera.
