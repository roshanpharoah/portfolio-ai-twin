import { WORLD_SVG } from './world.js';

const STYLE_URL = new URL('./atlas.css', import.meta.url).href;
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

const ICONS = {
  plus: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M8 3v10M3 8h10"/></svg>',
  minus: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M3 8h10"/></svg>',
  reset: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.5-3.6M13 3v3h-3"/></svg>',
  locate: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="8" r="3"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>',
};

const TEMPLATE = `
<div class="wa-scrim" data-scrim></div>
<div class="wa-shell" role="dialog" aria-modal="true" aria-labelledby="wa-title">
  <header class="wa-head">
    <span class="wa-mark">${ICONS.globe}</span>
    <div>
      <p class="wa-kicker">// Field atlas</p>
      <h2 class="wa-title" id="wa-title">World Atlas</h2>
      <p class="wa-sub">Offline orbital view · drag to pan · scroll to zoom</p>
    </div>
    <div class="wa-head-actions">
      <button class="wa-btn wa-close" type="button" data-close>Close <kbd>Esc</kbd></button>
    </div>
  </header>

  <div class="wa-stage">
    ${WORLD_SVG}
    <div class="wa-tools" aria-label="Map controls">
      <button class="wa-tool" type="button" data-action="in" title="Zoom in" aria-label="Zoom in">${ICONS.plus}</button>
      <button class="wa-tool" type="button" data-action="out" title="Zoom out" aria-label="Zoom out">${ICONS.minus}</button>
      <button class="wa-tool" type="button" data-action="reset" title="Reset view" aria-label="Reset view">${ICONS.reset}</button>
      <button class="wa-tool wide" type="button" data-action="locate" aria-label="Locate me">${ICONS.locate}<span data-locate-label>Locate</span></button>
    </div>
    <div class="wa-hud">
      <span class="wa-chip" data-coords>— · —</span>
      <span class="wa-chip">ZOOM <b data-zoom>1.0×</b></span>
      <span class="wa-chip status" data-status hidden></span>
    </div>
  </div>

  <footer class="wa-foot">
    <span class="wa-foot-long">Natural Earth 1:50m · public domain · <kbd>G</kbd> toggles</span>
    <span>Drag · wheel · pinch · <kbd>Esc</kbd> closes</span>
  </footer>
</div>`;

class WorldAtlas extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<link rel="stylesheet" href="${STYLE_URL}">${TEMPLATE}`;
    this.isOpen = false;
    this.view = { x: 500, y: 250, scale: 1 };
    this.drag = null;
    this.pointers = new Map();
    this.pinch = null;
    this.lastFocus = null;
    this.prevOverflow = undefined;
    this._onDocKey = this._onDocKey.bind(this);
    this._syncTheme = this._syncTheme.bind(this);
    this._onResize = () => { if (this.isOpen) this._applyView(); };
  }

  connectedCallback() {
    if (this._wired) return;
    this._wired = true;
    this.setAttribute('aria-hidden', 'true');

    this.svg = this.shadowRoot.querySelector('.wa-map');
    this.coords = this.shadowRoot.querySelector('[data-coords]');
    this.zoomLabel = this.shadowRoot.querySelector('[data-zoom]');
    this.status = this.shadowRoot.querySelector('[data-status]');
    this.locateBtn = this.shadowRoot.querySelector('[data-action="locate"]');
    this.locateLabel = this.shadowRoot.querySelector('[data-locate-label]');
    this.userMarker = this.shadowRoot.querySelector('.wa-user');

    document.querySelectorAll('[data-open-atlas]').forEach((btn) => {
      btn.addEventListener('click', () => this.open(btn));
    });
    this.shadowRoot.querySelector('[data-scrim]').addEventListener('click', () => this.close());
    this.shadowRoot.querySelector('[data-close]').addEventListener('click', () => this.close());
    this.shadowRoot.querySelector('[data-action="in"]').addEventListener('click', () => this._zoomBy(1.35));
    this.shadowRoot.querySelector('[data-action="out"]').addEventListener('click', () => this._zoomBy(1 / 1.35));
    this.shadowRoot.querySelector('[data-action="reset"]').addEventListener('click', () => this._reset());
    this.locateBtn.addEventListener('click', () => this._locate());

    this.svg.addEventListener('wheel', (e) => this._onWheel(e), { passive: false });
    this.svg.addEventListener('dblclick', (e) => this._zoomAt(e.clientX, e.clientY, 1.6));
    this.svg.addEventListener('pointerdown', (e) => this._onPointerDown(e));
    this.svg.addEventListener('pointermove', (e) => this._onPointerMove(e));
    this.svg.addEventListener('pointerup', (e) => this._onPointerUp(e));
    this.svg.addEventListener('pointercancel', (e) => this._onPointerUp(e));
    this.svg.addEventListener('pointerleave', () => {
      if (!this.drag) this.coords.textContent = '— · —';
    });

    document.addEventListener('keydown', this._onDocKey, true);
    window.addEventListener('resize', this._onResize);
    this._syncTheme();
    this._themeObserver = new MutationObserver(this._syncTheme);
    this._themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    this._applyView();
  }

  disconnectedCallback() {
    document.removeEventListener('keydown', this._onDocKey, true);
    window.removeEventListener('resize', this._onResize);
    this._themeObserver?.disconnect();
  }

  _syncTheme() {
    this.setAttribute('data-theme', document.documentElement.classList.contains('light') ? 'light' : 'dark');
  }

  _syncTriggers(open) {
    document.querySelectorAll('[data-open-atlas]').forEach((btn) => btn.setAttribute('aria-expanded', String(open)));
  }

  open(origin) {
    if (this.isOpen) return;
    this.isOpen = true;
    this.lastFocus = origin || document.activeElement;
    this.prevOverflow = document.documentElement.style.overflow;
    this.setAttribute('open', '');
    this.setAttribute('aria-hidden', 'false');
    this._syncTriggers(true);
    document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      this._applyView();
      this.shadowRoot.querySelector('[data-close]')?.focus();
    });
    this.dispatchEvent(new CustomEvent('atlas:open', { bubbles: true }));
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.removeAttribute('open');
    this.setAttribute('aria-hidden', 'true');
    this._syncTriggers(false);
    document.documentElement.style.overflow = this.prevOverflow ?? '';
    this.prevOverflow = undefined;
    this.drag = null;
    this.pinch = null;
    this.pointers.clear();
    this.svg.classList.remove('is-dragging');
    try { this.lastFocus?.focus?.(); } catch (_) {}
    this.dispatchEvent(new CustomEvent('atlas:close', { bubbles: true }));
  }

  _clampView() {
    if (this.view.scale <= 1.001) {
      this.view.scale = 1;
      this.view.x = 500;
      this.view.y = 250;
      return;
    }
    const halfW = 500 / this.view.scale;
    const halfH = 250 / this.view.scale;
    this.view.x = clamp(this.view.x, halfW, 1000 - halfW);
    this.view.y = clamp(this.view.y, halfH, 500 - halfH);
  }

  _applyView() {
    this._clampView();
    const w = 1000 / this.view.scale;
    const h = 500 / this.view.scale;
    const x = this.view.x - w / 2;
    const y = this.view.y - h / 2;
    this.svg.setAttribute('viewBox', `${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)}`);
    const rect = this.svg.getBoundingClientRect();
    const aspect = rect.width / Math.max(rect.height, 1);
    const veryWide = rect.width > 0 && aspect > 2.6;
    const fill = this.view.scale > 1.01 || veryWide;
    this.svg.setAttribute('preserveAspectRatio', fill ? 'xMidYMid slice' : 'xMidYMid meet');
    const baseScale = fill
      ? Math.max(rect.width / 1000, rect.height / 500)
      : Math.min(rect.width / 1000, rect.height / 500);
    const pxPerUnit = baseScale * this.view.scale;
    if (pxPerUnit > 0) {
      const labelPx = rect.width >= 1500 ? 8.6 : rect.width >= 1000 ? 8 : rect.width >= 600 ? 7.2 : 7;
      const country = Math.min(24, Math.max(1.2, labelPx / pxPerUnit));
      const city = Math.min(30, Math.max(2, 10 / pxPerUnit));
      this.svg.style.setProperty('--wa-label-size', `${country.toFixed(2)}px`);
      this.svg.style.setProperty('--wa-city-label-size', `${city.toFixed(2)}px`);
    }
    this.zoomLabel.textContent = `${this.view.scale.toFixed(1)}×`;
  }

  _zoomAt(clientX, clientY, factor) {
    const rect = this.svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = clamp((clientX - rect.left) / rect.width, 0, 1);
    const py = clamp((clientY - rect.top) / rect.height, 0, 1);
    const oldW = 1000 / this.view.scale;
    const oldH = 500 / this.view.scale;
    const wx = this.view.x + (px - 0.5) * oldW;
    const wy = this.view.y + (py - 0.5) * oldH;
    this.view.scale = clamp(this.view.scale * factor, 1, 8);
    const newW = 1000 / this.view.scale;
    const newH = 500 / this.view.scale;
    this.view.x = wx - (px - 0.5) * newW;
    this.view.y = wy - (py - 0.5) * newH;
    this._applyView();
  }

  _zoomBy(factor) {
    const rect = this.svg.getBoundingClientRect();
    this._zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, factor);
  }

  _reset() {
    this.view = { x: 500, y: 250, scale: 1 };
    this.userMarker.hidden = true;
    this._setStatus('');
    this._applyView();
  }

  _onWheel(e) {
    e.preventDefault();
    let delta = e.deltaY;
    if (e.deltaMode === 1) delta *= 16;
    if (e.deltaMode === 2) delta *= this.svg.getBoundingClientRect().height;
    this._zoomAt(e.clientX, e.clientY, Math.exp(-clamp(delta, -240, 240) * .0018));
  }

  _onPointerDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try { this.svg.setPointerCapture?.(e.pointerId); } catch (_) {}
    this.svg.classList.add('is-dragging');
    if (this.pointers.size === 1) {
      this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, viewX: this.view.x, viewY: this.view.y };
      this.pinch = null;
    } else if (this.pointers.size === 2) {
      const [a, b] = [...this.pointers.values()];
      const mid = this._worldAt((a.x + b.x) / 2, (a.y + b.y) / 2);
      const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      this.pinch = mid ? { dist, scale: this.view.scale, x: mid.x, y: mid.y } : null;
      this.drag = null;
    }
  }

  _onPointerMove(e) {
    if (!this.pointers.has(e.pointerId)) {
      this._readCoords(e.clientX, e.clientY);
      return;
    }
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    this._readCoords(e.clientX, e.clientY);

    if (this.pinch && this.pointers.size >= 2) {
      const [a, b] = [...this.pointers.values()];
      const mid = this._worldAt((a.x + b.x) / 2, (a.y + b.y) / 2);
      if (!mid) return;
      const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      this.view.scale = clamp(this.pinch.scale * (dist / this.pinch.dist), 1, 8);
      const w = 1000 / this.view.scale;
      const h = 500 / this.view.scale;
      this.view.x = this.pinch.x - (mid.px - .5) * w;
      this.view.y = this.pinch.y - (mid.py - .5) * h;
      this._applyView();
      return;
    }

    if (!this.drag || e.pointerId !== this.drag.id) return;
    const rect = this.svg.getBoundingClientRect();
    this.view.x = this.drag.viewX - ((e.clientX - this.drag.x) / rect.width) * (1000 / this.view.scale);
    this.view.y = this.drag.viewY - ((e.clientY - this.drag.y) / rect.height) * (500 / this.view.scale);
    this._applyView();
  }

  _onPointerUp(e) {
    this.pointers.delete(e.pointerId);
    try { this.svg.releasePointerCapture?.(e.pointerId); } catch (_) {}
    if (this.pointers.size < 2) this.pinch = null;
    if (this.pointers.size === 1) {
      const [pointerId, p] = [...this.pointers.entries()][0];
      this.drag = { id: pointerId, x: p.x, y: p.y, viewX: this.view.x, viewY: this.view.y };
    } else if (this.pointers.size === 0) {
      this.drag = null;
      this.svg.classList.remove('is-dragging');
    }
  }

  _fmt(value, positive, negative) {
    return `${Math.abs(value).toFixed(2)}° ${value >= 0 ? positive : negative}`;
  }

  _worldAt(clientX, clientY) {
    const rect = this.svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const px = clamp((clientX - rect.left) / rect.width, 0, 1);
    const py = clamp((clientY - rect.top) / rect.height, 0, 1);
    return {
      px,
      py,
      x: this.view.x + (px - .5) * (1000 / this.view.scale),
      y: this.view.y + (py - .5) * (500 / this.view.scale),
    };
  }

  _readCoords(clientX, clientY) {
    const p = this._worldAt(clientX, clientY);
    if (!p) return;
    const lat = clamp(90 - (p.y / 500) * 180, -90, 90);
    const lon = clamp((p.x / 1000) * 360 - 180, -180, 180);
    this.coords.textContent = `${this._fmt(lat, 'N', 'S')} · ${this._fmt(lon, 'E', 'W')}`;
  }

  _setStatus(text) {
    this.status.textContent = text;
    this.status.hidden = !text;
  }

  _locate() {
    if (!navigator.geolocation) {
      this._setStatus('GPS unavailable here.');
      return;
    }
    this.locateBtn.disabled = true;
    this.locateLabel.textContent = 'Locating';
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: lat, longitude: lon } = pos.coords;
        const x = ((lon + 180) / 360) * 1000;
        const y = ((90 - lat) / 180) * 500;
        this.userMarker.hidden = false;
        this.userMarker.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
        this.userMarker.querySelector('.wa-user-label').textContent = 'YOU · LOCKED';
        this.view.x = x;
        this.view.y = y;
        this.view.scale = Math.max(this.view.scale, 3.2);
        this._applyView();
        this._setStatus(`Signal locked · ${this._fmt(lat, 'N', 'S')} ${this._fmt(lon, 'E', 'W')}`);
        this.locateBtn.disabled = false;
        this.locateLabel.textContent = 'Locate';
      },
      () => {
        this._setStatus('Location unavailable · map stays offline.');
        this.locateBtn.disabled = false;
        this.locateLabel.textContent = 'Locate';
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 }
    );
  }

  _trapFocus(e) {
    const nodes = [...this.shadowRoot.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')]
      .filter((el) => !el.hidden && el.getClientRects().length);
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    const active = this.shadowRoot.activeElement;
    if (e.shiftKey && (active === first || !this.shadowRoot.contains(active))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (active === last || !this.shadowRoot.contains(active))) {
      e.preventDefault();
      first.focus();
    }
  }

  _onDocKey(e) {
    if (this.isOpen) {
      switch (e.key) {
        case 'Escape':
          e.preventDefault(); e.stopImmediatePropagation(); this.close(); return;
        case 'Tab':
          this._trapFocus(e); e.stopImmediatePropagation(); return;
        case '+':
        case '=':
          e.preventDefault(); e.stopImmediatePropagation(); this._zoomBy(1.35); return;
        case '-':
        case '_':
          e.preventDefault(); e.stopImmediatePropagation(); this._zoomBy(1 / 1.35); return;
        case 'ArrowLeft':
        case 'ArrowRight':
        case 'ArrowUp':
        case 'ArrowDown': {
          e.preventDefault(); e.stopImmediatePropagation();
          const step = 90 / this.view.scale;
          if (e.key === 'ArrowLeft') this.view.x -= step;
          if (e.key === 'ArrowRight') this.view.x += step;
          if (e.key === 'ArrowUp') this.view.y -= step;
          if (e.key === 'ArrowDown') this.view.y += step;
          this._applyView();
          return;
        }
        default:
          if (!e.metaKey && !e.ctrlKey && !e.altKey) e.stopImmediatePropagation();
          return;
      }
    }

    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    const target = e.target;
    const editable = target instanceof Element && (
      target.matches('input, textarea, select, [contenteditable="true"]') || target.closest('[contenteditable="true"]')
    );
    if (editable) return;
    if (document.querySelector('#chat')?.classList.contains('open')) return;
    if (document.querySelector('beyond-the-code')?.shadowRoot?.querySelector('.btc-overlay')?.classList.contains('is-open')) return;
    if (e.key.toLowerCase() === 'g') {
      e.preventDefault();
      e.stopImmediatePropagation();
      this.open();
    }
  }
}

if (!customElements.get('world-atlas')) customElements.define('world-atlas', WorldAtlas);
if (!document.querySelector('world-atlas')) document.body.appendChild(document.createElement('world-atlas'));
