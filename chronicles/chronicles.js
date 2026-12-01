/* THE ROSHAN CHRONICLES — an interactive cinematic biographical experience.
   Self-contained custom element <roshan-chronicles>. Additive; touches nothing else.
   No external assets; no autoplay; honest facts only; reduced-motion aware. */

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cssUrl = new URL('./chronicles.css', import.meta.url).href;

// ---------- consistent stylized 2.5D protagonist: Roshan ----------
function protagonist(pose = 'idle', walking = false) {
  const cls = `rc-hero${walking ? ' rc-walking' : ''} rc-${pose}`;
  return `<svg class="${cls}" viewBox="0 0 120 150" role="img" aria-label="Animated protagonist Roshan, a young computer science student">
  <defs><linearGradient id="rcSkin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c88a5e"/><stop offset="1" stop-color="#a96b45"/></linearGradient>
  <linearGradient id="rcHoodie" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f6f7a"/><stop offset="1" stop-color="#11424a"/></linearGradient></defs>
  <g class="rc-pose">
    <!-- legs -->
    <g class="rc-leg-l"><rect x="44" y="108" width="12" height="34" rx="6" fill="#1e293b"/><rect x="42" y="138" width="16" height="8" rx="4" fill="#0b1222"/></g>
    <g class="rc-leg-r"><rect x="64" y="108" width="12" height="34" rx="6" fill="#1e293b"/><rect x="62" y="138" width="16" height="8" rx="4" fill="#0b1222"/></g>
    <!-- hoodie body -->
    <path d="M30 96 Q30 78 50 76 Q70 78 90 96 L92 116 Q60 124 28 116 Z" fill="url(#rcHoodie)"/>
    <path d="M50 76 Q60 84 70 76" fill="none" stroke="#0c3a42" stroke-width="2"/>
    <!-- arms -->
    <g class="rc-arm-l"><rect x="20" y="92" width="11" height="30" rx="5.5" fill="url(#rcHoodie)"/><circle cx="25.5" cy="123" r="5" fill="url(#rcSkin)"/></g>
    <g class="rc-arm-r"><rect x="89" y="92" width="11" height="30" rx="5.5" fill="url(#rcHoodie)"/><circle cx="94.5" cy="123" r="5" fill="url(#rcSkin)"/></g>
    <!-- head + curls -->
    <circle cx="60" cy="48" r="22" fill="url(#rcSkin)"/>
    <path d="M40 44 Q38 24 60 22 Q82 24 80 44 Q78 30 60 30 Q42 30 40 44Z" fill="#241712"/>
    <path d="M40 44 Q36 50 42 52 M80 44 Q84 50 78 52" fill="none" stroke="#241712" stroke-width="3"/>
    <circle cx="40" cy="46" r="4" fill="#241712"/><circle cx="80" cy="46" r="4" fill="#241712"/>
    <!-- face -->
    <ellipse cx="53" cy="48" rx="2.4" ry="3.2" fill="#241712"/><ellipse cx="67" cy="48" rx="2.4" ry="3.2" fill="#241712"/>
    <path d="M53 58 Q60 62 67 58" fill="none" stroke="#6b3f2a" stroke-width="1.6" stroke-linecap="round"/>
    <!-- hoodie collar -->
    <path d="M44 74 Q60 82 76 74" fill="none" stroke="#0c3a42" stroke-width="3"/>
  </g></svg>`;
}

// ---------- real story (no invented achievements) ----------
const SCENES = [
  { id: 1, kicker: 'CHAPTER 01', title: 'The Beginning: A Mind Full of Questions', key: 'beginning', pose: 'sit', walking: false,
    narration: [
      "Some people know exactly where they are going. Others begin with something much simpler. A question.",
      "Roshan was fascinated by the possibility of understanding how things work. Not just using technology, but discovering what happens behind it."
    ],
    art: `<div class="rc-scene-inner"><div class="rc-hero-wrap" data-par="14">${protagonist('sit')}</div>
      <div><p class="rc-kicker">CHAPTER 01</p><h2 class="rc-title">A quiet room. One question.</h2>
      <p class="rc-lead">A computer screen in the dark. Books, handwritten notes, random ideas. The beginning of a movie about curiosity.</p></div>
      <div class="rc-discovery"><b>The screen expands into a digital universe.</b> Watch the transition into the world of computation.</div></div>` },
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

// ---------- procedural canvas environments (no external art) ----------
const KEYWORDS = ['def', 'f(x)', '∫', '∑', 'λ', '∇', 'P(A|B)', 'O(n)', '<code/>', 'while', 'neuron', 'DNA', '0101', 'AI', 'proof', 'loop', 'grad', 'entropy', 'star', 'idea', 'why?'];
function sceneBg(ctx, kind, w, h, t, rm) {
  ctx.clearRect(0, 0, w, h);
  // base deep gradient
  const g = ctx.createLinearGradient(0, 0, 0, h);
  const palettes = {
    beginning: ['#05070f', '#0a1422'], computation: ['#04080f', '#0a1a26'], lab: ['#060816', '#0e1430'],
    workshop: ['#050912', '#101a2e'], people: ['#070a14', '#13202a'], space: ['#02030a', '#0a0a24'], horizon: ['#0a0a18', '#3a2a3a']
  };
  const [c1, c2] = palettes[kind] || ['#02040a', '#0a0f1c'];
  g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);

  // volumetric light shafts
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const shafts = kind === 'horizon' ? 5 : 3;
  for (let i = 0; i < shafts; i++) {
    const x = (w * (0.2 + 0.6 * ((i + 0.5) / shafts))) + (rm ? 0 : Math.sin(t * 0.0004 + i) * 30);
    const grad = ctx.createLinearGradient(x, 0, x + 80, h);
    grad.addColorStop(0, 'rgba(120,170,255,0.06)'); grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 120, 0); ctx.lineTo(x + 60, h); ctx.lineTo(x - 60, h); ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  // floating particles + scattered ideas (purposeful, calm)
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

  // scattered equations / code (chapter 1 + computation + lab)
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

  // neural network pulses (computation + lab)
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

  // starfield + planetary arc (space)
  if (kind === 'space' || kind === 'horizon') {
    ctx.save();
    const stars = rm ? 120 : 200;
    for (let i = 0; i < stars; i++) { const seed = i * 12.9898; const x = (Math.sin(seed) * 43758.5453 % 1 + 1) % 1 * w; const y = (Math.sin(seed * 1.3) * 43758.5453 % 1 + 1) % 1 * h * 0.7; const tw = rm ? 0.7 : 0.4 + 0.6 * (Math.sin(t * 0.001 + i) * 0.5 + 0.5); ctx.globalAlpha = tw; ctx.fillStyle = '#e2e8f0'; ctx.fillRect(x, y, 1.4, 1.4); }
    ctx.globalAlpha = 1;
    if (kind === 'space') { ctx.strokeStyle = 'rgba(129,140,248,0.35)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(w * 0.5, h * 1.1, h * 0.7, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
    ctx.restore();
  }

  // sunrise horizon glow
  if (kind === 'horizon') {
    const sun = ctx.createRadialGradient(w * 0.5, h * 0.92, 0, w * 0.5, h * 0.92, h * 0.6);
    sun.addColorStop(0, 'rgba(251,191,36,0.5)'); sun.addColorStop(0.4, 'rgba(244,114,182,0.18)'); sun.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sun; ctx.fillRect(0, 0, w, h);
    // futuristic city silhouette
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
    get muted() { return muted; }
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
  constructor() { super(); this.root = this.attachShadow({ mode: 'open' }); this._onKey = this._onKey.bind(this); this._raf = 0; this._scene = 0; this._standalone = false; }

  connectedCallback() {
    this._standalone = this.hasAttribute('standalone');
    const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = cssUrl; this.root.appendChild(link);
    this.render();
    // sync theme with host
    const applyTheme = () => { const light = document.documentElement.classList.contains('light'); this.toggleAttribute('data-theme-light', light); };
    applyTheme(); this._themeObs = new MutationObserver(applyTheme); this._themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    if (this._standalone || this.hasAttribute('open')) this.open();
  }
  disconnectedCallback() { this.close(); if (this._themeObs) this._themeObs.disconnect(); cancelAnimationFrame(this._raf); }

  render() {
    const chapters = SCENES.map((s, i) => `<button class="rc-chapter" data-ch="${i}" aria-current="${i === 0}" aria-label="Go to chapter ${s.id}: ${esc(s.title)}"></button>`).join('');
    const scenes = SCENES.map((s, i) => `<section class="rc-scene" data-scene="${i}" aria-roledescription="scene" aria-label="${esc(s.kicker + ' ' + s.title)}">
        <canvas class="rc-canvas" aria-hidden="true"></canvas>
        <div class="rc-camera" data-camera><div class="rc-parallax" data-par>${s.art}</div></div>
      </section>`).join('');
    this.root.innerHTML = `
      <div class="rc-stage" role="dialog" aria-modal="true" aria-label="THE ROSHAN CHRONICLES — interactive cinematic experience" hidden>
        <div class="rc-grain" aria-hidden="true"></div>
        <header class="rc-top">
          <div class="rc-brand"><b>THE ROSHAN CHRONICLES</b><span>An unfinished story of curiosity, computation and everything beyond.</span></div>
          <div class="rc-controls">
            <div class="rc-chapters" role="tablist" aria-label="Chapters">${chapters}</div>
            <button class="rc-btn" id="rc-narration" aria-pressed="${Speech.enabled}" title="Toggle narration (subtitles always shown)">🎙 Narration</button>
            <button class="rc-btn" id="rc-mute" aria-pressed="${Audio.muted}" title="Mute sound">🔊 Sound</button>
            <button class="rc-btn" id="rc-skip" title="Skip introduction">Skip intro</button>
            <button class="rc-btn" id="rc-close" aria-label="Close experience" title="Close (Esc)">✕ Close</button>
          </div>
        </header>
        <main class="rc-view">${scenes}</main>
        <div class="rc-caption" id="rc-caption" aria-live="polite"></div>
        <footer class="rc-bottom">
          <span class="rc-readout" id="rc-readout">CHAPTER 01 / 07</span>
          <span class="rc-readout" id="rc-hint">Click objects to discover · ← → chapters · Esc close</span>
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
    $('#rc-mute').addEventListener('click', (e) => { const m = !Audio.muted; Audio.setMuted(m); e.currentTarget.setAttribute('aria-pressed', String(m)); e.currentTarget.textContent = m ? '🔇 Sound' : '🔊 Sound'; });
    $$('[data-ch]').forEach(b => b.addEventListener('click', () => this.goTo(+b.dataset.ch)));
    $$('[data-ch2]').forEach(b => b.addEventListener('click', () => this.goTo(+b.dataset.ch2)));
    // interactive discoveries
    this.root.addEventListener('click', (e) => { const obj = e.target.closest('.rc-obj'); if (obj) { e.preventDefault(); this._note(obj); Audio.ui(); } });
    // chapter 07 → end screen
    this.root.addEventListener('click', (e) => { if (e.target.closest('[data-to-end]')) { this.showEnd(); } });
    // keyboard
    document.addEventListener('keydown', this._onKey);
    // interactive destinations inside shadow
    ['#rc-dest-work', '#rc-dest-projects', '#rc-dest-connect'].forEach(sel => { const a = $(sel); if (!a) return; a.addEventListener('click', () => { /* let it navigate; close overlay first */ if (!this._standalone) this.close(); }); });
  }

  _note(obj) {
    // portal stations with real destinations
    const st = obj.dataset.station;
    const hrefEl = obj.querySelector('span[style*="display:none"]');
    let noteText = obj.dataset.note || '';
    // per-station reveal
    const note = document.createElement('div');
    note.className = 'rc-note rc-show'; note.textContent = noteText;
    this.root.appendChild(note);
    const r = obj.getBoundingClientRect(); const sr = this._stage.getBoundingClientRect();
    note.style.left = `${clamp(r.left - sr.left, 8, sr.width - 270)}px`; note.style.top = `${clamp(r.bottom - sr.top + 6, 8, sr.height - 90)}px`;
    clearTimeout(this._noteT); this._noteT = setTimeout(() => note.remove(), 3800);
    // project portal → open real demo in new tab (non-fabricated)
    if (hrefEl && hrefEl.textContent) { /* keep in-story; user can open work at end. no auto nav to not break scene */ }
    Speech.say(noteText);
  }

  open() {
    if (this._open) return; this._open = true;
    const s = this._stage; s.hidden = false; s.classList.toggle('rc-rm', RM); const grain = s.querySelector('.rc-grain'); if (grain) grain.style.display = RM ? 'none' : ''; requestAnimationFrame(() => s.classList.add('rc-in'));
    document.documentElement.style.overflow = 'hidden';
    // focus management
    this._prevFocus = document.activeElement;
    // show intro; start audio only after user interaction (we're inside a click handler or standalone auto-open)
    this.root.querySelector('#rc-intro').classList.remove('rc-hide');
    this.root.querySelector('#rc-end').classList.add('rc-hide');
    if (RM) { /* keep intro text simple in reduced motion */ }
    // gentle intro reveal
    if (!RM) {
      const l1 = this.root.querySelector('#rc-intro-line'), l2 = this.root.querySelector('#rc-intro-line2');
      setTimeout(() => { l2.style.transition = 'opacity .8s'; l2.style.opacity = '1'; }, 1400);
    }
    // start at scene 0 once entered
    this._scene = 0;
    setTimeout(() => { if (this.root.querySelector('#rc-enter')) this.root.querySelector('#rc-enter').focus(); }, 50);
    this._startLoop();
  }

  enter() {
    // called by user gesture → safe to start audio
    this.root.querySelector('#rc-intro').classList.add('rc-hide');
    this.root.querySelector('#rc-end').classList.add('rc-hide');
    Audio.start(); Audio.swoosh();
    this.goTo(0, true);
    // standalone also speaks intro line
    Speech.say('Every journey begins with a question. What if there\'s more to discover?');
    setTimeout(() => { if (this.root.querySelector('#rc-enter')) {} }, 0);
    const focusable = this.root.querySelectorAll('.rc-scene.rc-active button, .rc-scene.rc-active a');
    if (focusable[0]) focusable[0].focus();
  }

  replay() { this.root.querySelector('#rc-end').classList.add('rc-hide'); Audio.start(); this.goTo(0, true); Speech.say(SCENES[0].narration[0]); }

  goTo(i, fromEnter) {
    const n = SCENES.length; i = ((i % n) + n) % n; this._scene = i;
    const scenes = [...this.root.querySelectorAll('.rc-scene')];
    scenes.forEach((sc, idx) => { sc.classList.toggle('rc-active', idx === i); sc.setAttribute('aria-hidden', String(idx !== i)); });
    // chapter buttons
    this.root.querySelectorAll('[data-ch],[data-ch2]').forEach(b => b.setAttribute('aria-current', String(+(b.dataset.ch ?? b.dataset.ch2) === i)));
    // readout + progress
    const readout = this.root.querySelector('#rc-readout'); if (readout) readout.textContent = `CHAPTER ${String(i + 1).padStart(2, '0')} / 0${n}`;
    const prog = this.root.querySelector('#rc-progress'); if (prog) prog.style.width = `${((i + 1) / n) * 100}%`;
    // caption + narration
    const s = SCENES[i]; this._speak(s, fromEnter);
    // reset camera + retrigger transition (GSAP if available, CSS fallback)
    const cam = scenes[i] && scenes[i].querySelector('[data-camera]');
    if (cam && !RM) {
      if (window.gsap) { window.gsap.fromTo(cam, { scale: 1.06, opacity: .7 }, { scale: 1, opacity: 1, duration: 1.15, ease: 'power3.out' }); }
      else { cam.style.transform = 'scale(1.06)'; requestAnimationFrame(() => { cam.style.transform = 'none'; }); }
    }
    // per-scene hero pose/walking state is baked into SVG; re-trigger walk
    Audio.swoosh();
    // end screen after last chapter when arriving at final scene manually? only via replay; show end after dwell on ch7
    clearTimeout(this._endT);
    if (i === n - 1) { this._endT = setTimeout(() => { /* don't auto-hide; user reaches end */ }, 0); }
    this._initCanvas(scenes[i]);
  }

  _speak(s, fromEnter) {
    const cap = this.root.querySelector('#rc-caption');
    const full = s.narration.join(' ');
    cap.textContent = full; cap.classList.add('rc-show');
    clearTimeout(this._capT); this._capT = setTimeout(() => cap.classList.remove('rc-show'), Math.max(3200, 1400 + full.length * 30));
    if (!RM) { /* brief caption */ }
    Speech.say(full);
  }

  _initCanvas(scene) {
    if (!scene) return; const canvas = scene.querySelector('.rc-canvas'); if (!canvas) return;
    const kind = SCENES[+scene.dataset.scene].key; const ctx = canvas.getContext('2d'); if (!ctx) { canvas.style.display = 'none'; return; }
    const dprOf = () => Math.min(2, window.devicePixelRatio || 1);
    const resize = () => {
      const host = canvas.parentElement || scene; const r = host.getBoundingClientRect(); const dpr = dprOf();
      if (r.width < 2 || r.height < 2) return; // not laid out yet
      canvas.width = Math.max(1, Math.round(r.width * dpr)); canvas.height = Math.max(1, Math.round(r.height * dpr)); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    canvas._resize = resize; scene._kind = kind; scene._ctx = ctx; scene._canvas = canvas;
    requestAnimationFrame(() => { resize(); const d = dprOf(); sceneBg(ctx, kind, canvas.width / d, canvas.height / d, 0, true); }); // draw fallback frame
  }

  _startLoop() {
    cancelAnimationFrame(this._raf);
    const canvases = [...this.root.querySelectorAll('.rc-canvas')];
    // resize observer
    if (!this._ro) { this._ro = new ResizeObserver(() => { const active = this.root.querySelector('.rc-scene.rc-active'); if (active && active._canvas && active._canvas._resize) { active._canvas._resize(); } }); this._ro.observe(this); }
    const frame = (time) => {
      const active = this.root.querySelector('.rc-scene.rc-active');
      if (active && active._ctx && active._canvas && !RM) {
        const c = active._canvas, ctx = active._ctx; const dpr = Math.min(2, window.devicePixelRatio || 1);
        sceneBg(ctx, active._kind, c.width / dpr, c.height / dpr, time, false);
      }
      // parallax on mouse
      if (!RM && this._px !== undefined) { const par = active && active.querySelector('[data-par]'); if (par) par.style.transform = `translate3d(${this._px * -10}px, ${this._py * -8}px, 0)`; const hero = active && active.querySelector('.rc-hero-wrap'); if (hero) hero.style.transform = `translate3d(${this._px * 14}px, ${this._py * 10}px, 0)`; }
      this._raf = requestAnimationFrame(frame);
    };
    this._raf = requestAnimationFrame(frame);
    // mouse parallax
    this._onMove = (e) => { const r = this._stage.getBoundingClientRect(); this._px = (e.clientX - r.left) / r.width - 0.5; this._py = (e.clientY - r.top) / r.height - 0.5; };
    this._stage.addEventListener('pointermove', this._onMove, { passive: true });
    // init first scene canvas
    const first = this.root.querySelector('.rc-scene.rc-active'); if (first) this._initCanvas(first);
    // prepare canvases for other scenes lazily on first show (lazy heavy scenes)
    canvases.forEach(c => { /* drawn on goTo */ });
  }

  _onKey(e) {
    if (!this._open) return;
    if (e.key === 'Escape') { e.preventDefault(); this.close(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); this.goTo(this._scene + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); this.goTo(this._scene - 1); }
    else if (e.key === 'Home') { e.preventDefault(); this.goTo(0); }
    else if (e.key === 'End') { e.preventDefault(); this.goTo(SCENES.length - 1); }
    else if (e.key === 'Tab') {
      // focus trap inside the dialog
      const f = [...this.root.querySelectorAll('button,a,[tabindex]:not([tabindex="-1"])')].filter(el => !el.disabled && el.getBoundingClientRect().width > 0 && !el.closest('.rc-hide'));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1]; const active = this.root.activeElement || document.activeElement;
      if (e.shiftKey && (active === first || !this.root.contains(active))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
    }
  }

  // public: show end screen (e.g. after chapter 07 dwell) + nav
  showEnd() { this.root.querySelector('#rc-end').classList.remove('rc-hide'); Speech.stop(); }
  close() {
    if (!this._open) return; this._open = false;
    const s = this._stage; s.classList.remove('rc-in');
    Audio.stop(); Speech.stop(); document.documentElement.style.overflow = '';
    cancelAnimationFrame(this._raf);
    setTimeout(() => { s.hidden = true; }, RM ? 0 : 500);
    document.removeEventListener('keydown', this._onKey);
    if (this._prevFocus && this._prevFocus.focus) { try { this._prevFocus.focus(); } catch (_) {} }
  }
}

function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }

if (!customElements.get('roshan-chronicles')) customElements.define('roshan-chronicles', RoshanChronicles);

// "Show end" at completion: chapter 07 dwell → reveal end screen (honest, not auto-skip)
// expose helper
export { RoshanChronicles, SCENES };
