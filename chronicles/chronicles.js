/* THE ROSHAN CHRONICLES — an interactive cinematic biographical experience.
   Self-contained custom element <roshan-chronicles>. Additive; touches nothing else.
   Honest assets + fallbacks; no autoplay; honest facts only; reduced-motion aware. */

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cssUrl = new URL('./chronicles.css', import.meta.url).href;
const assetUrl = (rel) => new URL(rel, import.meta.url).href;

// ---------- Chapter 01 40-second scene timing specification ----------
const CH1_DURATION = 40;
const CH1_BEATS = [
  { start: 0, end: 8.5, phase: '01 · Establishing', pose: 'sit looking-around', camScale: [1.0, 1.04], cyan: 0.55, amber: 0.85,
    status: 'A quiet bedroom at night. Roshan sits at his desk, taking in the room.' },
  { start: 8.5, end: 18.5, phase: '02 · Curiosity', pose: 'typing', camScale: [1.04, 1.08], cyan: 0.78, amber: 0.75,
    status: 'Hands on the keyboard. Questions begin turning into lines of code.' },
  { start: 18.5, end: 28.5, phase: '03 · Exploration', pose: 'typing', camScale: [1.08, 1.11], cyan: 0.88, amber: 0.68,
    status: 'Notes, equations, and glowing code. Click the monitor or notes to inspect.' },
  { start: 28.5, end: 36.0, phase: '04 · The Spark', pose: 'sit', camScale: [1.11, 1.14], cyan: 1.0, amber: 0.58,
    status: 'Roshan leans in as the screen light deepens across the desk.' },
  { start: 36.0, end: 40.0, phase: '05 · Portal Ready', pose: 'sit', camScale: [1.14, 1.14], cyan: 1.05, amber: 0.55,
    status: 'Ready to enter the digital universe. Press Continue to expand into Chapter 02.' }
];
const CH1_CUES = [
  { start: 0.4, end: 7.8, text: 'Some people know exactly where they are going. Others begin with something much simpler. A question.' },
  { start: 8.5, end: 17.8, text: 'Roshan was fascinated by the possibility of understanding how things work. Not just using technology, but discovering what happens behind it.' },
  { start: 18.5, end: 27.8, text: 'A computer screen in the dark. Books, handwritten notes, random ideas — the beginning of a story about curiosity.' },
  { start: 28.5, end: 35.6, text: 'The screen expands into a digital universe.' },
  { start: 36.0, end: 40.0, text: 'Inspect the monitor or notes, or press Continue to step into Chapter 02.' }
];

// ---------- estimate subtitle cues from narration lines ----------
function estimateCues(lines) {
  const cues = []; let t = 0;
  (lines || []).forEach(line => {
    const words = String(line).split(/\s+/).filter(Boolean).length;
    const dur = Math.max(1.5, words * 0.34 + 0.45);
    cues.push({ start: +t.toFixed(2), end: +(t + dur).toFixed(2), text: line });
    t += dur + 0.25;
  });
  return cues;
}

// ---------- asset manifest loader (avoids noisy 404 probes for missing files) ----------
let manifestPromise = null;
function loadManifest() {
  if (!manifestPromise) {
    manifestPromise = fetch(assetUrl('./assets/manifest.json'))
      .then(r => (r.ok ? r.json() : null))
      .catch(() => null);
  }
  return manifestPromise;
}

// ---------- Phase 4 real-audio engine (fallback = procedural + speech) ----------
const Narration = (() => {
  let el = null, music = null;
  const chapterDir = (i) => new URL(`./assets/sound/chapter-${String(i + 1).padStart(2, '0')}/`, import.meta.url).href;
  async function exists(url) { try { const r = await fetch(url, { method: 'HEAD' }); return r.ok; } catch (_) { return false; } }
  function stop() { try { if (el) { el.pause(); el.currentTime = 0; } } catch (_) {} try { if (music) { music.pause(); music.currentTime = 0; } } catch (_) {} el = null; music = null; }
  return {
    chapterDir, exists, stop,
    currentTime() { return el && !el.ended ? el.currentTime : null; },
    pause() { try { el && el.pause(); } catch (_) {} try { music && music.pause(); } catch (_) {} },
    resume() { try { el && el.play(); } catch (_) {} try { music && music.play(); } catch (_) {} },
    setMuted(m) { if (el) el.muted = m; if (music) music.muted = m; },
    async playMusic(url, muted, knownPresent = false) {
      try {
        if (knownPresent || await exists(url)) {
          music = new Audio(url); music.loop = true; music.volume = 0.18; music.muted = muted;
          music.play().catch(() => {});
        }
      } catch (_) {}
    },
    async playNarration(url, onTime, onEnd, muted) {
      stop();
      const a = new Audio(url); a.muted = muted; el = a;
      a.ontimeupdate = () => onTime && onTime(a.currentTime);
      a.onended = () => { onEnd && onEnd(); };
      await a.play().catch(() => {});
      return a;
    }
  };
})();

// ---------- consistent stylized 2.5D protagonist fallback: Roshan ----------
// Matches verified visual identity from roshan-character-concept.png & roshan-turnaround.png:
// curly dark hair, medium-brown skin, short beard & moustache, dark navy hoodie with cyan </>,
// dark charcoal cargo trousers, off-white/navy sneakers. Independent SVG layer (never baked into BG/MG).
function protagonist(pose = 'idle', walking = false, opts = {}) {
  const cls = `rc-hero${walking ? ' rc-walking' : ''} rc-${pose}`;
  if (opts.variant === 'desk-34') {
    return `<svg class="${cls} rc-hero-desk34" viewBox="20 8 145 215" role="img" aria-label="Animated protagonist Roshan seated at his study desk">
      <defs>
        <linearGradient id="rcSkin34" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c68860"/><stop offset="1" stop-color="#965b3a"/></linearGradient>
        <linearGradient id="rcHood34" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2c3749"/><stop offset="1" stop-color="#19212e"/></linearGradient>
        <linearGradient id="rcScreenRim" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#67e8f9" stop-opacity=".42"/><stop offset="1" stop-color="#67e8f9" stop-opacity="0"/></linearGradient>
      </defs>
      <!-- ergonomic study chair silhouette -->
      <g class="rc-chair" opacity=".95">
        <rect x="30" y="96" width="38" height="72" rx="14" fill="#141b29" stroke="#28354d" stroke-width="2"/>
        <rect x="38" y="160" width="66" height="14" rx="7" fill="#182132"/>
        <rect x="64" y="174" width="10" height="36" rx="4" fill="#0f172a"/>
        <path d="M40 212 L98 212" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
      </g>
      <g class="rc-pose">
        <!-- legs in dark charcoal cargo trousers + cream/navy sneakers -->
        <g class="rc-legs">
          <path d="M62 152 L110 156 L116 206 L98 208 L92 170 L56 168 Z" fill="#2c3037"/>
          <rect x="86" y="170" width="12" height="16" rx="3" fill="#22262c"/>
          <path d="M98 206 L124 206 Q130 206 130 213 L97 214 Z" fill="#ece8df"/>
          <path d="M97 212 L130 212 L130 216 L97 216 Z" fill="#a87c4f"/>
          <path d="M107 207 L115 207 L118 213 L110 213 Z" fill="#253858"/>
        </g>
        <!-- torso in dark navy/charcoal hoodie with subtle cyan </> -->
        <g class="rc-torso">
          <path d="M52 100 Q54 78 80 76 Q104 78 108 104 L106 156 Q78 162 50 154 Z" fill="url(#rcHood34)"/>
          <path d="M52 100 Q54 78 80 76 Q104 78 108 104 L106 156 Q78 162 50 154 Z" fill="url(#rcScreenRim)"/>
          <path d="M56 80 Q74 90 96 80 Q92 70 74 71 Q60 72 56 80 Z" fill="#222b3a" stroke="#36445c" stroke-width="1.2"/>
          <text x="86" y="112" fill="#38bdf8" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="700" opacity=".9">&lt;/&gt;</text>
        </g>
        <!-- left arm + right arm reaching toward keyboard -->
        <g class="rc-arm-l">
          <path d="M64 96 Q68 118 96 116 L132 104 L131 114 L92 128 Q58 128 54 100 Z" fill="#252f40"/>
          <circle cx="134" cy="108" r="6" fill="url(#rcSkin34)"/>
        </g>
        <g class="rc-arm-r">
          <path d="M96 94 Q108 110 128 108 L150 100 L149 110 L122 118 Q94 118 88 98 Z" fill="#2d394d"/>
          <circle cx="152" cy="104" r="5.5" fill="url(#rcSkin34)"/>
        </g>
        <!-- head in 3/4 profile facing monitor on right -->
        <g class="rc-head">
          <rect x="72" y="64" width="14" height="16" rx="6" fill="url(#rcSkin34)"/>
          <path d="M66 36 Q66 20 86 20 Q106 20 107 42 Q107 66 88 68 Q68 68 66 46 Z" fill="url(#rcSkin34)"/>
          <path d="M94 24 Q107 28 107 44 Q107 62 94 66 Q100 46 94 24 Z" fill="#67e8f9" opacity=".18"/>
          <ellipse cx="66" cy="46" rx="4" ry="6" fill="#a66946"/>
          <g fill="#191312">
            <circle cx="72" cy="24" r="10"/><circle cx="84" cy="18" r="11"/><circle cx="96" cy="21" r="9"/>
            <circle cx="64" cy="34" r="9"/><circle cx="63" cy="44" r="6"/><circle cx="102" cy="27" r="6"/>
            <path d="M64 36 Q62 14 86 12 Q106 14 105 29 Q94 24 82 26 Q70 28 64 36 Z"/>
          </g>
          <path d="M88 38 Q95 36 102 38" fill="none" stroke="#1b1412" stroke-width="2.4" stroke-linecap="round"/>
          <ellipse cx="96" cy="43" rx="2.6" ry="3" fill="#191312"/>
          <circle cx="97" cy="42" r=".9" fill="#cffafe"/>
          <path d="M74 52 Q76 66 90 67 Q104 66 105 56 Q102 62 90 62 Q78 62 74 52 Z" fill="#1b1412" opacity=".9"/>
          <path d="M93 53 Q99 52 103 54" fill="none" stroke="#1b1412" stroke-width="2" stroke-linecap="round"/>
        </g>
      </g>
    </svg>`;
  }

  return `<svg class="${cls}" viewBox="0 0 120 156" role="img" aria-label="Animated protagonist Roshan, a young computer science student">
  <defs><linearGradient id="rcSkin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4865e"/><stop offset="1" stop-color="#995e3c"/></linearGradient>
  <linearGradient id="rcHoodie" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3648"/><stop offset="1" stop-color="#19212e"/></linearGradient></defs>
  <g class="rc-pose">
    <!-- dark charcoal cargo trousers + cream/navy sneakers -->
    <g class="rc-leg-l"><rect x="44" y="108" width="12" height="34" rx="5" fill="#2c3037"/><rect x="42" y="118" width="4" height="10" rx="1.5" fill="#20242a"/><rect x="41" y="140" width="16" height="8" rx="4" fill="#ece8df"/><rect x="41" y="146" width="16" height="3" rx="1.5" fill="#a87c4f"/></g>
    <g class="rc-leg-r"><rect x="64" y="108" width="12" height="34" rx="5" fill="#2c3037"/><rect x="74" y="118" width="4" height="10" rx="1.5" fill="#20242a"/><rect x="63" y="140" width="16" height="8" rx="4" fill="#ece8df"/><rect x="63" y="146" width="16" height="3" rx="1.5" fill="#a87c4f"/></g>
    <!-- dark hoodie body + kangaroo pocket + subtle cyan </> -->
    <path d="M30 96 Q30 78 50 76 Q70 78 90 96 L92 116 Q60 122 28 116 Z" fill="url(#rcHoodie)"/>
    <path d="M44 102 L76 102 L79 115 Q60 118 41 115 Z" fill="#1e2736" opacity=".85"/>
    <text x="64" y="93" fill="#38bdf8" font-family="'JetBrains Mono', monospace" font-size="7.2" font-weight="700">&lt;/&gt;</text>
    <!-- arms -->
    <g class="rc-arm-l"><rect x="20" y="92" width="11" height="28" rx="5.5" fill="url(#rcHoodie)"/><circle cx="25.5" cy="122" r="5" fill="url(#rcSkin)"/></g>
    <g class="rc-arm-r"><rect x="89" y="92" width="11" height="28" rx="5.5" fill="url(#rcHoodie)"/><circle cx="94.5" cy="122" r="5" fill="url(#rcSkin)"/></g>
    <!-- head + voluminous curly dark hair + short beard & moustache -->
    <g class="rc-head">
      <circle cx="60" cy="48" r="21" fill="url(#rcSkin)"/>
      <g fill="#191312">
        <circle cx="44" cy="34" r="8"/><circle cx="53" cy="25" r="9"/><circle cx="66" cy="25" r="9"/><circle cx="76" cy="34" r="8"/>
        <circle cx="39" cy="44" r="5"/><circle cx="81" cy="44" r="5"/>
        <path d="M39 42 Q39 22 60 20 Q81 22 81 42 Q76 31 60 31 Q44 31 39 42 Z"/>
      </g>
      <!-- eyebrows + eyes -->
      <path d="M47 43 Q53 41 57 43 M63 43 Q67 41 73 43" fill="none" stroke="#1b1412" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="53" cy="48" rx="2.3" ry="2.9" fill="#191312"/><ellipse cx="67" cy="48" rx="2.3" ry="2.9" fill="#191312"/>
      <!-- short beard & moustache -->
      <path d="M41 52 Q44 69 60 70 Q76 69 79 52 Q74 63 60 64 Q46 63 41 52 Z" fill="#1b1412" opacity=".9"/>
      <path d="M53 56 Q60 54 67 56" fill="none" stroke="#1b1412" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M54 59 Q60 62 66 59" fill="none" stroke="#7c4730" stroke-width="1.4" stroke-linecap="round"/>
    </g>
    <!-- hoodie collar + drawstrings -->
    <path d="M44 74 Q60 82 76 74" fill="none" stroke="#161e2b" stroke-width="3"/>
    <path d="M55 79 L54 90 M65 79 L66 90" stroke="#475569" stroke-width="1.3" stroke-linecap="round"/>
  </g></svg>`;
}

// ---------- Chapter 01 multi-layer scene markup (5 independent layers) ----------
function chapter1Markup() {
  return `
  <div class="rc-ch1-shell">
    <div class="rc-ch1-head">
      <div>
        <p class="rc-kicker">CHAPTER 01 · THE SPARK</p>
        <h2 class="rc-title">A quiet room. One question.</h2>
      </div>
      <div class="rc-ch1-timer" aria-label="Chapter 01 timeline">
        <span id="rc-ch1-phase">01 · Establishing</span>
        <i><b id="rc-ch1-bar"></b></i>
        <span id="rc-ch1-clock">00:00 / 00:40</span>
      </div>
    </div>

    <div class="rc-stage-frame" id="rc-ch1-frame">
      <!-- 1. Independent BACKGROUND layer (lazy-mounted on Chronicles open) -->
      <div class="rc-layer rc-layer-bg" data-parbg="5">
        <img class="rc-env-img" data-env-src="./assets/environments/chapter-01/background.webp" data-env-fallback="./assets/environments/chapter-01/background.png" alt="Dark navy-blue student bedroom at night with curtained window and bookshelf" decoding="async" />
      </div>

      <!-- 2. Independent MIDGROUND layer (wooden desk, monitor, lamp, notes) + interactive hotspots -->
      <div class="rc-layer rc-layer-mg" data-parbg="2">
        <img class="rc-env-img" data-env-src="./assets/environments/chapter-01/midground.webp" data-env-fallback="./assets/environments/chapter-01/midground.png" alt="Wooden study desk with glowing computer monitor, keyboard, stacked books, handwritten notes, and warm desk lamp" decoding="async" />
        <button type="button" class="rc-obj rc-hotspot rc-hotspot-monitor" data-ch1-obj="monitor" data-note="A glowing terminal in the dark — code, graphs, and questions opening into computation." aria-label="Inspect glowing computer monitor">
          <span class="rc-hs-tag">Monitor</span>
        </button>
        <button type="button" class="rc-obj rc-hotspot rc-hotspot-notes" data-ch1-obj="notes" data-note="Handwritten study notes and open notebook — random ideas becoming structured experiments." aria-label="Inspect handwritten study notes">
          <span class="rc-hs-tag">Notes</span>
        </button>
        <button type="button" class="rc-obj rc-hotspot rc-hotspot-notes2" data-ch1-obj="notes-right" data-note="Sketched math diagrams and late-night algorithm ideas beside the keyboard." aria-label="Inspect study sketches"></button>
      </div>

      <!-- 3. Independent CHARACTER layer (never baked into environment) -->
      <div class="rc-layer rc-layer-char" data-parbg="-2">
        <div class="rc-hero-wrap rc-ch1-hero-slot" id="rc-ch1-hero">${protagonist('sit looking-around', false, { variant: 'desk-34' })}</div>
      </div>

      <!-- 4. Independent FOREGROUND layer (procedural depth framing; upgrades if foreground.webp exists) -->
      <div class="rc-layer rc-layer-fg" data-parbg="-6" id="rc-ch1-fg">
        <div class="rc-fg-vignette"></div>
        <div class="rc-fg-bokeh rc-fg-bokeh-a"></div>
        <div class="rc-fg-bokeh rc-fg-bokeh-b"></div>
      </div>

      <!-- 5. Independent EFFECTS layer (cyan/amber illumination, atmospheric motes, GSAP portal) -->
      <div class="rc-layer rc-layer-fx" data-parbg="-3">
        <div class="rc-fx-amber" id="rc-fx-amber"></div>
        <div class="rc-fx-cyan" id="rc-fx-cyan"></div>
        <span class="rc-fx-mote m1"></span>
        <span class="rc-fx-mote m2"></span>
        <span class="rc-fx-mote m3"></span>
        <span class="rc-fx-mote m4"></span>
        <div class="rc-portal-fx" id="rc-portal-fx"></div>
      </div>
    </div>

    <div class="rc-ch1-actions">
      <p class="rc-ch1-note-line" id="rc-ch1-status">A quiet bedroom at night. Roshan sits at his desk, taking in the room.</p>
      <div class="rc-ch1-btns">
        <button type="button" class="rc-btn" data-ch1-trigger="monitor">Inspect Monitor</button>
        <button type="button" class="rc-btn" data-ch1-trigger="notes">Read Notes</button>
        <button type="button" class="rc-btn rc-btn-primary" data-ch1-continue id="rc-ch1-continue">Continue ▸</button>
      </div>
    </div>
  </div>`;
}

// ---------- real story (no invented achievements) ----------
const SCENES = [
  { id: 1, kicker: 'CHAPTER 01', title: 'The Beginning: A Mind Full of Questions', key: 'beginning', pose: 'sit', walking: false,
    narration: CH1_CUES.map(c => c.text),
    subtitles: CH1_CUES,
    art: chapter1Markup() },
  { id: 2, kicker: 'CHAPTER 02', title: 'The World of Computation', key: 'computation', pose: 'walking', walking: true,
    narration: [
      "Computer Science became more than a degree. It became a language for exploring ideas.",
      "From programming and algorithms to artificial intelligence and machine learning, every new concept opened another door."
    ],
    art: `<div class="rc-scene-inner"><div class="rc-hero-wrap" data-par="18">${protagonist('look', true)}</div>
      <div><p class="rc-kicker">CHAPTER 02</p><h2 class="rc-title">A futuristic university.</h2>
      <p class="rc-lead">Roshan is a <b>B.Tech Computer Science student specializing in Artificial Intelligence and Machine Learning at VIT Bhopal</b>. Corridors, classrooms, labs — not an academic resume, a living world of interconnected ideas.</p></div>
      <div class="rc-discovery"><b>Python</b> appears in the air. <b>Algorithms</b> become moving structures. <b>Data</b> flows through networks. <b>Mathematics</b> becomes a landscape. <b>Neural networks</b> illuminate the dark.</div></div>` },
  { id: 3, kicker: 'CHAPTER 03', title: 'The Experimental Mind', key: 'lab', pose: 'look', walking: false,
    narration: [
      "He didn't just want to understand what intelligent systems could do.",
      "He wanted to understand how they could be built, where they could fail, and how they could solve problems that actually matter."
    ],
    art: `<div class="rc-scene-inner"><div class="rc-hero-wrap" data-par="16">${protagonist('look')}</div>
      <div><p class="rc-kicker">CHAPTER 03</p><h2 class="rc-title">A futuristic research laboratory.</h2>
      <p class="rc-lead">Click a station to step inside. Each is a cinematic rendering of a real capability, not a fabricated demo.</p></div>
      <div class="rc-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.7rem">
        ${[
      ['ai', 'Artificial Intelligence', 'A neural network connects nodes and transforms raw information into meaningful patterns.'],
      ['nlp', 'Natural Language Processing', 'Floating words and sentences transform into structured information.'],
      ['cv', 'Computer Vision', 'A camera scans a scene and reveals hidden patterns.'],
      ['synth', 'Synthetic Data Generation', 'An artificial world generates realistic but entirely synthetic datasets.'],
      ['sci', 'Computational Science', 'Mathematical structures and scientific simulations become visual phenomena.']
    ].map(([k, t, n]) => `<button class="rc-discovery rc-obj" data-note="${esc(n)}" data-station="${k}"><b>${esc(t)}</b><br><span style="color:#9fb4cf">${esc(n.split('.')[0])}.</span></button>`).join('')}
      </div></div>` },
  { id: 4, kicker: 'CHAPTER 04', title: 'Building Things That Matter', key: 'workshop', pose: 'point', walking: false,
    narration: ["Some discoveries become more meaningful when shared.", "Building real things is where curiosity meets responsibility."],
    art: `<div class="rc-scene-inner"><div class="rc-hero-wrap" data-par="16">${protagonist('point')}</div>
      <div><p class="rc-kicker">CHAPTER 04</p><h2 class="rc-title">A digital workshop.</h2>
      <p class="rc-lead">Floating project portals. <b>Click to explore.</b> Cinematic representations of real functionality.</p></div>
      <div class="rc-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:.7rem">
        ${[
      ['policypulse', 'PolicyPulse', 'Discovering scholarships, schemes and opportunities through transparent, deterministic eligibility matching against official policy text. Verify with the issuing authority.', '../demos/policypulse/index.html'],
      ['synth', 'Unified Synthetic Data Platform', 'Generating privacy-conscious synthetic datasets; differential-privacy focus. Browser demo + source.', '../demos/synthforge/index.html'],
      ['plant', 'Plant Disease Detection', 'Agricultural image analysis with Vision Transformers, automated background removal and regional crop profiles.', '../demos/plant-disease/index.html'],
      ['livelens', 'LiveLens', 'Receipts, ledgers, seating charts and notices to confidence-scored structured JSON. Nothing fabricated.', '../demos/livelens/index.html'],
      ['churn', 'Customer Churn', 'A real TensorFlow/Keras model re-implemented in pure JavaScript.', '../demos/customer-churn/index.html'],
      ['resume', 'ResumeForge', 'Deterministic resume scoring with an anti-fabrication gate.', '../demos/resumeforge/index.html']
    ].map(([k, t, n, href]) => `<button class="rc-discovery rc-obj" data-note="${esc(n)}" data-station="${k}"><b>${esc(t)}</b><br><span style="color:#9fb4cf">Open portal ↗</span><span style="display:none">${esc(href)}</span></button>`).join('')}
      </div>
      <p class="rc-lead" style="font-size:.85rem;color:#8fb3c9">Represents actual functionality. Other software, automation and AI/ML experiments appear in your portfolio; nothing is invented.</p></div>` },
  { id: 5, kicker: 'CHAPTER 05', title: 'The People Behind the Code', key: 'people', pose: 'point', walking: false,
    narration: ["Some discoveries become more meaningful when shared.", "Beyond building, Roshan found another dimension of learning: helping others understand."],
    art: `<div class="rc-scene-inner"><div class="rc-hero-wrap" data-par="16">${protagonist('point')}</div>
      <div><p class="rc-kicker">CHAPTER 05</p><h2 class="rc-title">Learning travels both ways.</h2>
      <p class="rc-lead">Mentoring, explaining, collaborating. As <b>AIML mentor and Core Team Member at VDART Academy</b>, Roshan teaches and mentors, explains hard concepts differently, helps with problem-solving and <b>API integration</b>, and shares practical AI/ML learning.</p></div>
      <div class="rc-discovery" style="display:grid;grid-template-columns:1fr 1fr;gap:.6rem">
        <span>• Explaining a concept on a digital whiteboard</span><span>• Demonstrating Python &amp; ML</span>
        <span>• Helping someone understand a hard problem</span><span>• Students collaborating around a computer</span>
      </div></div>` },
  { id: 6, kicker: 'CHAPTER 06', title: 'Beyond the Known Universe', key: 'space', pose: 'look', walking: false,
    narration: [
      "Yet the more he learned, the larger the world became.",
      "Computing was only one way of looking at the universe.",
      "Computational biology. Space science. The hidden patterns connecting different disciplines.",
      "Somewhere between code, science and imagination, new questions were waiting."
    ],
    art: `<div class="rc-scene-inner"><div class="rc-hero-wrap" data-par="20">${protagonist('look')}</div>
      <div><p class="rc-kicker">CHAPTER 06</p><h2 class="rc-title">An observatory under a galaxy.</h2>
      <p class="rc-lead">A laboratory whose ceiling opens into space. Stars forming patterns, planetary systems, computational-biology structures, scientific simulations, a telescope on distant galaxies.</p></div>
      <div class="rc-discovery">Genuine <b>curiosity</b> about computing, <b>computational biology</b> and <b>space science</b>. <b>No professional achievements in these fields are claimed</b> — presented as interests and future directions.</div></div>` },
  { id: 7, kicker: 'CHAPTER 07', title: 'The Unfinished Story', key: 'horizon', pose: 'look', walking: false,
    narration: [
      "There is no final destination when curiosity keeps moving.",
      "Some problems are still waiting to be solved. Some ideas are waiting to become real.",
      "And the most interesting chapter...", "...hasn't been written yet."
    ],
    art: `<div class="rc-scene-inner"><div class="rc-hero-wrap" data-par="22">${protagonist('look')}</div>
      <div><p class="rc-kicker">CHAPTER 07</p><h2 class="rc-title">Sunrise on a futuristic city.</h2>
      <p class="rc-lead">Roshan at the edge of an expansive horizon; earlier worlds reflect in the sky.</p>
      <button class="rc-enter" data-to-end type="button">Continue ▸</button></div></div>` }
];

// ---------- procedural canvas environments (fallback / atmosphere) ----------
const KEYWORDS = ['def', 'f(x)', '∫', '∑', 'λ', '∇', 'P(A|B)', 'O(n)', '<code/>', 'while', 'neuron', 'DNA', '0101', 'AI', 'proof', 'loop', 'grad', 'entropy', 'star', 'idea', 'why?'];
function sceneBg(ctx, kind, w, h, t, rm, light = 1) {
  ctx.clearRect(0, 0, w, h);
  try { ctx.filter = `brightness(${light})`; } catch (_) {}
  const g = ctx.createLinearGradient(0, 0, 0, h);
  const palettes = {
    beginning: ['#03060e', '#091224'], computation: ['#04080f', '#0a1a26'], lab: ['#060816', '#0e1430'],
    workshop: ['#050912', '#101a2e'], people: ['#070a14', '#13202a'], space: ['#02030a', '#0a0a24'], horizon: ['#0a0a18', '#3a2a3a']
  };
  const [c1, c2] = palettes[kind] || ['#02040a', '#0a0f1c'];
  g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);

  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const shafts = kind === 'horizon' ? 5 : 3;
  for (let i = 0; i < shafts; i++) {
    const x = (w * (0.2 + 0.6 * ((i + 0.5) / shafts))) + (rm ? 0 : Math.sin(t * 0.0004 + i) * 30);
    const grad = ctx.createLinearGradient(x, 0, x + 80, h);
    grad.addColorStop(0, 'rgba(120,170,255,0.06)'); grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 120, 0); ctx.lineTo(x + 60, h); ctx.lineTo(x - 60, h); ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  const n = rm ? 24 : 64;
  ctx.save();
  for (let i = 0; i < n; i++) {
    const seed = i * 97.13;
    const px = (Math.sin(seed) * 0.5 + 0.5) * w;
    const py = ((Math.cos(seed * 1.7) * 0.5 + 0.5) * h + (rm ? 0 : t * 0.02 * (0.3 + (i % 5) / 5))) % h;
    const r = 1 + (i % 3);
    ctx.globalAlpha = 0.25 + 0.35 * (Math.sin(t * 0.001 + i) * 0.5 + 0.5);
    ctx.fillStyle = i % 4 === 0 ? '#22d3ee' : i % 4 === 1 ? '#818cf8' : '#cbd5e1';
    ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  if (kind === 'beginning' || kind === 'computation' || kind === 'lab') {
    ctx.save(); ctx.globalAlpha = 0.12; ctx.fillStyle = '#a5f3fc'; ctx.font = '12px "JetBrains Mono", monospace';
    const count = rm ? 8 : 16;
    for (let i = 0; i < count; i++) {
      const seed = i * 53.7;
      const x = (Math.sin(seed) * 0.5 + 0.5) * w;
      const y = (Math.cos(seed * 2.3) * 0.5 + 0.5) * h;
      ctx.fillText(KEYWORDS[i % KEYWORDS.length], x, y);
    }
    ctx.restore();
  }

  if (kind === 'computation' || kind === 'lab') {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const nodes = [];
    const cols = 6, rows = 4;
    for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) nodes.push([w * (0.15 + 0.7 * c / (cols - 1)), h * (0.25 + 0.5 * r / (rows - 1))]);
    ctx.strokeStyle = 'rgba(99,102,241,0.14)'; ctx.lineWidth = 1;
    for (let c = 0; c < cols - 1; c++) for (let r = 0; r < rows; r++) { const a = nodes[c * rows + r], b = nodes[(c + 1) * rows + r]; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    nodes.forEach((npt, i) => { const pulse = rm ? 0.5 : Math.sin(t * 0.002 + i) * 0.5 + 0.5; ctx.fillStyle = `rgba(34,211,238,${0.15 + pulse * 0.4})`; ctx.beginPath(); ctx.arc(npt[0], npt[1], 2 + pulse * 2, 0, Math.PI * 2); ctx.fill(); });
    ctx.restore();
  }

  if (kind === 'space' || kind === 'horizon') {
    ctx.save();
    const stars = rm ? 120 : 200;
    for (let i = 0; i < stars; i++) { const seed = i * 12.9898; const x = (Math.sin(seed) * 43758.5453 % 1 + 1) % 1 * w; const y = (Math.sin(seed * 1.3) * 43758.5453 % 1 + 1) % 1 * h * 0.7; const tw = rm ? 0.7 : 0.4 + 0.6 * (Math.sin(t * 0.001 + i) * 0.5 + 0.5); ctx.globalAlpha = tw; ctx.fillStyle = '#e2e8f0'; ctx.fillRect(x, y, 1.4, 1.4); }
    ctx.globalAlpha = 1;
    if (kind === 'space') { ctx.strokeStyle = 'rgba(129,140,248,0.35)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(w * 0.5, h * 1.1, h * 0.7, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
    ctx.restore();
  }

  if (kind === 'horizon') {
    const sun = ctx.createRadialGradient(w * 0.5, h * 0.92, 0, w * 0.5, h * 0.92, h * 0.6);
    sun.addColorStop(0, 'rgba(251,191,36,0.5)'); sun.addColorStop(0.4, 'rgba(244,114,182,0.18)'); sun.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sun; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(8,10,20,0.85)'; const base = h * 0.78;
    for (let x = 0; x < w; x += 18) { const bh = 20 + (Math.sin(x * 0.05) * 0.5 + 0.5) * 70; ctx.fillRect(x, base - bh, 14, bh + h * 0.25); }
  }
}

// ---------- tiny procedural Web Audio (original, no files, no autoplay) ----------
const Audio = (() => {
  let ctx = null, master = null, drone = null, droneGain = null, muted = false;
  function ensure() { if (ctx) return ctx; const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; ctx = new AC(); master = ctx.createGain(); master.gain.value = muted ? 0 : 0.5; master.connect(ctx.destination); return ctx; }
  function droneStart() { const c = ensure(); if (!c) return; if (c.state === 'suspended') c.resume(); if (drone) return; drone = c.createOscillator(); droneGain = c.createGain(); const filter = c.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 220; drone.type = 'sine'; drone.frequency.value = 55; droneGain.gain.value = 0; drone.connect(filter); filter.connect(droneGain); droneGain.connect(master); drone.start(); droneGain.gain.linearRampToValueAtTime(0.06, c.currentTime + 3); }
  function droneStop() { if (!drone) return; try { droneGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8); drone.stop(ctx.currentTime + 1); } catch (_) {} drone = null; }
  function tone(freq, dur = 0.5, type = 'sine', gain = 0.18) { const c = ensure(); if (!c || muted) return; if (c.state === 'suspended') c.resume(); const o = c.createOscillator(), gn = c.createGain(); o.type = type; o.frequency.value = freq; gn.gain.value = 0; o.connect(gn); gn.connect(master); const t = c.currentTime; gn.gain.linearRampToValueAtTime(gain, t + 0.02); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.start(t); o.stop(t + dur + 0.02); }
  function swoosh() { const c = ensure(); if (!c || muted) return; const n = c.createBufferSource(); const len = c.sampleRate * 0.6; const buf = c.createBuffer(1, len, c.sampleRate); const d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len); n.buffer = buf; const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 600; const gn = c.createGain(); gn.gain.value = 0.12; n.connect(f); f.connect(gn); gn.connect(master); n.start(); }
  return {
    start() { droneStart(); }, stop() { droneStop(); },
    chime() { tone(880, 0.5); setTimeout(() => tone(1320, 0.5, 'sine', 0.12), 90); },
    swoosh, ui() { tone(660, 0.12, 'triangle', 0.1); },
    setMuted(m) { muted = m; if (master) master.gain.value = m ? 0 : 0.5; },
    get muted() { return muted; },
    suspend() { try { ctx && ctx.suspend(); } catch (_) {} },
    resume() { try { ctx && ctx.resume(); } catch (_) {} }
  };
})();

// ---------- optional narration via Web Speech API (subtitles always on) ----------
const Speech = (() => {
  const synth = window.speechSynthesis;
  let enabled = true, voice = null;
  function pickVoice() { if (!synth) return; const vs = synth.getVoices(); voice = vs.find(v => /en[-_]/i.test(v.lang) && /natural|google|microsoft/i.test(v.name)) || vs.find(v => /^en/i.test(v.lang)) || vs[0] || null; }
  if (synth) { pickVoice(); synth.onvoiceschanged = pickVoice; }
  return {
    supported: !!synth,
    say(text) { if (!synth || !enabled || !text) return; try { synth.cancel(); const u = new SpeechSynthesisUtterance(text); if (voice) u.voice = voice; u.rate = 0.96; u.pitch = 1; u.volume = 1; synth.speak(u); } catch (_) {} },
    stop() { try { synth && synth.cancel(); } catch (_) {} },
    setEnabled(v) { enabled = v; if (!v) this.stop(); },
    get enabled() { return enabled; }
  };
})();

// ---------- the element ----------
class RoshanChronicles extends HTMLElement {
  constructor() {
    super();
    this.root = this.attachShadow({ mode: 'open' });
    this._onKey = this._onKey.bind(this);
    this._raf = 0; this._scene = 0; this._standalone = false;
    this._subsOn = true; this._paused = false; this._subTimers = [];
    this._ch1Elapsed = 0; this._ch1LastBeat = -1; this._ch1LastCue = -1;
    this._lastFrameTs = 0; this._transitioning = false; this._manifest = null;
  }

  connectedCallback() {
    this._standalone = this.hasAttribute('standalone');
    this.render();
    const applyTheme = () => { const light = document.documentElement.classList.contains('light'); this.toggleAttribute('data-theme-light', light); };
    applyTheme(); this._themeObs = new MutationObserver(applyTheme); this._themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    if (this._standalone || this.hasAttribute('open')) this.open();
  }
  disconnectedCallback() { this.close(); if (this._themeObs) this._themeObs.disconnect(); cancelAnimationFrame(this._raf); }

  render() {
    const chapters = SCENES.map((s, i) => `<button class="rc-chapter" data-ch="${i}" aria-current="${i === 0}" aria-label="Go to chapter ${s.id}: ${esc(s.title)}"></button>`).join('');
    const scenes = SCENES.map((s) => `<section class="rc-scene" data-scene="${s.id - 1}" aria-roledescription="scene" aria-label="${esc(s.kicker + ' ' + s.title)}">
        <canvas class="rc-canvas" aria-hidden="true"></canvas>
        <div class="rc-camera" data-camera><div class="rc-parallax" data-par>${sceneLayers(s)}</div></div>
      </section>`).join('');
    this.root.innerHTML = `
      <link rel="stylesheet" href="${esc(cssUrl)}" />
      <div class="rc-stage" role="dialog" aria-modal="true" aria-label="THE ROSHAN CHRONICLES — interactive cinematic experience" hidden>
        <div class="rc-grain" aria-hidden="true"></div>
        <header class="rc-top">
          <div class="rc-brand"><b>THE ROSHAN CHRONICLES</b><span>An unfinished story of curiosity, computation and everything beyond.</span></div>
          <div class="rc-controls">
            <div class="rc-chapters" role="tablist" aria-label="Chapters">${chapters}</div>
            <button class="rc-btn" id="rc-narration" aria-pressed="${Speech.enabled}" title="Toggle narration">Narration</button>
            <button class="rc-btn" id="rc-subs" aria-pressed="true" title="Toggle subtitles">Subtitles</button>
            <button class="rc-btn" id="rc-mute" aria-pressed="${Audio.muted}" title="Mute sound">Sound</button>
            <button class="rc-btn" id="rc-pause" aria-pressed="false" title="Pause (P)">Pause</button>
            <button class="rc-btn" id="rc-skip" title="Skip introduction">Skip intro</button>
            <button class="rc-btn" id="rc-close" aria-label="Close experience" title="Close (Esc)">Close</button>
          </div>
        </header>
        <main class="rc-view">${scenes}</main>
        <div class="rc-caption" id="rc-caption" aria-live="polite"></div>
        <footer class="rc-bottom">
          <span class="rc-readout" id="rc-readout">CHAPTER 01 / 07</span>
          <span class="rc-readout" id="rc-hint">Click objects to discover · ← → chapters · P pause · Esc close</span>
          <div class="rc-chapters" role="tablist" aria-label="Chapters">${chapters.replace(/data-ch/g, 'data-ch2')}</div>
        </footer>
        <div class="rc-progress" aria-hidden="true"><i id="rc-progress"></i></div>

        <!-- intro screen -->
        <div class="rc-screen" id="rc-intro">
          <div class="rc-screen-inner">
            <p class="rc-kicker">A cinematic experience</p>
            <p class="rc-big" id="rc-intro-line">Every journey begins with a question.</p>
            <p class="rc-big" id="rc-intro-line2" style="opacity:0">What if there's more to discover?</p>
            <button class="rc-enter" id="rc-enter">ENTER EXPERIENCE</button>
            <p class="rc-sub" style="margin-top:1rem"><button class="rc-btn" id="rc-skip-intro">Skip introduction</button></p>
          </div>
        </div>

        <!-- end screen -->
        <div class="rc-screen rc-hide" id="rc-end">
          <div class="rc-screen-inner">
            <p class="rc-kicker">CHAPTER 07 · THE UNFINISHED STORY</p>
            <p class="rc-super">ROSHAN B.</p>
            <p class="rc-sub">Computer Science | Artificial Intelligence | Machine Learning</p>
            <p class="rc-big" style="font-size:clamp(1.1rem,2.4vw,1.5rem);margin-top:.6rem">Still exploring. Still building. Still becoming.</p>
            <div class="rc-dests">
              <a class="rc-dest" id="rc-dest-work" href="../index.html#home">EXPLORE MY WORK</a>
              <a class="rc-dest" id="rc-dest-projects" href="../index.html#projects">DISCOVER MY PROJECTS</a>
              <a class="rc-dest" id="rc-dest-connect" href="../index.html#contact">CONNECT WITH ME</a>
            </div>
            <div class="rc-dests">
              <button class="rc-btn" id="rc-replay">↺ Replay</button>
              <button class="rc-btn" id="rc-close-end">Close</button>
            </div>
          </div>
        </div>
      </div>`;
    this._wire();
  }

  _wire() {
    const $ = (s) => this.root.querySelector(s);
    const $$ = (s) => [...this.root.querySelectorAll(s)];
    this._stage = $('.rc-stage');
    $('#rc-close').addEventListener('click', () => this.close());
    $('#rc-close-end').addEventListener('click', () => this.close());
    $('#rc-skip').addEventListener('click', () => this.enter());
    $('#rc-enter').addEventListener('click', () => this.enter());
    $('#rc-skip-intro').addEventListener('click', () => this.enter());
    $('#rc-replay').addEventListener('click', () => { this.replay(); });
    $('#rc-narration').addEventListener('click', (e) => { const v = !Speech.enabled; Speech.setEnabled(v); e.currentTarget.setAttribute('aria-pressed', String(v)); if (!v) Speech.stop(); });
    $('#rc-subs').addEventListener('click', (e) => {
      this._subsOn = !this._subsOn; e.currentTarget.setAttribute('aria-pressed', String(this._subsOn));
      const cap = this.root.querySelector('#rc-caption');
      if (cap) { if (!this._subsOn) cap.classList.remove('rc-show'); else if (cap.textContent) cap.classList.add('rc-show'); }
    });
    $('#rc-pause').addEventListener('click', () => this.togglePause());
    $('#rc-mute').addEventListener('click', (e) => { const m = !Audio.muted; Audio.setMuted(m); Narration.setMuted(m); e.currentTarget.setAttribute('aria-pressed', String(m)); e.currentTarget.textContent = m ? 'Sound Off' : 'Sound'; });
    $$('[data-ch]').forEach(b => b.addEventListener('click', () => this.goTo(+b.dataset.ch)));
    $$('[data-ch2]').forEach(b => b.addEventListener('click', () => this.goTo(+b.dataset.ch2)));

    // delegated clicks inside Shadow DOM
    this.root.addEventListener('click', (e) => {
      const cont = e.target.closest('[data-ch1-continue]');
      if (cont) { e.preventDefault(); this._expandMonitorToChapter2(); return; }
      const trig = e.target.closest('[data-ch1-trigger]');
      if (trig) {
        e.preventDefault();
        const target = this.root.querySelector(`[data-ch1-obj="${trig.dataset.ch1Trigger}"]`);
        if (target) { this._note(target); Audio.ui(); }
        return;
      }
      const obj = e.target.closest('.rc-obj');
      if (obj) { e.preventDefault(); this._note(obj); Audio.ui(); return; }
      if (e.target.closest('[data-to-end]')) { this.showEnd(); }
    });

    document.addEventListener('keydown', this._onKey);
    ['#rc-dest-work', '#rc-dest-projects', '#rc-dest-connect'].forEach(sel => {
      const a = $(sel); if (!a) return;
      a.addEventListener('click', () => { if (!this._standalone) this.close(); });
    });
  }

  _hydrateChapterAssets(sceneIdx) {
    const sceneEl = this.root.querySelector(`.rc-scene[data-scene="${sceneIdx}"]`);
    if (!sceneEl) return;
    // Lazy-hydrate environment images only when Chronicles opens / chapter is visited
    sceneEl.querySelectorAll('img[data-env-src]').forEach(img => {
      if (img.dataset.hydrated) return;
      img.dataset.hydrated = '1';
      img.addEventListener('error', () => {
        if (img.dataset.envFallback && img.src !== assetUrl(img.dataset.envFallback)) {
          img.src = assetUrl(img.dataset.envFallback);
        }
      }, { once: true });
      img.src = assetUrl(img.dataset.envSrc);
    });
  }

  _note(obj) {
    const noteText = obj.dataset.note || '';
    const isMonitor = obj.dataset.ch1Obj === 'monitor';
    this.root.querySelectorAll('.rc-note').forEach(n => n.remove());
    const note = document.createElement('div');
    note.className = 'rc-note rc-show';
    note.setAttribute('role', 'status');
    note.innerHTML = `<p style="margin:0">${esc(noteText)}</p>${isMonitor ? '<button type="button" class="rc-note-cta" data-ch1-continue>Continue to Chapter 02 ▸</button>' : ''}`;
    (this._stage || this.root).appendChild(note);
    const r = obj.getBoundingClientRect(); const sr = this._stage.getBoundingClientRect();
    const nw = Math.min(295, sr.width - 16);
    note.style.left = `${clamp(r.left - sr.left, 8, Math.max(8, sr.width - nw - 8))}px`;
    note.style.top = `${clamp(r.bottom - sr.top + 8, 8, Math.max(8, sr.height - 150))}px`;
    clearTimeout(this._noteT);
    this._noteT = setTimeout(() => note.remove(), isMonitor ? 8000 : 4500);
    Speech.say(noteText);
  }

  _expandMonitorToChapter2() {
    if (this._transitioning) return;
    this._transitioning = true;
    this.root.querySelectorAll('.rc-note').forEach(n => n.remove());
    Audio.swoosh();
    const portal = this.root.querySelector('#rc-portal-fx');
    let done = false;
    let guard = 0;
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(guard);
      this._transitioning = false;
      if (portal) {
        if (window.gsap) window.gsap.killTweensOf(portal);
        portal.classList.remove('rc-portal-css');
        portal.style.opacity = '0';
        portal.style.transform = '';
      }
      this.goTo(1);
    };
    if (!portal || RM) { finish(); return; }
    if (window.gsap) {
      try {
        window.gsap.ticker.lagSmoothing(0);
        window.gsap.ticker.wake();
      } catch (_) {}
      guard = setTimeout(finish, 1000);
      const tl = window.gsap.timeline({ onComplete: finish });
      tl.fromTo(portal,
        { opacity: 0.2, scale: 1 },
        { opacity: 1, scale: 9.5, duration: 0.85, ease: 'power3.inOut' }
      );
    } else {
      portal.classList.add('rc-portal-css');
      guard = setTimeout(finish, 860);
    }
  }

  _applyCh1Time(t) {
    const clamped = clamp(t, 0, CH1_DURATION);
    const pct = (clamped / CH1_DURATION) * 100;
    const bar = this.root.querySelector('#rc-ch1-bar');
    const clock = this.root.querySelector('#rc-ch1-clock');
    const phaseEl = this.root.querySelector('#rc-ch1-phase');
    const statusEl = this.root.querySelector('#rc-ch1-status');
    const contBtn = this.root.querySelector('#rc-ch1-continue');

    if (bar) bar.style.width = `${pct.toFixed(1)}%`;
    if (clock) {
      const sec = Math.floor(clamped);
      clock.textContent = `00:${String(sec).padStart(2, '0')} / 00:${CH1_DURATION}`;
    }

    let beatIdx = CH1_BEATS.findIndex(b => clamped >= b.start && clamped < b.end);
    if (beatIdx < 0) beatIdx = CH1_BEATS.length - 1;
    const beat = CH1_BEATS[beatIdx];

    if (beatIdx !== this._ch1LastBeat) {
      this._ch1LastBeat = beatIdx;
      if (phaseEl) phaseEl.textContent = beat.phase;
      if (statusEl) statusEl.textContent = beat.status;

      const heroSvg = this.root.querySelector('#rc-ch1-hero .rc-hero');
      if (heroSvg) {
        heroSvg.className.baseVal = `rc-hero rc-${beat.pose} rc-hero-desk34`;
      }
      const cyan = this.root.querySelector('#rc-fx-cyan');
      const amber = this.root.querySelector('#rc-fx-amber');
      if (cyan) cyan.style.opacity = String(beat.cyan);
      if (amber) amber.style.opacity = String(beat.amber);
      if (contBtn) contBtn.classList.toggle('rc-pulse-ready', beatIdx === CH1_BEATS.length - 1);
    }

    // Smooth camera push-in along the 40s beat (unless reduced motion)
    if (!RM) {
      const ch1Cam = this.root.querySelector('.rc-scene[data-scene="0"] #rc-ch1-frame');
      if (ch1Cam) {
        const localFrac = clamp((clamped - beat.start) / Math.max(0.1, beat.end - beat.start), 0, 1);
        const s = beat.camScale[0] + (beat.camScale[1] - beat.camScale[0]) * localFrac;
        ch1Cam.style.transform = `scale(${s.toFixed(4)})`;
      }
    }

    // Subtitle + fallback speech sync when no real narration.mp3 is playing
    if (!this._hasRealNarration) {
      const cueIdx = CH1_CUES.findIndex(c => clamped >= c.start && clamped < c.end);
      const cap = this.root.querySelector('#rc-caption');
      if (cueIdx >= 0 && cueIdx !== this._ch1LastCue) {
        this._ch1LastCue = cueIdx;
        const cue = CH1_CUES[cueIdx];
        if (cap) { cap.textContent = cue.text; if (this._subsOn) cap.classList.add('rc-show'); }
        Speech.say(cue.text);
      } else if (cueIdx < 0 && clamped >= CH1_DURATION && cap) {
        // Keep last guidance cue visible neatly
      }
    }
  }

  open() {
    if (this._open) return; this._open = true;
    document.removeEventListener('keydown', this._onKey);
    document.addEventListener('keydown', this._onKey);
    const s = this._stage; s.hidden = false; s.classList.toggle('rc-rm', RM);
    const grain = s.querySelector('.rc-grain'); if (grain) grain.style.display = RM ? 'none' : '';
    requestAnimationFrame(() => s.classList.add('rc-in'));
    document.documentElement.style.overflow = 'hidden';
    this._prevFocus = document.activeElement;
    this.root.querySelector('#rc-intro').classList.remove('rc-hide');
    this.root.querySelector('#rc-end').classList.add('rc-hide');
    loadManifest().then(m => { this._manifest = m; });
    this._hydrateChapterAssets(0);
    if (!RM) {
      const l2 = this.root.querySelector('#rc-intro-line2');
      setTimeout(() => { if (l2) { l2.style.transition = 'opacity .8s'; l2.style.opacity = '1'; } }, 1400);
    } else {
      const l2 = this.root.querySelector('#rc-intro-line2');
      if (l2) l2.style.opacity = '1';
    }
    this._scene = 0;
    setTimeout(() => { const ent = this.root.querySelector('#rc-enter'); if (ent) ent.focus(); }, 50);
    this._startLoop();
  }

  enter() {
    this.root.querySelector('#rc-intro').classList.add('rc-hide');
    this.root.querySelector('#rc-end').classList.add('rc-hide');
    Audio.start(); Audio.swoosh();
    this.goTo(0, true);
    const focusable = this.root.querySelectorAll('.rc-scene.rc-active button, .rc-scene.rc-active a');
    if (focusable[0]) focusable[0].focus();
  }

  replay() {
    this.root.querySelector('#rc-end').classList.add('rc-hide');
    Audio.start();
    this.goTo(0, true);
  }

  goTo(i, fromEnter) {
    const n = SCENES.length; i = ((i % n) + n) % n; this._scene = i;
    this._hydrateChapterAssets(i);
    this.root.querySelectorAll('.rc-note').forEach(node => node.remove());
    const scenes = [...this.root.querySelectorAll('.rc-scene')];
    scenes.forEach((sc, idx) => { sc.classList.toggle('rc-active', idx === i); sc.setAttribute('aria-hidden', String(idx !== i)); });
    this.root.querySelectorAll('[data-ch],[data-ch2]').forEach(b => b.setAttribute('aria-current', String(+(b.dataset.ch ?? b.dataset.ch2) === i)));
    const readout = this.root.querySelector('#rc-readout'); if (readout) readout.textContent = `CHAPTER ${String(i + 1).padStart(2, '0')} / 0${n}`;
    const prog = this.root.querySelector('#rc-progress'); if (prog) prog.style.width = `${((i + 1) / n) * 100}%`;

    // Reset Chapter 01 timeline whenever entering Chapter 01
    if (i === 0) {
      this._ch1Elapsed = 0; this._ch1LastBeat = -1; this._ch1LastCue = -1;
      this._applyCh1Time(0);
    }

    const s = SCENES[i]; this._speak(s, fromEnter);
    const cam = scenes[i] && scenes[i].querySelector('[data-camera]');
    if (cam && !RM) {
      if (window.gsap) { window.gsap.fromTo(cam, { scale: 1.04, opacity: .75, xPercent: (i % 2 ? 1.2 : -1.2) }, { scale: 1, opacity: 1, xPercent: 0, duration: 1.05, ease: 'power3.out' }); }
      else { cam.style.transform = 'scale(1.04)'; requestAnimationFrame(() => { cam.style.transform = 'none'; }); }
    }
    Audio.swoosh();
    clearTimeout(this._endT);
    this._initCanvas(scenes[i]);
  }

  async _speak(s) {
    if (this._paused) return;
    const cap = this.root.querySelector('#rc-caption');
    const full = s.narration.join(' ');
    this._clearCues();
    this._hasRealNarration = false;

    const chapterIdx = this._scene;
    const chKey = String(chapterIdx + 1).padStart(2, '0');
    const manifest = this._manifest || await loadManifest();
    if (this._scene !== chapterIdx || this._paused) return;

    const chMeta = manifest && manifest.chapters && manifest.chapters[chKey];
    const audioMeta = chMeta && chMeta.audio;
    const dir = Narration.chapterDir(chapterIdx);

    // Load real subtitles.json if listed in manifest
    let cues = (s.subtitles && s.subtitles.length) ? s.subtitles : estimateCues(s.narration);
    if (audioMeta && audioMeta.subtitles) {
      try {
        const subRes = await fetch(assetUrl('./' + audioMeta.subtitles.replace(/^chronicles\//, '')));
        if (subRes.ok) { const subJson = await subRes.json(); if (Array.isArray(subJson.cues) && subJson.cues.length) cues = subJson.cues; }
      } catch (_) {}
    }

    if (audioMeta && audioMeta.narration) {
      const narrationUrl = assetUrl('./' + audioMeta.narration.replace(/^chronicles\//, ''));
      this._hasRealNarration = true;
      Narration.stop();
      Narration.playNarration(narrationUrl, (t) => {
        this._syncCues(cues, t, cap, full);
        if (chapterIdx === 0) { this._ch1Elapsed = t; this._applyCh1Time(t); }
      }, null, Audio.muted);
      if (audioMeta.music) {
        Narration.playMusic(assetUrl('./' + audioMeta.music.replace(/^chronicles\//, '')), Audio.muted, true);
      }
      return;
    }

    // Fallback when real audio is absent:
    // Chapter 01 uses the synchronized 40s timeline clock inside _startLoop();
    // Chapters 02-07 use scheduled cues + Web Speech fallback.
    if (chapterIdx === 0) {
      const firstCue = cues[0] ? cues[0].text : full;
      if (cap) { cap.textContent = firstCue; if (this._subsOn) cap.classList.add('rc-show'); }
      return;
    }

    if (cap) { cap.textContent = full; if (this._subsOn) cap.classList.add('rc-show'); }
    clearTimeout(this._capT);
    this._capT = setTimeout(() => cap && cap.classList.remove('rc-show'), Math.max(3200, 1400 + full.length * 30));
    Speech.say(full);
    this._scheduleCues(cues, cap);
    if (!manifest) {
      Narration.playMusic(dir + 'music.mp3', Audio.muted, false);
    }
  }

  _syncCues(cues, t, cap, full) {
    if (!this._subsOn || !cap) return;
    const active = cues.filter(c => t >= c.start && t < c.end).slice(-1)[0];
    if (active) { cap.textContent = active.text; cap.classList.add('rc-show'); }
    else if (t <= (cues[0] ? cues[0].start : 0)) { cap.textContent = full; }
  }

  _scheduleCues(cues, cap) {
    cues.forEach(c => {
      this._subTimers.push(setTimeout(() => { if (this._subsOn && !this._paused && cap) { cap.textContent = c.text; cap.classList.add('rc-show'); } }, c.start * 1000));
      this._subTimers.push(setTimeout(() => { if (cap && cap.textContent === c.text) cap.classList.remove('rc-show'); }, c.end * 1000));
    });
  }

  _clearCues() { (this._subTimers || []).forEach(clearTimeout); this._subTimers = []; Narration.stop(); }

  _initCanvas(scene) {
    if (!scene) return; const canvas = scene.querySelector('.rc-canvas'); if (!canvas) return;
    const kind = SCENES[+scene.dataset.scene].key; const ctx = canvas.getContext('2d'); if (!ctx) { canvas.style.display = 'none'; return; }
    const dprOf = () => Math.min(2, window.devicePixelRatio || 1);
    const resize = () => {
      const host = canvas.parentElement || scene; const r = host.getBoundingClientRect(); const dpr = dprOf();
      if (r.width < 2 || r.height < 2) return;
      canvas.width = Math.max(1, Math.round(r.width * dpr)); canvas.height = Math.max(1, Math.round(r.height * dpr)); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    canvas._resize = resize; scene._kind = kind; scene._ctx = ctx; scene._canvas = canvas;
    requestAnimationFrame(() => { resize(); const d = dprOf(); sceneBg(ctx, kind, canvas.width / d, canvas.height / d, 0, true); });
  }

  _startLoop() {
    cancelAnimationFrame(this._raf);
    if (!this._ro) {
      this._ro = new ResizeObserver(() => {
        const active = this.root.querySelector('.rc-scene.rc-active');
        if (active && active._canvas && active._canvas._resize) active._canvas._resize();
      });
      this._ro.observe(this);
    }
    this._lastFrameTs = performance.now();
    const frame = (time) => {
      const dt = Math.min(0.1, Math.max(0, (time - this._lastFrameTs) / 1000));
      this._lastFrameTs = time;
      const active = this.root.querySelector('.rc-scene.rc-active');
      const introHidden = this.root.querySelector('#rc-intro')?.classList.contains('rc-hide');

      if (active && active._ctx && active._canvas && !RM && !this._paused) {
        const c = active._canvas, ctx = active._ctx; const dpr = Math.min(2, window.devicePixelRatio || 1);
        sceneBg(ctx, active._kind, c.width / dpr, c.height / dpr, time, false, active._light || 1);
      }

      // Advance Chapter 01 40-second timeline when active, unpaused, and intro dismissed
      if (this._scene === 0 && introHidden && !this._paused && !this._hasRealNarration && this._ch1Elapsed < CH1_DURATION) {
        this._ch1Elapsed = Math.min(CH1_DURATION, this._ch1Elapsed + dt);
        this._applyCh1Time(this._ch1Elapsed);
      }

      // Depth parallax across independent layers (disabled under reduced motion)
      if (!RM && this._px !== undefined && active) {
        const par = active.querySelector('[data-par]');
        if (par) par.style.transform = `translate3d(${(this._px * -6).toFixed(2)}px, ${(this._py * -4).toFixed(2)}px, 0)`;
        active.querySelectorAll('[data-parbg]').forEach(l => {
          const k = +(l.dataset.parbg || 0);
          l.style.transform = `translate3d(${(this._px * k).toFixed(2)}px, ${(this._py * k * 0.7).toFixed(2)}px, 0)`;
        });
      }
      this._raf = requestAnimationFrame(frame);
    };
    this._raf = requestAnimationFrame(frame);
    this._onMove = (e) => { const r = this._stage.getBoundingClientRect(); this._px = (e.clientX - r.left) / r.width - 0.5; this._py = (e.clientY - r.top) / r.height - 0.5; };
    this._stage.addEventListener('pointermove', this._onMove, { passive: true });
    const first = this.root.querySelector('.rc-scene.rc-active'); if (first) this._initCanvas(first);
  }

  _onKey(e) {
    if (!this._open) return;
    if (e.key === 'Escape') { e.preventDefault(); this.close(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); this.goTo(this._scene + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); this.goTo(this._scene - 1); }
    else if (e.key === 'Home') { e.preventDefault(); this.goTo(0); }
    else if (e.key === 'End') { e.preventDefault(); this.goTo(SCENES.length - 1); }
    else if (e.key === 'p' || e.key === 'P') { e.preventDefault(); this.togglePause(); }
    else if (e.key === 'Tab') {
      const f = [...this.root.querySelectorAll('button,a,[tabindex]:not([tabindex="-1"])')].filter(el => !el.disabled && el.getBoundingClientRect().width > 0 && !el.closest('.rc-hide'));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1]; const active = this.root.activeElement || document.activeElement;
      if (e.shiftKey && (active === first || !this.root.contains(active))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
    }
  }

  showEnd() { this.root.querySelector('#rc-end').classList.remove('rc-hide'); Speech.stop(); }

  togglePause() { if (this._paused) this.resume(); else this.pause(); }
  pause() {
    if (this._paused) return; this._paused = true;
    Speech.stop(); Audio.suspend(); Narration.pause(); this._clearCues();
    const btn = this.root.querySelector('#rc-pause'); if (btn) { btn.setAttribute('aria-pressed', 'true'); btn.textContent = 'Resume'; }
    this._stage.classList.add('rc-paused');
  }
  resume() {
    if (!this._paused) return; this._paused = false;
    Audio.resume(); Narration.resume();
    const btn = this.root.querySelector('#rc-pause'); if (btn) { btn.setAttribute('aria-pressed', 'false'); btn.textContent = 'Pause'; }
    this._stage.classList.remove('rc-paused');
    if (this._scene !== 0) this._speak(SCENES[this._scene]);
    else {
      const cue = CH1_CUES[this._ch1LastCue];
      if (cue) Speech.say(cue.text);
    }
  }
  close() {
    if (!this._open) return; this._open = false;
    const s = this._stage; s.classList.remove('rc-in');
    Audio.stop(); Speech.stop(); this._clearCues(); document.documentElement.style.overflow = '';
    cancelAnimationFrame(this._raf);
    setTimeout(() => { s.hidden = true; }, RM ? 0 : 500);
    document.removeEventListener('keydown', this._onKey);
    if (this._prevFocus && this._prevFocus.focus) { try { this._prevFocus.focus(); } catch (_) {} }
  }
}

function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }

// reusable foreground / middle-ground / background layering
function sceneLayers(s) {
  if (!s || !s.layers) return s ? s.art : '';
  const L = s.layers;
  return `<div class="rc-layers">
    <div class="rc-layer rc-layer-bg" data-parbg="6">${L.background || ''}</div>
    <div class="rc-layer rc-layer-mg" data-parbg="3">${s.art}</div>
    <div class="rc-layer rc-layer-fg" data-parbg="-9">${L.foreground || ''}</div>
  </div>`;
}

if (!customElements.get('roshan-chronicles')) customElements.define('roshan-chronicles', RoshanChronicles);

export { RoshanChronicles, SCENES, CH1_DURATION, CH1_BEATS, CH1_CUES };
