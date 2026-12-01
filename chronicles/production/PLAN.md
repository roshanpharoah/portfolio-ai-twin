# Phase 1–4 scene-by-scene implementation plan (progressive; vanilla; nothing reset)

For each chapter `NN` (01–07):
1. **Narrative (real facts only)** — `SCENES[NN-1].narration`; no invented achievements; interests framed honestly. 
2. **Environment** — `chapter-0NN/{background,midground,foreground}` layers + procedural `sceneBg` fallback; FG/MG/BG parallax. 
3. **Character** — consistent Roshan; per-chapter pose/clip (standing/walking/sitting/typing/looking-around); movement; reduced-motion static. 
4. **Camera** — GSAP pan + zoom; `rc-camera`; `data-par` parallax; cursor parallax; reduced-motion off. 
5. **Lighting** — `scene._light` + CSS `filter brightness()` animation; scene-specific grade; pulses; reduced-motion safe. 
6. **Transitions** — reusable `.rc-scene` + `Audio.swoosh` + GSAP; `showEmote`... `scene`; `RM`. 
7. **Timed narration + subtitle sync** — `narration[]` → **subtitle cues** (`subtitles.json`); scheduler; sync to real `narration.mp3.currentTime`; always subtitles; **subtitle toggle**; reduced-motion safe. 
8. **Interactive objects** — `.rc-obj` click-to-discover notes; keyboard; real destinations; no popups. 
9. **Audio** — real `narration.mp3` + `music.mp3` + `sfx/*.mp3`; **mute; pause/resume; scene SFX**; **procedural/Web Speech fallback** only; no autoplay. 

## Phase 3 renderer status
Existing + additive: character movement, parallax (`data-par`+cursor+FG/MG/BG), camera pan/zoom (GSAP+CSS), environmental lighting (`scene._light` + filter), scene transitions, **timed narration + subtitle sync**, interactive objects. All preserve GSAP + controls + responsive + reduced-motion. 

## Phase 4 audio status
Existing generated `Audio` + `Speech` **kept as fallback**. Additive **real-audio engine**: per-chapter `narration.mp3`, `music.mp3`, `sfx`, `subtitles.json`; pause/resume; mute; sync; `chapter-0X.json`. **Final experience uses real audio; synthetic/speech fallback only.** No autoplay. 

## Preview
`chronicles/preview.html` + `PREVIEW.md` show how dropping real artwork/audio replaces procedural output **without code changes**.
