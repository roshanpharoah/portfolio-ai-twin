# Preview — how real artwork replaces procedural output (no code changes)

Currently procedural (temporary): Canvas-2D `sceneBg`, consistent stylized SVG
protagonist, generated Web Audio + Web Speech fallback. 

**Drop real assets in and it upgrades progressively** (keeps working if absent):

1. **Character** → `chronicles/assets/character/roshan.*`. `protagonist()` uses
   real `roshan.front.side.back` + pose images/`@2x`/SVG instead of SVG; same
   pose classes; consistent. (GLB → future lazy 3D; not required.)
2. **Environment** → `chronicles/assets/environments/chapter-0X/{background,midground,foreground}.*`.
   Renderer mounts **BG/MG/FG** parallax layers above `sceneBg` fallback. 
3. **Audio** → `chronicles/assets/sound/chapter-0X/narration.mp3` + `subtitles.json`
   + `music.mp3` + `sfx`. `Narration` plays real audio, syncs cues to
   `currentTime`, pauses/resumes/mutes; **falls back** to procedural/speech. 
4. **Narration/subtitles** → timed cues; subtitles always available + toggle. 

Open **`chronicles/preview.html`** to see procedural → real swap (side-by-side),
and `npm start` → `/chronicles/`. No redesign; controls/GSAP unchanged. 
**No artwork/audio is fabricated; no "movie finished" claim.**
