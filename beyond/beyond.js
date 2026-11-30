// BEYOND THE CODE — a small orbital personal story
// An isolated custom element. Its markup and styling live in a shadow root.
import { scenesA } from './scenes-a.js';
import { scenesB } from './scenes-b.js';

const SCENES = [
  {
    id: 1,
    chapter: 'Curiosity',
    main: 'It usually starts with a question.',
    support: 'I have always been more interested in understanding how things work than simply knowing that they do.',
    mark: ['question']
  },
  {
    id: 2,
    chapter: 'Computer Science',
    main: 'Somewhere between logic and imagination.',
    support: 'Computer Science gave that curiosity a language. AI and Machine Learning gave it an entirely new playground.',
    mark: ['logic', 'imagination']
  },
  {
    id: 3,
    chapter: 'Building',
    main: 'Learning became more interesting when I started building.',
    support: 'From machine learning experiments to synthetic data generation and intelligent systems, I began exploring how ideas could become useful things.',
    mark: ['building']
  },
  {
    id: 4,
    chapter: 'Mentoring',
    main: 'Then I discovered that learning travels both ways.',
    support: 'As an AIML mentor and core team member at V-Dart Academy, teaching others made me rethink concepts, explain ideas differently, and learn things I might otherwise have missed.',
    mark: ['learning']
  },
  {
    id: 5,
    chapter: 'Exploration',
    main: "My curiosity doesn't stop at computers.",
    support: 'Computational biology, space science, and the patterns hidden in complex systems keep reminding me how much there is left to explore.',
    mark: ['computers']
  },
  {
    id: 6,
    chapter: "What's next",
    main: "I'm still figuring things out. That's the interesting part.",
    support: 'I want to build things that solve the right problems, understand the people using them, and never lose the curiosity that started it all.',
    mark: ['figuring', 'interesting']
  }
];

const ART = { 1: scenesA[1], 2: scenesA[2], 3: scenesA[3], 4: scenesB[4], 5: scenesB[5], 6: scenesB[6] };
const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const pad = (number) => String(number).padStart(2, '0');
const asset = (file) => new URL(file, import.meta.url).href;

const sceneMarkup = SCENES.map((scene) => `
  <div class="btc-scene${scene.id === 1 ? ' is-active' : ''}" data-s="${scene.id}" aria-hidden="${scene.id === 1 ? 'false' : 'true'}">
    ${ART[scene.id]}
  </div>`).join('');

const progressMarkup = SCENES.map((scene, index) => `
  <button class="btc-dot" type="button" data-go="${index}" aria-label="Scene ${scene.id}: ${esc(scene.chapter)}"${index === 0 ? ' aria-current="step"' : ''}></button>`).join('');

const SHELL = `
<link rel="stylesheet" href="${asset('beyond.css')}">
<link rel="stylesheet" href="${asset('scenes.css')}">
<div class="btc-shell">
  <button class="btc-switch" type="button" aria-haspopup="dialog" aria-expanded="false" aria-label="Open the orbit story, Beyond the Code">
    <span class="btc-tip" aria-hidden="true">The orbit story · Beyond the Code</span>
    <svg class="btc-switch-svg" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <g class="btc-switch-orbit"><ellipse class="s-switch-ring" cx="20" cy="20" rx="15.5" ry="10" transform="rotate(-24 20 20)"/></g>
      <circle class="s-switch-inner" cx="20" cy="20" r="8.4"/>
      <circle class="s-switch-core" cx="20" cy="20" r="1.7"/>
      <circle class="s-switch-star" cx="12.4" cy="11.2" r=".9"/>
      <g class="btc-switch-moon">
        <circle class="s-switch-planet" cx="32.6" cy="20" r="2.6"/>
        <circle class="s-switch-planet-ring" cx="32.6" cy="20" r="4.8"/>
      </g>
    </svg>
  </button>

  <div class="btc-overlay" aria-hidden="true">
    <div class="btc-scrim"></div>
    <div class="btc-frame">
      <section class="btc-panel" role="dialog" aria-modal="true" aria-labelledby="btc-dialog-title" tabindex="-1" data-scene="1">
        <span class="btc-progress-line" aria-hidden="true"></span>

        <header class="btc-head">
          <div class="btc-brand">
            <span class="btc-brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" focusable="false">
                <circle class="s-brand-ring" cx="12" cy="12" r="8.4"/>
                <circle class="s-brand-dot" cx="18.1" cy="8.2" r="1.7"/>
                <circle class="s-brand-dot" cx="12" cy="12" r="1.1" opacity=".55"/>
              </svg>
            </span>
            <div class="btc-brand-copy">
              <p class="btc-kicker">An orbital field note</p>
              <h2 class="btc-title" id="btc-dialog-title">Beyond the Code</h2>
            </div>
          </div>
          <div class="btc-head-meta">
            <p class="btc-count" aria-hidden="true"><b data-count>01</b><span>/</span>&#32;06</p>
            <button class="btc-icon-btn btc-fullscreen" type="button" aria-label="Enter fullscreen" title="Enter fullscreen" aria-pressed="false">
              <svg class="btc-fs-expand" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true"><path d="M3 6V3h3M10 3h3v3M13 10v3h-3M6 13H3v-3"/></svg>
              <svg class="btc-fs-compress" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true"><path d="M6 3v3H3M10 13v-3h3M13 6h-3V3M3 10h3v3"/></svg>
            </button>
            <button class="btc-icon-btn btc-close" type="button" aria-label="Close the story" title="Close the story">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" focusable="false" aria-hidden="true">
                <path d="M3.2 3.2l9.6 9.6M12.8 3.2l-9.6 9.6"/>
              </svg>
            </button>
          </div>
        </header>

        <div class="btc-body">
          <div class="btc-stage" data-stage>
            <div class="btc-stage-field" aria-hidden="true"></div>
            <div class="btc-rings" aria-hidden="true"><i></i><i></i></div>
            <span class="btc-ghost" aria-hidden="true" data-ghost>01</span>
            ${sceneMarkup}
            <span class="btc-sweep" data-sweep aria-hidden="true"></span>
            <span class="btc-scroll-cue" aria-hidden="true"><span>Scroll to wander</span><i></i></span>
            <div class="btc-stamp" aria-hidden="true"><span class="btc-stamp-dot"></span><span data-stamp>MINIATURE 01</span></div>
          </div>

          <div class="btc-copy" data-copy>
            <div class="btc-copy-inner">
              <p class="btc-scene-label">
                <span class="btc-scene-num" data-scene-num>01</span>
                <span class="btc-scene-rule" aria-hidden="true"></span>
                <span data-chapter>Curiosity</span>
              </p>
              <h3 class="btc-main" data-main></h3>
              <div class="btc-sub" data-sub></div>
              <p class="btc-sign" data-sign hidden>— ROSHAN B.</p>
              <div class="btc-cta" data-cta hidden>
                <p>There&#39;s more to explore.</p>
                <div class="btc-links">
                  <a class="btc-link" href="#projects" data-btc-nav>See the projects
                    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2 6h7M6.4 3.2L9.2 6l-2.8 2.8"/></svg>
                  </a>
                  <a class="btc-link" href="#contact" data-btc-nav>Say hello
                    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2 6h7M6.4 3.2L9.2 6l-2.8 2.8"/></svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer class="btc-foot">
          <div class="btc-nav">
            <button class="btc-btn btc-prev" type="button" disabled aria-label="Previous scene">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10.5 3.5L6 8l4.5 4.5"/></svg>
              <span class="btc-prev-label">Previous</span>
            </button>
            <button class="btc-btn btc-next" type="button" aria-label="Next scene">
              <span class="btc-next-label">Next</span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5.5 3.5L10 8l-4.5 4.5"/></svg>
            </button>
          </div>
          <div class="btc-progress" role="group" aria-label="Story progress">${progressMarkup}</div>
          <div class="btc-foot-right">
            <span class="btc-hint" aria-hidden="true">← → to wander · Esc to close</span>
            <button class="btc-skip" type="button">Skip to the end</button>
          </div>
        </footer>
        <p class="btc-sr" data-live aria-live="polite" aria-atomic="true"></p>
      </section>
    </div>
    <div class="btc-fly" data-fly aria-hidden="true"></div>
  </div>
</div>`;

class BeyondTheCode extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._mounted = false;
    this._isOpen = false;
    this._isClosing = false;
    this._index = 0;
    this._flyAnim = null;
    this._closeTimer = 0;
    this._liveTimer = 0;
    this._wheelTimer = 0;
    this._tiltFrame = 0;
    this._tilt = { x: 0, y: 0 };
    this._fullscreen = false;
    this._wheelAccum = 0;
    this._wheelLock = 0;
    this._escapeGrace = 0;
    this._fsToken = 0;
    this._theaterOnClose = false;
    this._onKeyDown = this._onKeyDown.bind(this);
    this._onWheel = this._onWheel.bind(this);
    this._onFullscreenChange = this._onFullscreenChange.bind(this);
    this._syncTheme = this._syncTheme.bind(this);
  }

  connectedCallback() {
    if (this._mounted) return;
    this._mounted = true;
    this.shadowRoot.innerHTML = SHELL;
    this._cache();
    this._bind();
    this._syncTheme();
    this._motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    try {
      this._themeObserver = new MutationObserver(this._syncTheme);
      this._themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    } catch (_) {}
    document.addEventListener('fullscreenchange', this._onFullscreenChange);
    this._render(0, { announce: false });
    this.el.overlay.style.display = 'none';
  }

  disconnectedCallback() {
    this._unlockScroll();
    document.removeEventListener('keydown', this._onKeyDown, true);
    document.removeEventListener('fullscreenchange', this._onFullscreenChange);
    this.el.overlay.removeEventListener('wheel', this._onWheel);
    if (this._themeObserver) this._themeObserver.disconnect();
    if (this._closeTimer) clearTimeout(this._closeTimer);
    if (this._liveTimer) clearTimeout(this._liveTimer);
    if (this._wheelTimer) clearTimeout(this._wheelTimer);
    if (this._flyAnim) { try { this._flyAnim.cancel(); } catch (_) {} }
    this._flyAnim = null;
  }

  _cache() {
    const $ = (selector) => this.shadowRoot.querySelector(selector);
    this.el = {
      shell: $('.btc-shell'),
      switch: $('.btc-switch'),
      overlay: $('.btc-overlay'),
      scrim: $('.btc-scrim'),
      panel: $('.btc-panel'),
      stage: $('[data-stage]'),
      copy: $('[data-copy]'),
      ghost: $('[data-ghost]'),
      stamp: $('[data-stamp]'),
      count: $('[data-count]'),
      sceneNum: $('[data-scene-num]'),
      chapter: $('[data-chapter]'),
      main: $('[data-main]'),
      sub: $('[data-sub]'),
      sign: $('[data-sign]'),
      cta: $('[data-cta]'),
      prev: $('.btc-prev'),
      next: $('.btc-next'),
      nextLabel: $('.btc-next-label'),
      close: $('.btc-close'),
      fullscreen: $('.btc-fullscreen'),
      skip: $('.btc-skip'),
      live: $('[data-live]'),
      fly: $('[data-fly]'),
      sweep: $('[data-sweep]'),
      hint: $('.btc-hint'),
      dots: [...this.shadowRoot.querySelectorAll('[data-go]')],
      scenes: [...this.shadowRoot.querySelectorAll('.btc-scene')]
    };
  }

  _bind() {
    this.el.switch.addEventListener('click', () => this.open());
    this.el.close.addEventListener('click', () => this.close());
    this.el.fullscreen.addEventListener('click', () => this._toggleFullscreen());
    this.el.overlay.addEventListener('wheel', this._onWheel, { passive: false });
    this.el.scrim.addEventListener('click', () => this.close());
    this.el.prev.addEventListener('click', () => this._step(-1));
    this.el.next.addEventListener('click', () => this._step(1));
    this.el.skip.addEventListener('click', () => {
      this._goTo(SCENES.length - 1, 1);
      this.el.next.focus({ preventScroll: true });
    });
    this.el.dots.forEach((dot) => {
      dot.addEventListener('click', () => this._goTo(Number(dot.dataset.go), Number(dot.dataset.go) >= this._index ? 1 : -1));
    });
    this.el.overlay.addEventListener('click', (event) => {
      const link = event.target.closest && event.target.closest('[data-btc-nav]');
      if (!link) return;
      event.preventDefault();
      const href = link.getAttribute('href');
      this._close(() => {
        const target = href && href.startsWith('#') ? document.querySelector(href) : null;
        if (!target) return;
        target.scrollIntoView({ behavior: this._rm() ? 'auto' : 'smooth', block: 'start' });
        try { history.pushState(null, '', href); } catch (_) {}
      });
    });
    this._bindSwipe();
    this._bindParallax();
  }

  _bindSwipe() {
    let start = null;
    this.el.panel.addEventListener('pointerdown', (event) => {
      if (event.pointerType !== 'touch') return;
      if (event.target.closest && event.target.closest('a, button, input, select, textarea')) return;
      start = { x: event.clientX, y: event.clientY, t: performance.now() };
    }, { passive: true });
    this.el.panel.addEventListener('pointerup', (event) => {
      if (!start) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      const elapsed = performance.now() - start.t;
      start = null;
      if (elapsed > 800) return;
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.25) this._step(dx < 0 ? 1 : -1);
    }, { passive: true });
    this.el.panel.addEventListener('pointercancel', () => { start = null; }, { passive: true });
  }

  _bindParallax() {
    this.el.stage.addEventListener('pointermove', (event) => {
      if (!this._isOpen || this._rm() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      const rect = this.el.stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      this._tilt.x = ((event.clientX - rect.left) / rect.width - .5) * 11;
      this._tilt.y = ((event.clientY - rect.top) / rect.height - .5) * 8;
      if (this._tiltFrame) return;
      this._tiltFrame = requestAnimationFrame(() => {
        this._tiltFrame = 0;
        this.el.stage.style.setProperty('--btc-par-x', this._tilt.x.toFixed(2));
        this.el.stage.style.setProperty('--btc-par-y', this._tilt.y.toFixed(2));
      });
    }, { passive: true });
    this.el.stage.addEventListener('pointerleave', () => {
      this.el.stage.style.setProperty('--btc-par-x', '0');
      this.el.stage.style.setProperty('--btc-par-y', '0');
    }, { passive: true });
  }

  _syncTheme() {
    const light = document.documentElement.classList.contains('light');
    this.setAttribute('data-theme', light ? 'light' : 'dark');
  }

  _rm() {
    return !!(this._motion && this._motion.matches);
  }

  _mainMarkup(scene) {
    return scene.main.split(/\s+/).map((word, index) => {
      const clean = word.toLowerCase().replace(/[^a-z0-9']/g, '');
      const marked = scene.mark.includes(clean);
      return `<span class="btc-word" style="--i:${index}"><span${marked ? ' class="btc-mark"' : ''}>${esc(word)}</span></span>`;
    }).join(' ');
  }

  _render(index, options = {}) {
    const safe = Math.max(0, Math.min(SCENES.length - 1, index));
    const scene = SCENES[safe];
    const final = safe === SCENES.length - 1;
    this._index = safe;

    this.el.panel.dataset.scene = String(scene.id);
    this.el.panel.style.setProperty('--btc-progress', String((safe + 1) / SCENES.length));
    this.el.stage.dataset.scene = String(scene.id);
    this.el.ghost.textContent = pad(scene.id);
    this.el.stamp.textContent = `MINIATURE ${pad(scene.id)}`;
    this.el.count.textContent = pad(scene.id);
    this.el.sceneNum.textContent = pad(scene.id);
    this.el.chapter.textContent = scene.chapter;
    this.el.main.innerHTML = this._mainMarkup(scene);
    this.el.sub.innerHTML = `<span class="btc-sub-line">${esc(scene.support)}</span>`;
    this.el.sign.hidden = !final;
    this.el.cta.hidden = !final;

    this.el.scenes.forEach((element, sceneIndex) => {
      const active = sceneIndex === safe;
      element.classList.toggle('is-active', active);
      element.setAttribute('aria-hidden', String(!active));
      if (active && this._isOpen && !this._rm()) this._restartScene(element);
    });

    this.el.dots.forEach((dot, dotIndex) => {
      if (dotIndex === safe) dot.setAttribute('aria-current', 'step');
      else dot.removeAttribute('aria-current');
    });

    this.el.prev.disabled = safe === 0;
    this.el.nextLabel.textContent = final ? 'Return' : 'Next';
    this.el.next.setAttribute('aria-label', final ? 'Close the story and return to the portfolio' : 'Next scene');
    this.el.skip.hidden = final;
    this.el.copy.scrollTop = 0;

    if (options.announce && this._isOpen) this._announce();
  }

  _restartScene(element) {
    if (!element || !element.getAnimations) return;
    try {
      const animations = element.getAnimations({ subtree: true });
      animations.forEach((animation) => {
        try { animation.cancel(); animation.play(); } catch (_) {}
      });
    } catch (_) {}
  }

  _announce() {
    const scene = SCENES[this._index];
    if (!scene || !this._isOpen) return;
    this.el.live.textContent = `Scene ${scene.id} of ${SCENES.length}. ${scene.chapter}. ${scene.main}`;
  }

  _goTo(index, direction = 1, scroll = false) {
    if (!this._isOpen || this._isClosing) return;
    const next = Math.max(0, Math.min(SCENES.length - 1, index));
    if (next === this._index) return;
    this._render(next, { announce: true });
    if (!this._rm()) {
      if (scroll) {
        this.el.copy.animate(
          [
            { opacity: .2, transform: `translateY(${direction < 0 ? -18 : 18}px)` },
            { opacity: 1, transform: 'translateY(0)' }
          ],
          { duration: 620, easing: 'cubic-bezier(.16,.84,.28,1)' }
        );
        this._sweep(direction);
      } else {
        const distance = direction < 0 ? -10 : 10;
        this.el.copy.animate(
          [
            { opacity: .32, transform: `translateX(${distance}px)` },
            { opacity: 1, transform: 'translateX(0)' }
          ],
          { duration: 460, easing: 'cubic-bezier(.16,.84,.28,1)' }
        );
      }
    }
  }

  _sweep(direction) {
    const sweep = this.el.sweep;
    if (!sweep || !sweep.animate) return;
    const width = this.el.stage.getBoundingClientRect().width || 600;
    const from = direction > 0 ? -24 : width + 24;
    const to = direction > 0 ? width + 24 : -24;
    sweep.animate(
      [
        { transform: `translateX(${from}px)`, opacity: 0 },
        { opacity: .72, offset: .16 },
        { opacity: .72, offset: .84 },
        { transform: `translateX(${to}px)`, opacity: 0 }
      ],
      { duration: 720, easing: 'cubic-bezier(.35,0,.2,1)' }
    );
  }

  _onWheel(event) {
    if (!this._isOpen || !this._fullscreen || this._isClosing) return;
    if (!event.deltaY) return;
    const direction = event.deltaY > 0 ? 1 : -1;
    const copy = this.el.copy;
    const max = copy.scrollHeight - copy.clientHeight;
    const target = event.target;
    const overCopy = target && target.closest && target.closest('[data-copy]');
    if (overCopy && max > 2) {
      const atTop = copy.scrollTop <= 0;
      const atBottom = copy.scrollTop >= max - 1;
      if ((direction > 0 && !atBottom) || (direction < 0 && !atTop)) return;
    }
    event.preventDefault();
    const now = performance.now();
    if (now < this._wheelLock) return;
    this._wheelAccum += event.deltaY;
    if (this._wheelTimer) clearTimeout(this._wheelTimer);
    this._wheelTimer = setTimeout(() => {
      this._wheelAccum = 0;
      this._wheelTimer = 0;
    }, 170);
    if (Math.abs(this._wheelAccum) < 26) return;
    const step = this._wheelAccum > 0 ? 1 : -1;
    this._wheelAccum = 0;
    const next = this._index + step;
    if (next < 0 || next >= SCENES.length) return;
    this._wheelLock = now + 760;
    this._goTo(next, step, true);
  }

  _applyFullscreen(on) {
    if (this._fullscreen === on) return;
    this._fullscreen = on;
    this.el.shell.classList.toggle('is-theater', on);
    this.el.fullscreen.setAttribute('aria-pressed', String(on));
    this.el.fullscreen.setAttribute('aria-label', on ? 'Exit fullscreen' : 'Enter fullscreen');
    this.el.fullscreen.title = on ? 'Exit fullscreen' : 'Enter fullscreen';
    this.el.hint.textContent = on ? 'Scroll to wander · Esc to exit' : '← → to wander · Esc to close';
    this._wheelAccum = 0;
    if (this._wheelTimer) { clearTimeout(this._wheelTimer); this._wheelTimer = 0; }
  }

  _exitFullscreen() {
    this._fsToken++;
    this._applyFullscreen(false);
    if (document.fullscreenElement) {
      try { Promise.resolve(document.exitFullscreen()).catch(() => {}); } catch (_) {}
    }
  }

  _toggleFullscreen() {
    if (!this._isOpen || this._isClosing) return;
    if (this._fullscreen) { this._exitFullscreen(); return; }
    this._applyFullscreen(true);
    const token = ++this._fsToken;
    try {
      const request = this.requestFullscreen;
      if (!request) return;
      Promise.resolve(request.call(this)).then(() => {
        if (token !== this._fsToken || !this._isOpen) {
          if (document.fullscreenElement === this) Promise.resolve(document.exitFullscreen()).catch(() => {});
        }
      }).catch(() => {});
    } catch (_) {}
  }

  _onFullscreenChange() {
    const active = document.fullscreenElement === this;
    if (!active && this._fullscreen) {
      this._escapeGrace = performance.now() + 450;
      this._applyFullscreen(false);
    }
  }

  _step(delta) {
    if (!this._isOpen || this._isClosing) return;
    const next = this._index + delta;
    if (next >= SCENES.length) { this._close(); return; }
    if (next < 0) return;
    this._goTo(next, delta);
  }

  _onKeyDown(event) {
    if (!this._isOpen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      if (this._fullscreen) {
        this._exitFullscreen();
        return;
      }
      if (performance.now() < this._escapeGrace) return;
      this._close();
      return;
    }
    if (this._isClosing || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      event.stopPropagation();
      this._step(1);
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      event.stopPropagation();
      this._step(-1);
      return;
    }
    if (event.key === 'Home') {
      event.preventDefault();
      this._goTo(0, -1);
      return;
    }
    if (event.key === 'End') {
      event.preventDefault();
      this._goTo(SCENES.length - 1, 1);
      return;
    }
    if (event.key === 'Tab') this._trapFocus(event);
  }

  _focusables() {
    return [...this.el.overlay.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')]
      .filter((element) => !element.hidden && element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden');
  }

  _trapFocus(event) {
    const focusables = this._focusables();
    if (!focusables.length) {
      event.preventDefault();
      this.el.panel.focus({ preventScroll: true });
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = this.shadowRoot.activeElement;
    if (!focusables.includes(active)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus({ preventScroll: true });
      return;
    }
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus({ preventScroll: true });
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus({ preventScroll: true });
    }
  }

  _center(rect) {
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }

  _anchorPoint() {
    const activeScene = this.el.scenes.find((scene) => scene.classList.contains('is-active'));
    const anchor = activeScene && activeScene.querySelector('[data-anchor]');
    if (anchor) {
      const rect = anchor.getBoundingClientRect();
      if (rect.width || rect.height) return this._center(rect);
    }
    return this._center(this.el.stage.getBoundingClientRect());
  }

  _launchOrb() {
    if (!this.el.fly.animate) return;
    const start = this._center(this.el.switch.getBoundingClientRect());
    const end = this._anchorPoint();
    const size = this.el.fly.offsetWidth || 18;
    const half = size / 2;
    const midX = start.x + (end.x - start.x) * .58;
    const midY = Math.min(start.y, end.y) - Math.max(36, Math.min(150, Math.abs(end.y - start.y) * .24));
    const fly = this.el.fly;
    if (this._flyAnim) { try { this._flyAnim.cancel(); } catch (_) {} }
    fly.style.opacity = '1';
    const launch = fly.animate([
      { transform: `translate(${start.x - half}px, ${start.y - half}px) scale(.46)`, opacity: .2 },
      { transform: `translate(${start.x - half}px, ${start.y - half}px) scale(.9)`, opacity: 1, offset: .13 },
      { transform: `translate(${midX - half}px, ${midY - half}px) scale(1.3)`, opacity: 1, offset: .58 },
      { transform: `translate(${end.x - half}px, ${end.y - half}px) scale(.44)`, opacity: .7 }
    ], { duration: 800, easing: 'cubic-bezier(.22,.72,.18,1)' });
    this._flyAnim = launch;
    launch.finished.then(() => {
      if (this._flyAnim !== launch) return;
      fly.style.opacity = '0';
      if (!this._isOpen) return;
      this.el.stage.classList.add('is-landed');
      setTimeout(() => this.el.stage.classList.remove('is-landed'), 1450);
    }).catch(() => {});
  }

  _flyHome() {
    if (!this.el.fly.animate) return;
    const fly = this.el.fly;
    const live = fly.getBoundingClientRect();
    const moving = fly.style.opacity !== '0' && (live.width || live.height) && (live.left || live.top);
    const start = moving ? this._center(live) : this._anchorPoint();
    const end = this._center(this.el.switch.getBoundingClientRect());
    const size = this.el.fly.offsetWidth || 18;
    const half = size / 2;
    const midX = start.x + (end.x - start.x) * .45;
    const midY = Math.min(start.y, end.y) - Math.max(30, Math.min(120, Math.abs(start.y - end.y) * .22));
    if (this._flyAnim) { try { this._flyAnim.cancel(); } catch (_) {} }
    fly.style.opacity = '1';
    this._flyAnim = fly.animate([
      { transform: `translate(${start.x - half}px, ${start.y - half}px) scale(.55)`, opacity: .35 },
      { transform: `translate(${midX - half}px, ${midY - half}px) scale(1.15)`, opacity: 1, offset: .48 },
      { transform: `translate(${end.x - half}px, ${end.y - half}px) scale(.5)`, opacity: .95 }
    ], { duration: 600, easing: 'cubic-bezier(.4,.05,.2,1)' });
  }

  _lockScroll() {
    if (this._scrollLock) return;
    const root = document.documentElement;
    const body = document.body;
    const bar = Math.max(0, window.innerWidth - root.clientWidth);
    this._scrollLock = {
      rootOverflow: root.style.overflow,
      bodyOverflow: body.style.overflow,
      bodyPadding: body.style.paddingRight,
      padding: parseFloat(getComputedStyle(body).paddingRight) || 0
    };
    root.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    if (bar) body.style.paddingRight = `${this._scrollLock.padding + bar}px`;
  }

  _unlockScroll() {
    if (!this._scrollLock) return;
    const lock = this._scrollLock;
    this._scrollLock = null;
    document.documentElement.style.overflow = lock.rootOverflow;
    document.body.style.overflow = lock.bodyOverflow;
    document.body.style.paddingRight = lock.bodyPadding;
  }

  open() {
    if (this._isOpen || this._isClosing) return;
    this._isOpen = true;
    this._isClosing = false;
    this._escapeGrace = 0;
    this._returnFocus = this.shadowRoot.activeElement || this.el.switch;
    this._render(0, { announce: false });
    this._applyFullscreen(false);
    this.el.overlay.style.display = 'grid';
    this.el.shell.classList.add('is-open');
    this.el.shell.classList.remove('is-closing');
    this.el.overlay.classList.add('is-open');
    this.el.overlay.setAttribute('aria-hidden', 'false');
    this.el.switch.setAttribute('aria-expanded', 'true');
    this.el.switch.setAttribute('tabindex', '-1');
    this.el.overlay.style.pointerEvents = '';
    this._lockScroll();
    document.addEventListener('keydown', this._onKeyDown, true);

    if (!this._rm()) {
      this.el.scrim.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360, easing: 'ease-out' });
      this.el.panel.animate([
        { opacity: 0, transform: 'translateY(20px) scale(.965)' },
        { opacity: 1, transform: 'translateY(0) scale(1)' }
      ], { duration: 560, easing: 'cubic-bezier(.16,.84,.28,1)' });
    }

    requestAnimationFrame(() => {
      if (!this._isOpen) return;
      this.el.panel.focus({ preventScroll: true });
      if (!this._rm()) this._launchOrb();
      if (this._liveTimer) clearTimeout(this._liveTimer);
      this._liveTimer = setTimeout(() => this._announce(), this._rm() ? 40 : 540);
    });

    this.dispatchEvent(new CustomEvent('beyond:open', { bubbles: true, composed: true }));
  }

  close() {
    this._close();
  }

  goTo(number) {
    const target = Number(number) - 1;
    if (!Number.isFinite(target)) return;
    this._goTo(Math.max(0, Math.min(SCENES.length - 1, target)), target >= this._index ? 1 : -1);
  }

  _close(after) {
    if (!this._isOpen || this._isClosing) return;
    if (this._fullscreen) {
      this._fullscreen = false;
      this._fsToken++;
      this._theaterOnClose = true;
      this.el.fullscreen.setAttribute('aria-pressed', 'false');
      this.el.fullscreen.setAttribute('aria-label', 'Enter fullscreen');
      this.el.fullscreen.title = 'Enter fullscreen';
      this.el.hint.textContent = '← → to wander · Esc to close';
      this._wheelAccum = 0;
      if (this._wheelTimer) { clearTimeout(this._wheelTimer); this._wheelTimer = 0; }
      if (document.fullscreenElement) {
        try { Promise.resolve(document.exitFullscreen()).catch(() => {}); } catch (_) {}
      }
    }
    this._isClosing = true;
    document.removeEventListener('keydown', this._onKeyDown, true);
    if (this._liveTimer) { clearTimeout(this._liveTimer); this._liveTimer = 0; }
    this.el.shell.classList.add('is-closing');
    this.el.overlay.style.pointerEvents = 'none';

    if (this._rm()) {
      this._finishClose(after);
      return;
    }

    this._flyHome();
    this.el.panel.animate([
      { opacity: 1, transform: 'translateY(0) scale(1)' },
      { opacity: 0, transform: 'translateY(13px) scale(.972)' }
    ], { duration: 380, easing: 'cubic-bezier(.4,.05,.2,1)' });
    this.el.scrim.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 540, easing: 'ease-in' });

    if (this._closeTimer) clearTimeout(this._closeTimer);
    this._closeTimer = setTimeout(() => this._finishClose(after), 640);
  }

  _finishClose(after) {
    if (this._closeTimer) { clearTimeout(this._closeTimer); this._closeTimer = 0; }
    this._isOpen = false;
    this._isClosing = false;
    if (this._flyAnim) {
      try { this._flyAnim.cancel(); } catch (_) {}
      this._flyAnim = null;
    }
    this.el.fly.style.opacity = '0';
    this.el.overlay.classList.remove('is-open');
    this.el.overlay.style.display = 'none';
    this.el.shell.classList.remove('is-open', 'is-closing');
    this.el.overlay.style.pointerEvents = '';
    this.el.switch.removeAttribute('tabindex');
    this.el.switch.setAttribute('aria-expanded', 'false');
    this._unlockScroll();
    const returnTarget = this._returnFocus && this._returnFocus.focus ? this._returnFocus : this.el.switch;
    returnTarget.focus({ preventScroll: true });
    this.el.overlay.setAttribute('aria-hidden', 'true');
    if (this._theaterOnClose) {
      this.el.shell.classList.remove('is-theater');
      this._theaterOnClose = false;
    }
    this.el.stage.classList.remove('is-landed');
    this.el.stage.style.setProperty('--btc-par-x', '0');
    this.el.stage.style.setProperty('--btc-par-y', '0');
    this.dispatchEvent(new CustomEvent('beyond:close', { bubbles: true, composed: true }));
    if (typeof after === 'function') setTimeout(after, 30);
  }
}

if (!customElements.get('beyond-the-code')) customElements.define('beyond-the-code', BeyondTheCode);

function mount() {
  if (document.querySelector('beyond-the-code')) return;
  document.body.appendChild(document.createElement('beyond-the-code'));
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
else mount();
