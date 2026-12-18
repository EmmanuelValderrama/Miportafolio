/* ═══════════════════════════════════════════════════════════════════
   Pulso · Entrenador de mecanografía
   Aplicación 100 % cliente en JavaScript puro (sin frameworks ni build).
   Organización:
     1. Datos y utilidades
     2. Estado y persistencia (localStorage)
     3. Tema, sonido, avisos y diálogos
     4. Teclado virtual y guía de manos
     5. Navegación y pantalla de inicio
     6. Práctica (motor de escritura)
     7. Resultados
     8. Textos libres y biblioteca
     9. Estadísticas y gráficas (Canvas)
    10. Ajustes, accesibilidad e inicio
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ═══════════════════════════════════════════════════════════
     1. DATOS Y UTILIDADES
     ═══════════════════════════════════════════════════════════ */
  const DATA = window.PULSO_DATA || { units: [], lessons: [], samples: [] };
  const UNITS = DATA.units || [];
  const LESSONS = DATA.lessons || [];
  const MIN_ACC = DATA.minAccuracy || 90;
  const STAR_RULES = DATA.starRules || [];
  const STORAGE_KEY = 'pulso.typing.v1';
  const MAX_SESSIONS = 500;
  const MAX_TEXT_CHARS = 300000;
  const MAX_IMPORT_BYTES = 3 * 1024 * 1024;
  const CHUNK_SIZES = [300, 500, 800, 1200];
  const FREE_EXTENSIONS = ['txt', 'md', 'markdown', 'py', 'js', 'mjs', 'ts', 'tsx', 'jsx', 'html', 'htm', 'css', 'scss', 'java', 'c', 'h', 'cpp', 'hpp', 'cs', 'json', 'xml', 'sql', 'sh', 'rb', 'go', 'rs', 'php', 'yml', 'yaml', 'csv', 'log'];
  const PUNCT_CHARS = new Set('.,;:!?¡¿"\'()[]{}<>«»…·@#$%&*+=/\\|~^_`-–—');
  const FINGER_NAMES = { pinky: 'meñique', ring: 'anular', middle: 'medio', index: 'índice', thumb: 'pulgar' };
  const HAND_NAMES = { left: 'izquierda', right: 'derecha' };
  const ACCENT_MAP = {
    'á': ['´', 'a'], 'é': ['´', 'e'], 'í': ['´', 'i'], 'ó': ['´', 'o'], 'ú': ['´', 'u'], 'ü': ['¨', 'u'],
    'Á': ['´', 'A'], 'É': ['´', 'E'], 'Í': ['´', 'I'], 'Ó': ['´', 'O'], 'Ú': ['´', 'U'], 'Ü': ['¨', 'U']
  };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }
  function num(v, fallback) { return (typeof v === 'number' && isFinite(v)) ? v : (fallback == null ? 0 : fallback); }
  function str(v, fallback) { return typeof v === 'string' ? v : (fallback == null ? '' : fallback); }
  function uid(prefix) { return prefix + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function isValidDate(v) { return typeof v === 'string' && !isNaN(Date.parse(v)); }

  const nf0 = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 0 });
  function fmtInt(n) { return nf0.format(Math.round(n)); }
  function fmtPps(n) { return (Math.round(n * 100) / 100).toFixed(2).replace('.', ','); }
  function fmtAcc(n) { return (Math.round(n * 10) / 10).toFixed(1).replace('.', ',') + '%'; }
  function fmtClock(ms) {
    const total = Math.max(0, Math.floor(ms / 1000));
    const m = Math.floor(total / 60);
    const s = total % 60;
    if (m >= 60) {
      const h = Math.floor(m / 60);
      return h + ':' + String(m % 60).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }
    return m + ':' + String(s).padStart(2, '0');
  }
  function fmtTimeLong(ms) {
    const sec = Math.round(ms / 1000);
    if (sec < 60) return sec + ' s';
    const min = Math.floor(sec / 60);
    if (min < 60) return min + ' min ' + (sec % 60) + ' s';
    return Math.floor(min / 60) + ' h ' + (min % 60) + ' min';
  }
  function fmtDateShort(iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '—';
    return d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });
  }
  function fmtDateTime(iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '—';
    return d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' }) + ', ' +
      d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  }
  function displayChar(ch) {
    if (ch === ' ') return 'espacio';
    if (ch === '\n') return 'Intro';
    if (ch === '\t') return 'Tab';
    return ch;
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function iconEl(name, cls) {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'icon' + (cls ? ' ' + cls : ''));
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS(NS, 'use');
    use.setAttribute('href', '#icon-' + name);
    svg.appendChild(use);
    return svg;
  }

  /* Crea un elemento DOM de forma segura (sin innerHTML para datos del usuario) */
  function el(tag, props) {
    const node = document.createElement(tag);
    if (props) {
      for (const k of Object.keys(props)) {
        const v = props[k];
        if (v == null || v === false) continue;
        if (k === 'class') node.className = v;
        else if (k === 'text') node.textContent = v;
        else if (k === 'dataset') Object.assign(node.dataset, v);
        else if (k === 'style') node.setAttribute('style', v);
        else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
        else if (v === true) node.setAttribute(k, '');
        else node.setAttribute(k, String(v));
      }
    }
    for (let i = 2; i < arguments.length; i++) {
      const child = arguments[i];
      if (child == null || child === false) continue;
      if (Array.isArray(child)) { child.forEach(c => { if (c != null && c !== false) node.append(c.nodeType ? c : document.createTextNode(String(c))); }); }
      else node.append(child.nodeType ? child : document.createTextNode(String(child)));
    }
    return node;
  }

  function isTextInput(elRef) {
    if (!elRef) return false;
    const tag = elRef.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || elRef.isContentEditable;
  }

  /* ═══════════════════════════════════════════════════════════
     2. ESTADO Y PERSISTENCIA
     ═══════════════════════════════════════════════════════════ */
  function defaultSettings() {
    return {
      theme: 'auto', sound: true, strictMode: true, showKeyboard: true, showHands: true,
      ignoreCase: false, ignoreAccents: false, ignorePunctuation: false, tabsToSpaces: true, chunkSize: 500
    };
  }
  function defaultState() {
    return {
      version: 1,
      createdAt: new Date().toISOString(),
      settings: defaultSettings(),
      lessons: {},
      sessions: [],
      texts: [],
      flags: { freeUnlockedSeen: false, mobileNoticeDismissed: false }
    };
  }
  function defaultProgress() {
    return { chunkIndex: 0, chunkSize: null, completedChunks: [], best: null, allDone: false, lastAt: null };
  }

  /* Fragmento por el que continuar: el puntero si sigue pendiente; si no, el primero pendiente */
  function nextPendingChunk(doneMap, total, pointer) {
    const n = Math.max(1, total);
    const p = clamp(Math.round(num(pointer, 0)), 0, n - 1);
    if (!doneMap[p]) return p;
    for (let i = 0; i < n; i++) if (!doneMap[i]) return i;
    return 0;
  }

  function sanitizeKeyErrors(obj) {
    const out = {};
    if (!obj || typeof obj !== 'object') return out;
    let count = 0;
    for (const k of Object.keys(obj)) {
      if (count >= 200) break;
      const key = String(k).slice(0, 8);
      const val = Math.max(0, Math.round(num(obj[k], 0)));
      if (val > 0) { out[key] = val; count++; }
    }
    return out;
  }

  function sanitizeSession(s) {
    if (!s || typeof s !== 'object') return null;
    const mode = s.mode === 'free' ? 'free' : s.mode === 'drill' ? 'drill' : 'lesson';
    const pps = Math.max(0, num(s.pps, 0));
    const accuracy = clamp(num(s.accuracy, 0), 0, 100);
    const defaultActivity = mode === 'free' ? 'Texto libre' : mode === 'drill' ? 'Repaso de fallos' : 'Lección';
    return {
      id: str(s.id) || uid('s'),
      date: isValidDate(s.date) ? s.date : new Date().toISOString(),
      mode: mode,
      lessonId: str(s.lessonId) || null,
      textId: str(s.textId) || null,
      activity: str(s.activity, defaultActivity).slice(0, 140),
      pps: pps,
      wpm: Math.max(0, num(s.wpm, pps * 60)),
      accuracy: accuracy,
      durationMs: Math.max(0, num(s.durationMs, 0)),
      errors: Math.max(0, Math.round(num(s.errors, 0))),
      keystrokes: Math.max(0, Math.round(num(s.keystrokes, 0))),
      correctChars: Math.max(0, Math.round(num(s.correctChars, 0))),
      totalChars: Math.max(0, Math.round(num(s.totalChars, 0))),
      keyErrors: sanitizeKeyErrors(s.keyErrors),
      stars: clamp(Math.round(num(s.stars, 0)), 0, 3),
      passed: !!s.passed,
      chunkIndex: Math.max(0, Math.round(num(s.chunkIndex, 0))),
      chunkCount: Math.max(1, Math.round(num(s.chunkCount, 1))),
      allChunks: mode === 'free' && !!s.allChunks
    };
  }

  function sanitizeProgress(p) {
    const base = defaultProgress();
    if (!p || typeof p !== 'object') return base;
    base.chunkIndex = Math.max(0, Math.round(num(p.chunkIndex, 0)));
    base.chunkSize = CHUNK_SIZES.indexOf(Number(p.chunkSize)) >= 0 ? Number(p.chunkSize) : null;
    base.allDone = !!p.allDone;
    base.lastAt = isValidDate(p.lastAt) ? p.lastAt : null;
    if (Array.isArray(p.completedChunks)) {
      const seen = new Set();
      for (const c of p.completedChunks.slice(0, 5000)) {
        const n = Math.max(0, Math.round(num(c, -1)));
        if (n >= 0 && !seen.has(n)) { seen.add(n); base.completedChunks.push(n); }
      }
    }
    if (p.best && typeof p.best === 'object') {
      base.best = {
        pps: Math.max(0, num(p.best.pps, 0)),
        accuracy: clamp(num(p.best.accuracy, 0), 0, 100),
        stars: clamp(Math.round(num(p.best.stars, 0)), 0, 3)
      };
    }
    return base;
  }

  function sanitizeText(t) {
    if (!t || typeof t !== 'object') return null;
    const content = str(t.content);
    if (!content.trim() || content.length > MAX_TEXT_CHARS) return null;
    const now = new Date().toISOString();
    return {
      id: str(t.id) || uid('t'),
      name: (str(t.name).trim() || 'Texto sin título').slice(0, 80),
      content: content,
      sample: !!t.sample,
      createdAt: isValidDate(t.createdAt) ? t.createdAt : now,
      updatedAt: isValidDate(t.updatedAt) ? t.updatedAt : now,
      progress: sanitizeProgress(t.progress)
    };
  }

  function sanitizeState(raw) {
    const base = defaultState();
    if (!raw || typeof raw !== 'object') return seedState();
    const s = (raw.settings && typeof raw.settings === 'object') ? raw.settings : {};
    base.settings.theme = ['auto', 'light', 'dark'].indexOf(s.theme) >= 0 ? s.theme : 'auto';
    for (const k of ['sound', 'strictMode', 'showKeyboard', 'showHands', 'ignoreCase', 'ignoreAccents', 'ignorePunctuation', 'tabsToSpaces']) {
      if (typeof s[k] === 'boolean') base.settings[k] = s[k];
    }
    if (CHUNK_SIZES.indexOf(Number(s.chunkSize)) >= 0) base.settings.chunkSize = Number(s.chunkSize);
    if (isValidDate(raw.createdAt)) base.createdAt = raw.createdAt;
    if (raw.lessons && typeof raw.lessons === 'object') {
      for (const lesson of LESSONS) {
        const r = raw.lessons[lesson.id];
        if (!r || typeof r !== 'object') continue;
        const bestAccuracy = clamp(num(r.bestAccuracy, 0), 0, 100);
        const rec = {
          attempts: Math.max(0, Math.round(num(r.attempts, 0))),
          bestPps: Math.max(0, num(r.bestPps, 0)),
          bestWpm: Math.max(0, num(r.bestWpm, num(r.bestPps, 0) * 60)),
          bestAccuracy: bestAccuracy,
          stars: clamp(Math.round(num(r.stars, 0)), 0, 3),
          passed: !!r.passed || bestAccuracy >= MIN_ACC,
          lastAt: isValidDate(r.lastAt) ? r.lastAt : null
        };
        base.lessons[lesson.id] = rec;
      }
    }
    if (Array.isArray(raw.sessions)) {
      const ids = new Set();
      for (const item of raw.sessions) {
        const clean = sanitizeSession(item);
        if (!clean) continue;
        if (ids.has(clean.id)) clean.id = uid('s');
        ids.add(clean.id);
        base.sessions.push(clean);
      }
      if (base.sessions.length > MAX_SESSIONS) base.sessions = base.sessions.slice(-MAX_SESSIONS);
    }
    if (Array.isArray(raw.texts)) {
      const ids = new Set();
      for (const item of raw.texts.slice(0, 300)) {
        const clean = sanitizeText(item);
        if (!clean) continue;
        if (ids.has(clean.id)) clean.id = uid('t');
        ids.add(clean.id);
        base.texts.push(clean);
      }
    }
    if (raw.flags && typeof raw.flags === 'object') {
      base.flags.freeUnlockedSeen = !!raw.flags.freeUnlockedSeen;
      base.flags.mobileNoticeDismissed = !!raw.flags.mobileNoticeDismissed;
    }
    return base;
  }

  function seedState() {
    const st = defaultState();
    const now = new Date().toISOString();
    if (Array.isArray(DATA.samples)) {
      st.texts = DATA.samples.map(sample => ({
        id: uid('t'), name: String(sample.name).slice(0, 80), content: String(sample.content),
        sample: true, createdAt: now, updatedAt: now, progress: defaultProgress()
      }));
    }
    return st;
  }

  function loadState() {
    let raw = null;
    try { raw = localStorage.getItem(STORAGE_KEY); } catch (err) { storageBroken = true; }
    if (!raw) { state = seedState(); return; }
    try { state = sanitizeState(JSON.parse(raw)); }
    catch (err) { console.warn('Pulso: no se pudo leer el progreso guardado.', err); state = seedState(); }
  }

  function saveState() {
    if (storageBroken) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      if (!storageWarned) {
        storageWarned = true;
        toast('No se pudo guardar en este navegador (almacenamiento lleno o bloqueado). Exporta tu progreso desde Ajustes.', 'error', 6000);
      }
    }
  }

  /* ═══════════════════════════════════════════════════════════
     3. TEMA, SONIDO, AVISOS Y DIÁLOGOS
     ═══════════════════════════════════════════════════════════ */
  function prefersDark() {
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }
  function effectiveTheme() {
    const pref = state.settings.theme;
    if (pref === 'light' || pref === 'dark') return pref;
    return prefersDark() ? 'dark' : 'light';
  }
  function applyTheme() {
    const theme = effectiveTheme();
    document.documentElement.dataset.theme = theme;
    const toggle = $('#theme-toggle');
    if (toggle) {
      toggle.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
      toggle.title = theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro';
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#111110' : '#f4f1e8');
    $$('#theme-segmented .segmented-btn').forEach(btn => {
      btn.setAttribute('aria-checked', btn.dataset.themeValue === state.settings.theme ? 'true' : 'false');
    });
    if (currentView === 'stats') renderCharts();
  }
  function updateSoundUI() {
    const on = !!state.settings.sound;
    const toggle = $('#sound-toggle');
    if (toggle) {
      toggle.setAttribute('aria-pressed', on ? 'true' : 'false');
      toggle.setAttribute('aria-label', on ? 'Sonido activado. Pulsa para silenciar.' : 'Sonido silenciado. Pulsa para activar.');
      toggle.title = on ? 'Sonido activado' : 'Sonido silenciado';
    }
    const cb = $('#set-sound');
    if (cb) cb.checked = on;
  }

  /* Sonidos sintetizados con Web Audio (sin archivos externos) */
  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { audioCtx = new AC(); } catch (err) { return null; }
    }
    if (audioCtx.state === 'suspended') { audioCtx.resume().catch(() => {}); }
    return audioCtx;
  }
  function playTone(freq, duration, type, volume, delay, slideTo) {
    if (!state || !state.settings.sound) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime + (delay || 0);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + duration);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(volume || 0.04, t0 + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + duration + 0.03);
    } catch (err) { /* silencio si el navegador bloquea el audio */ }
  }
  function soundKey() { playTone(760 + Math.random() * 160, 0.045, 'triangle', 0.035); }
  function soundError() { playTone(190, 0.14, 'sawtooth', 0.045, 0, 115); }
  function soundSuccess() {
    playTone(587, 0.11, 'sine', 0.05);
    playTone(784, 0.12, 'sine', 0.05, 0.09);
    playTone(1046, 0.22, 'sine', 0.05, 0.18);
  }
  function soundClick() { playTone(520, 0.035, 'triangle', 0.025); }

  function toast(message, type, timeout) {
    const region = $('#toast-region');
    if (!region) return;
    const iconName = type === 'error' ? 'alert' : type === 'success' ? 'check' : 'info';
    const node = el('div', { class: 'toast toast-' + (type || 'info'), role: type === 'error' ? 'alert' : 'status' }, iconEl(iconName), el('span', { text: message }));
    region.appendChild(node);
    while (region.children.length > 4) region.firstElementChild.remove();
    window.setTimeout(() => {
      node.classList.add('is-out');
      window.setTimeout(() => node.remove(), 230);
    }, timeout || 3400);
  }

  function confirmDialog(opts) {
    const options = opts || {};
    return new Promise(resolve => {
      const dlg = $('#confirm-dialog');
      if (!dlg) { resolve(false); return; }
      $('#confirm-title').textContent = options.title || '¿Seguro?';
      $('#confirm-message').textContent = options.message || '';
      const okBtn = $('#confirm-ok');
      const cancelBtn = $('#confirm-cancel');
      okBtn.textContent = options.confirmLabel || 'Aceptar';
      okBtn.className = 'btn ' + (options.danger ? 'btn-danger' : 'btn-primary');
      cancelBtn.textContent = options.cancelLabel || 'Cancelar';
      const onClose = () => { dlg.removeEventListener('close', onClose); resolve(dlg.returnValue === 'ok'); };
      dlg.returnValue = 'cancel';
      dlg.addEventListener('close', onClose);
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
      cancelBtn.focus();
    });
  }

  function anyDialogOpen() {
    return !!document.querySelector('dialog[open]');
  }

  /* Variables de estado global (se inicializan en init) */
  let state = null;
  let currentView = 'home';
  let session = null;
  let lastSpec = null;
  let currentResults = null;
  let statsFilter = 'all';
  let freeEditingId = null;
  let sessionDialogCtx = null;
  let audioCtx = null;
  let storageBroken = false;
  let storageWarned = false;
  let confirmBackdropBound = false;
  let keyRegistry = null;
  let charts = { pps: null, acc: null };
  let lastPauseReason = 'manual';
  let toastTimer = 0;

  /* ═══════════════════════════════════════════════════════════
     4. TECLADO VIRTUAL Y GUÍA DE MANOS
     ═══════════════════════════════════════════════════════════ */
  const KEY_ROWS = [
    [
      { main: 'º', shift: 'ª', finger: 'pinky', hand: 'left', w: 1 },
      { main: '1', shift: '!', altgr: '|', finger: 'pinky', hand: 'left', w: 1 },
      { main: '2', shift: '"', altgr: '@', finger: 'ring', hand: 'left', w: 1 },
      { main: '3', shift: '·', altgr: '#', finger: 'middle', hand: 'left', w: 1 },
      { main: '4', shift: '$', finger: 'index', hand: 'left', w: 1 },
      { main: '5', shift: '%', finger: 'index', hand: 'left', w: 1 },
      { main: '6', shift: '&', finger: 'index', hand: 'right', w: 1 },
      { main: '7', shift: '/', finger: 'index', hand: 'right', w: 1 },
      { main: '8', shift: '(', finger: 'middle', hand: 'right', w: 1 },
      { main: '9', shift: ')', finger: 'ring', hand: 'right', w: 1 },
      { main: '0', shift: '=', finger: 'pinky', hand: 'right', w: 1 },
      { main: "'", shift: '?', finger: 'pinky', hand: 'right', w: 1 },
      { main: '¡', shift: '¿', finger: 'pinky', hand: 'right', w: 1 },
      { label: '⌫', action: 'backspace', special: true, finger: 'pinky', hand: 'right', w: 2 }
    ],
    [
      { label: 'Tab', action: 'tab', special: true, finger: 'pinky', hand: 'left', w: 1.5 },
      { main: 'q', shift: 'Q', finger: 'pinky', hand: 'left', w: 1 },
      { main: 'w', shift: 'W', finger: 'ring', hand: 'left', w: 1 },
      { main: 'e', shift: 'E', altgr: '€', finger: 'middle', hand: 'left', w: 1 },
      { main: 'r', shift: 'R', finger: 'index', hand: 'left', w: 1 },
      { main: 't', shift: 'T', finger: 'index', hand: 'left', w: 1 },
      { main: 'y', shift: 'Y', finger: 'index', hand: 'right', w: 1 },
      { main: 'u', shift: 'U', finger: 'index', hand: 'right', w: 1 },
      { main: 'i', shift: 'I', finger: 'middle', hand: 'right', w: 1 },
      { main: 'o', shift: 'O', finger: 'ring', hand: 'right', w: 1 },
      { main: 'p', shift: 'P', finger: 'pinky', hand: 'right', w: 1 },
      { main: '`', shift: '^', finger: 'pinky', hand: 'right', w: 1 },
      { main: '+', shift: '*', finger: 'pinky', hand: 'right', w: 1 },
      { label: 'Intro', action: 'enter', special: true, finger: 'pinky', hand: 'right', w: 1.5 }
    ],
    [
      { label: 'Bloq', action: 'caps', special: true, finger: 'pinky', hand: 'left', w: 1.75 },
      { main: 'a', shift: 'A', finger: 'pinky', hand: 'left', w: 1 },
      { main: 's', shift: 'S', finger: 'ring', hand: 'left', w: 1 },
      { main: 'd', shift: 'D', finger: 'middle', hand: 'left', w: 1 },
      { main: 'f', shift: 'F', finger: 'index', hand: 'left', w: 1 },
      { main: 'g', shift: 'G', finger: 'index', hand: 'left', w: 1 },
      { main: 'h', shift: 'H', finger: 'index', hand: 'right', w: 1 },
      { main: 'j', shift: 'J', finger: 'index', hand: 'right', w: 1 },
      { main: 'k', shift: 'K', finger: 'middle', hand: 'right', w: 1 },
      { main: 'l', shift: 'L', finger: 'ring', hand: 'right', w: 1 },
      { main: 'ñ', shift: 'Ñ', finger: 'pinky', hand: 'right', w: 1 },
      { main: '´', shift: '¨', action: 'dead', finger: 'pinky', hand: 'right', w: 1 },
      { main: 'ç', shift: 'Ç', finger: 'pinky', hand: 'right', w: 1 },
      { label: 'Intro', action: 'enter-bottom', special: true, finger: 'pinky', hand: 'right', w: 1.25 }
    ],
    [
      { label: 'Shift', action: 'shift-left', special: true, finger: 'pinky', hand: 'left', w: 1.25 },
      { main: '<', shift: '>', finger: 'pinky', hand: 'left', w: 1 },
      { main: 'z', shift: 'Z', finger: 'pinky', hand: 'left', w: 1 },
      { main: 'x', shift: 'X', finger: 'ring', hand: 'left', w: 1 },
      { main: 'c', shift: 'C', finger: 'middle', hand: 'left', w: 1 },
      { main: 'v', shift: 'V', finger: 'index', hand: 'left', w: 1 },
      { main: 'b', shift: 'B', finger: 'index', hand: 'left', w: 1 },
      { main: 'n', shift: 'N', finger: 'index', hand: 'right', w: 1 },
      { main: 'm', shift: 'M', finger: 'index', hand: 'right', w: 1 },
      { main: ',', shift: ';', finger: 'middle', hand: 'right', w: 1 },
      { main: '.', shift: ':', finger: 'ring', hand: 'right', w: 1 },
      { main: '-', shift: '_', finger: 'pinky', hand: 'right', w: 1 },
      { label: 'Shift', action: 'shift-right', special: true, finger: 'pinky', hand: 'right', w: 2.75 }
    ],
    [
      { label: 'Ctrl', action: 'ctrl-left', special: true, finger: 'pinky', hand: 'left', w: 1.5 },
      { label: 'Alt', action: 'alt-left', special: true, finger: 'thumb', hand: 'left', w: 1.5 },
      { label: '', action: 'space', special: true, finger: 'thumb', hand: 'right', w: 9 },
      { label: 'AltGr', action: 'altgr', special: true, accent: true, finger: 'thumb', hand: 'right', w: 1.5 },
      { label: 'Ctrl', action: 'ctrl-right', special: true, finger: 'pinky', hand: 'right', w: 1.5 }
    ]
  ];

  function buildKeyboard() {
    const container = $('#keyboard');
    if (!container) return;
    container.textContent = '';
    keyRegistry = { byChar: new Map(), keys: [], els: {}, deadKey: null };
    KEY_ROWS.forEach(row => {
      const rowEl = el('div', { class: 'kb-row' });
      row.forEach(k => {
        const cls = 'key' + (k.special ? ' key-special' : '') + (k.accent ? ' key-altgr' : '');
        const keyEl = el('div', { class: cls, 'data-finger': k.finger, 'data-hand': k.hand });
        keyEl.style.setProperty('--span', String(Math.round((k.w || 1) * 4)));
        if (k.action) keyEl.dataset.action = k.action;
        if (k.main != null) {
          if (k.shift) keyEl.append(el('span', { class: 'key-shift' }, k.shift));
          keyEl.append(el('span', { class: 'key-main' }, k.main));
        } else {
          keyEl.append(el('span', { class: 'key-main' }, k.label || ''));
        }
        rowEl.append(keyEl);
        const rec = { def: k, el: keyEl };
        keyRegistry.keys.push(rec);
        if (k.action) keyRegistry.els[k.action] = keyEl;
        if (k.main != null && k.action !== 'dead') {
          if (!keyRegistry.byChar.has(k.main)) keyRegistry.byChar.set(k.main, { base: rec, shift: false, altgr: false });
        }
        if (k.shift && k.action !== 'dead') {
          if (!keyRegistry.byChar.has(k.shift)) keyRegistry.byChar.set(k.shift, { base: rec, shift: true, altgr: false });
        }
        if (k.altgr) keyRegistry.byChar.set(k.altgr, { base: rec, shift: false, altgr: true });
        if (k.action === 'space') keyRegistry.byChar.set(' ', { base: rec, shift: false, altgr: false });
        if (k.action === 'enter') keyRegistry.byChar.set('\n', { base: rec, shift: false, altgr: false });
        if (k.action === 'tab') keyRegistry.byChar.set('\t', { base: rec, shift: false, altgr: false });
        if (k.action === 'dead') keyRegistry.deadKey = rec;
      });
      container.append(rowEl);
    });
  }

  function resolveCharInfo(ch) {
    const shiftOf = hand => keyRegistry.els['shift-' + (hand === 'left' ? 'right' : 'left')];
    const direct = keyRegistry.byChar.get(ch);
    if (direct) {
      const def = direct.base.def;
      const fingerTxt = FINGER_NAMES[def.finger] + ' de la mano ' + HAND_NAMES[def.hand];
      const mods = [];
      let hint;
      if (direct.altgr) {
        if (keyRegistry.els.altgr) mods.push(keyRegistry.els.altgr);
        hint = 'Mantén AltGr y pulsa «' + def.main + '» con el ' + fingerTxt;
      } else if (direct.shift) {
        const sh = shiftOf(def.hand);
        if (sh) mods.push(sh);
        hint = 'Mantén Shift y pulsa «' + def.main + '» con el ' + fingerTxt;
      } else if (def.action === 'enter' || def.action === 'enter-bottom') {
        hint = 'Pulsa Intro con el meñique de la mano derecha';
      } else if (def.action === 'tab') {
        hint = 'Pulsa Tab con el meñique de la mano izquierda';
      } else if (def.action === 'space') {
        hint = 'Pulsa la barra espaciadora con el pulgar';
      } else if (def.action === 'backspace') {
        hint = 'Pulsa Retroceso con el meñique de la mano derecha';
      } else {
        hint = 'Pulsa «' + ch + '» con el ' + fingerTxt;
      }
      return { nextEl: direct.base.el, modEls: mods, finger: def.finger, hand: def.hand, hint: hint };
    }
    const accent = ACCENT_MAP[ch];
    if (accent) {
      const isUmlaut = accent[0] === '¨';
      const baseRaw = accent[1];
      const upper = baseRaw !== baseRaw.toLowerCase();
      const baseLower = baseRaw.toLowerCase();
      const baseInfo = keyRegistry.byChar.get(baseLower);
      const baseRec = baseInfo ? baseInfo.base : null;
      const baseDef = baseRec ? baseRec.def : null;
      const deadRec = keyRegistry.deadKey;
      const baseFingerTxt = baseDef ? FINGER_NAMES[baseDef.finger] + ' de la mano ' + HAND_NAMES[baseDef.hand] : 'dedo correspondiente';
      const baseShift = baseDef ? shiftOf(baseDef.hand) : null;
      const deadShift = deadRec ? shiftOf(deadRec.def.hand) : null;
      const mods = [];
      let hint;
      if (isUmlaut) {
        if (deadShift) mods.push(deadShift);
        hint = 'Mantén Shift y pulsa ´ (¨), luego ' + (upper ? 'Shift + ' : '') + '«' + baseLower + '» (' + baseFingerTxt + ')';
      } else {
        hint = 'Pulsa ´ y luego ' + (upper ? 'Shift + ' : '') + '«' + baseLower + '» con el ' + baseFingerTxt;
      }
      if (upper && baseShift) mods.push(baseShift);
      if (baseRec) mods.push(baseRec.el);
      return {
        nextEl: deadRec ? deadRec.el : (baseRec ? baseRec.el : null),
        modEls: mods,
        finger: baseDef ? baseDef.finger : null,
        hand: baseDef ? baseDef.hand : null,
        hint: hint
      };
    }
    return {
      nextEl: null, modEls: [], finger: null, hand: null,
      hint: '«' + displayChar(ch) + '» no tiene tecla asignada en la disposición española; usa tu combinación habitual'
    };
  }

  function clearKeyboardHighlights() {
    if (!keyRegistry) return;
    keyRegistry.keys.forEach(rec => rec.el.classList.remove('is-next', 'is-mod'));
  }
  function clearHands() {
    $$('.hand-svg .finger').forEach(f => f.classList.remove('is-active'));
    $$('.hand-col').forEach(c => c.classList.remove('is-active'));
  }

  function updateKeyboardForCurrent() {
    const hintText = $('#finger-hint-text');
    const dot = $('#finger-dot');
    clearKeyboardHighlights();
    clearHands();
    if (!hintText || !dot) return;
    if (!session || session.finished) {
      hintText.textContent = 'Sesión terminada';
      dot.style.background = '';
      dot.style.boxShadow = 'none';
      return;
    }
    const current = session.chars[session.index];
    if (!current) {
      hintText.textContent = '¡Texto completado!';
      dot.style.background = '';
      dot.style.boxShadow = 'none';
      return;
    }
    const info = resolveCharInfo(current.ch);
    if (info.nextEl) info.nextEl.classList.add('is-next');
    info.modEls.forEach(m => { if (m && m !== info.nextEl) m.classList.add('is-mod'); });
    hintText.textContent = info.hint;
    if (info.finger && info.hand) {
      dot.style.background = 'var(--f-' + info.finger + ')';
      dot.style.boxShadow = '0 0 0 3px color-mix(in srgb, var(--f-' + info.finger + ') 25%, transparent)';
      const fingerEl = document.querySelector('.hand-svg .finger[data-finger="' + info.hand + '-' + info.finger + '"]');
      if (fingerEl) fingerEl.classList.add('is-active');
      const col = document.getElementById('hand-' + info.hand + '-col');
      if (col) col.classList.add('is-active');
    } else {
      dot.style.background = '';
      dot.style.boxShadow = 'none';
    }
  }

  function pulseKeyForChar(ch) {
    if (!keyRegistry) return;
    const info = resolveCharInfo(ch);
    const target = info.nextEl || info.modEls[0];
    if (!target) return;
    target.classList.add('is-hit');
    window.setTimeout(() => target.classList.remove('is-hit'), 170);
  }

  function applyPracticeVisibility() {
    const view = $('#view-practice');
    if (!view) return;
    const showKb = state.settings.showKeyboard;
    const showHands = state.settings.showHands;
    view.classList.toggle('keyboard-hidden', !showKb);
    view.classList.toggle('hands-hidden', !showHands);
  }

  /* ═══════════════════════════════════════════════════════════
     5. PROGRESO, NAVEGACIÓN Y PANTALLA DE INICIO
     ═══════════════════════════════════════════════════════════ */
  function lessonIndex(id) {
    for (let i = 0; i < LESSONS.length; i++) if (LESSONS[i].id === id) return i;
    return -1;
  }
  function isPassed(id) {
    const rec = state.lessons[id];
    return !!(rec && rec.passed);
  }
  function getCompletedCount() {
    let n = 0;
    LESSONS.forEach(l => { if (isPassed(l.id)) n++; });
    return n;
  }
  function isUnlocked(index) {
    if (index <= 0) return true;
    return isPassed(LESSONS[index - 1].id);
  }
  function isFreeUnlocked() {
    return LESSONS.length > 0 && LESSONS.every(l => isPassed(l.id));
  }
  function nextLessonIndex() {
    for (let i = 0; i < LESSONS.length; i++) if (!isPassed(LESSONS[i].id)) return i;
    return -1;
  }
  function computeStars(accuracy, pps) {
    if (accuracy < MIN_ACC) return 0;
    let stars = 1;
    for (const rule of STAR_RULES) {
      if (accuracy >= rule.accuracy && pps >= (rule.pps || 0)) stars = Math.max(stars, rule.stars);
    }
    return stars;
  }
  function starString(count, total) {
    let out = '';
    for (let i = 0; i < (total || 3); i++) out += i < count ? '★' : '☆';
    return out;
  }

  /* ═══════════════════════════════════════════════════════════
     REPASO DE TECLAS FALLADAS (modo «drill»)
     ═══════════════════════════════════════════════════════════ */
  function isDrillableKey(label) {
    if (!label || label === 'espacio' || label === 'Intro' || label === 'Tab') return false;
    // Las teclas muertas no se pueden practicar como texto literal: se combinan con una vocal.
    if (label === '´' || label === '¨') return false;
    return Array.from(label).length === 1;
  }

  /* Suma los errores por tecla de todas las sesiones guardadas */
  function aggregateErrorKeys() {
    const totals = {};
    state.sessions.forEach(s => {
      if (!s.keyErrors) return;
      Object.keys(s.keyErrors).forEach(k => { totals[k] = (totals[k] || 0) + s.keyErrors[k]; });
    });
    return Object.keys(totals)
      .map(k => [k, totals[k]])
      .filter(pair => pair[1] > 0)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'es'));
  }

  /* Construye un texto de repaso combinando las teclas más falladas con vocales */
  function buildErrorDrill() {
    const ranked = aggregateErrorKeys().filter(pair => isDrillableKey(pair[0])).slice(0, 4);
    if (!ranked.length) return null;
    const keys = ranked.map(pair => pair[0]);
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    const blockFor = ch => {
      const lower = ch.toLowerCase();
      const vs = vowels.filter(v => v !== lower);
      const tokens = [ch + ch];
      for (let i = 0; i < Math.min(3, vs.length); i++) {
        tokens.push(ch + vs[i]);
        tokens.push(vs[(i + 1) % vs.length] + ch);
      }
      return tokens.join(' ');
    };
    const blocks = keys.map(blockFor);
    if (keys.length >= 2) {
      const a = keys[0], b = keys[1];
      blocks.push([a + b, b + a, a + a + b, b + b + a, a + b + b, b + a + a].join(' '));
    }
    let text = blocks.join(' ');
    while (text.length < 100) text += ' ' + blocks.join(' ');
    return { keys: keys, text: text };
  }

  function startErrorDrill() {
    const drill = buildErrorDrill();
    if (!drill) {
      toast('Todavía no hay teclas falladas que se puedan entrenar. Practica una lección para registrar errores.', 'info', 3600);
      return false;
    }
    const names = drill.keys.map(displayChar);
    startSession({
      mode: 'drill',
      title: 'Repaso de fallos',
      kicker: 'Repaso · Teclas: ' + names.join(' '),
      tip: 'Repaso generado con tus teclas más falladas (' + names.join(', ') + '). Escribe cada grupo con calma y prioriza la precisión.',
      targetText: drill.text,
      strict: state.settings.strictMode,
      options: { ignoreCase: false, ignoreAccents: false, ignorePunctuation: false, tabsToSpaces: false }
    });
    return true;
  }

  const VIEWS = ['home', 'free', 'stats', 'settings', 'practice', 'results'];

  function scrollToTop() {
    try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }
    catch (err) { window.scrollTo(0, 0); }
  }

  function showView(view) {
    VIEWS.forEach(v => {
      const sec = document.getElementById('view-' + v);
      if (sec) sec.hidden = (v !== view);
    });
    document.body.dataset.view = view;
    currentView = view;
    $$('.nav-link').forEach(btn => {
      const target = btn.dataset.nav;
      const active = target === view;
      btn.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'page'); else btn.removeAttribute('aria-current');
    });
  }

  async function navigate(view, opts) {
    const options = opts || {};
    if (view === 'practice' || view === 'results') { showView(view); if (!options.keepScroll) scrollToTop(); return; }
    if (!options.force && currentView === 'practice' && session && !session.finished) {
      const ok = await confirmExitSession();
      if (!ok) {
        if (!$('#pause-overlay').hidden) $('#pause-resume').focus();
        else focusTypingInput();
        return;
      }
    }
    cleanupSession();
    session = null;
    showView(view);
    if (view === 'home') renderHome();
    else if (view === 'free') renderFree();
    else if (view === 'stats') renderStats();
    else if (view === 'settings') renderSettings();
    if (!options.keepScroll) scrollToTop();
  }

  function renderHome() {
    const total = LESSONS.length;
    const done = getCompletedCount();
    const C = 2 * Math.PI * 52;
    const ring = $('#home-ring');
    if (ring) {
      ring.style.strokeDasharray = C.toFixed(2);
      ring.style.strokeDashoffset = (C * (1 - (total ? done / total : 0))).toFixed(2);
    }
    $('#home-progress-pct').textContent = Math.round(total ? (done / total) * 100 : 0) + '%';
    $('#home-progress-text').textContent = done + ' de ' + total + ' lecciones completadas';

    let bestPps = 0;
    state.sessions.forEach(s => { if (s.pps > bestPps) bestPps = s.pps; });
    Object.keys(state.lessons).forEach(id => { if (state.lessons[id].bestPps > bestPps) bestPps = state.lessons[id].bestPps; });
    $('#home-best-pps').textContent = bestPps > 0 ? fmtPps(bestPps) : '—';

    const recent = state.sessions.slice(-20);
    const avgAcc = recent.length ? recent.reduce((acc, s) => acc + s.accuracy, 0) / recent.length : null;
    $('#home-avg-acc').textContent = avgAcc != null ? Math.round(avgAcc) + '%' : '—';

    let streak = 0;
    for (let i = state.sessions.length - 1; i >= 0; i--) {
      if (state.sessions[i].accuracy >= MIN_ACC) streak++; else break;
    }
    $('#home-streak').textContent = String(streak);

    const nextIdx = nextLessonIndex();
    const label = $('#continue-btn-label');
    if (nextIdx === -1) label.textContent = 'Practicar con textos libres';
    else label.textContent = (done === 0 ? 'Empezar la lección ' : 'Continuar lección ') + (nextIdx + 1);

    const unlocked = isFreeUnlocked();
    $('#free-unlocked-banner').hidden = !unlocked;
    const navLock = $('#nav-free-lock');
    if (navLock) navLock.classList.toggle('is-unlocked', unlocked);

    renderLessonMap();
  }

  function renderLessonMap() {
    const map = $('#lesson-map');
    if (!map) return;
    map.textContent = '';
    UNITS.forEach((unit, uIdx) => {
      const lessons = LESSONS.filter(l => l.unit === unit.id);
      if (!lessons.length) return;
      const done = lessons.filter(l => isPassed(l.id)).length;
      const section = el('section', { class: 'unit-section unit-' + unit.id, 'aria-labelledby': 'unit-title-' + unit.id });
      const meta = el('div', { class: 'unit-meta' },
        el('span', { class: 'unit-count' }, done + '/' + lessons.length),
        el('div', { class: 'unit-progress', 'aria-hidden': 'true' }, el('div', { class: 'unit-progress-fill', style: 'width:' + (lessons.length ? Math.round((done / lessons.length) * 100) : 0) + '%' }))
      );
      const head = el('div', { class: 'unit-head' },
        el('span', { class: 'unit-badge', 'aria-hidden': 'true' }, String(uIdx + 1).padStart(2, '0')),
        el('div', { class: 'unit-info' },
          el('div', { class: 'unit-title-row' }, el('h3', { id: 'unit-title-' + unit.id }, unit.title), el('span', { class: 'unit-keys' }, unit.keys)),
          el('p', null, unit.description)
        ),
        meta
      );
      const grid = el('div', { class: 'unit-lessons' });
      lessons.forEach(lesson => {
        const idx = lessonIndex(lesson.id);
        const rec = state.lessons[lesson.id];
        const locked = !isUnlocked(idx);
        const passed = isPassed(lesson.id);
        const status = locked ? 'is-locked' : passed ? 'is-done' : 'is-open';
        const num = String(idx + 1).padStart(2, '0');
        const stars = rec ? rec.stars : 0;
        const statusIcon = locked ? 'lock' : passed ? 'check' : 'play';
        const starsEl = el('span', { class: 'lesson-stars', 'aria-hidden': 'true' });
        for (let i = 0; i < 3; i++) starsEl.append(el('span', { class: i < stars ? 'on' : '' }, '★'));
        let footRight;
        if (locked) footRight = el('span', { class: 'lesson-best' }, 'Bloqueada');
        else if (passed) footRight = el('span', { class: 'lesson-best' }, fmtPps(rec.bestPps) + ' PPS');
        else footRight = el('span', { class: 'lesson-cta' }, 'Empezar', iconEl('chevron-right'));
        const aria = 'Lección ' + (idx + 1) + ': ' + lesson.title + '. ' + (
          locked ? 'Bloqueada. Completa la lección anterior con al menos ' + MIN_ACC + '% de precisión.' :
          passed ? 'Completada. ' + stars + ' de 3 estrellas. Mejor marca: ' + fmtPps(rec.bestPps) + ' palabras por segundo.' :
          'Disponible.'
        );
        const card = el('button', {
          type: 'button', class: 'lesson-card ' + status, 'data-lesson': lesson.id,
          'aria-label': aria, 'aria-disabled': locked ? 'true' : null
        },
          el('div', { class: 'lesson-top' },
            el('span', { class: 'lesson-number' }, 'Lección ' + num),
            el('span', { class: 'lesson-status-icon' }, iconEl(statusIcon))
          ),
          el('span', { class: 'lesson-title' }, lesson.title),
          el('span', { class: 'lesson-goal' }, lesson.goal),
          el('div', { class: 'lesson-foot' }, starsEl, footRight)
        );
        grid.append(card);
      });
      section.append(head, grid);
      map.append(section);
    });
  }

  /* ═══════════════════════════════════════════════════════════
     AJUSTES (sincronización de controles)
     ═══════════════════════════════════════════════════════════ */
  function renderSettings() {
    const s = state.settings;
    const setChecked = (id, val) => { const node = document.getElementById(id); if (node) node.checked = !!val; };
    setChecked('set-show-keyboard', s.showKeyboard);
    setChecked('set-show-hands', s.showHands);
    setChecked('set-strict', s.strictMode);
    setChecked('set-tabs', s.tabsToSpaces);
    setChecked('set-ignore-case', s.ignoreCase);
    setChecked('set-ignore-accents', s.ignoreAccents);
    setChecked('set-ignore-punct', s.ignorePunctuation);
    setChecked('set-sound', s.sound);
    const sel = $('#set-chunk-size');
    if (sel) sel.value = String(s.chunkSize);
    $$('#theme-segmented .segmented-btn').forEach(btn => {
      btn.setAttribute('aria-checked', btn.dataset.themeValue === s.theme ? 'true' : 'false');
    });
    const info = $('#storage-info');
    if (info) {
      let bytes = 0;
      const json = JSON.stringify(state);
      try { bytes = new Blob([json]).size; } catch (err) { bytes = json.length; }
      const size = bytes < 1024 ? bytes + ' B' : (bytes / 1024).toFixed(1).replace('.', ',') + ' KB';
      const lessonRecords = Object.keys(state.lessons).length;
      info.textContent = 'Uso actual: ' + size + ' · ' + lessonRecords + ' lecciones con registro · ' + state.sessions.length + ' sesiones · ' + state.texts.length + ' textos guardados.';
    }
  }

  function bindSettings() {
    const bindToggle = (id, key, after) => {
      const node = document.getElementById(id);
      if (!node) return;
      node.addEventListener('change', () => {
        state.settings[key] = node.checked;
        saveState();
        if (after) after();
      });
    };
    bindToggle('set-show-keyboard', 'showKeyboard', () => applyPracticeVisibility());
    bindToggle('set-show-hands', 'showHands', () => applyPracticeVisibility());
    bindToggle('set-strict', 'strictMode', () => {
      if (session && !session.finished) {
        session.strict = state.settings.strictMode;
        const cb = $('#pause-strict');
        if (cb) cb.checked = session.strict;
        updatePracticeLive();
      }
    });
    bindToggle('set-tabs', 'tabsToSpaces');
    bindToggle('set-ignore-case', 'ignoreCase');
    bindToggle('set-ignore-accents', 'ignoreAccents');
    bindToggle('set-ignore-punct', 'ignorePunctuation');
    bindToggle('set-sound', 'sound', () => { updateSoundUI(); if (state.settings.sound) soundClick(); });

    const chunkSel = $('#set-chunk-size');
    if (chunkSel) {
      chunkSel.addEventListener('change', () => {
        state.settings.chunkSize = CHUNK_SIZES.indexOf(Number(chunkSel.value)) >= 0 ? Number(chunkSel.value) : 500;
        saveState();
      });
    }

    const themeButtons = $$('#theme-segmented .segmented-btn');
    const chooseTheme = value => {
      if (['auto', 'light', 'dark'].indexOf(value) < 0) return;
      state.settings.theme = value;
      saveState();
      applyTheme();
      soundClick();
    };
    themeButtons.forEach((btn, i) => {
      btn.addEventListener('click', () => chooseTheme(btn.dataset.themeValue));
      btn.addEventListener('keydown', e => {
        let next = -1;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % themeButtons.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + themeButtons.length) % themeButtons.length;
        if (next >= 0) {
          e.preventDefault();
          themeButtons[next].focus();
          chooseTheme(themeButtons[next].dataset.themeValue);
        }
      });
    });
  }

  /* ═══════════════════════════════════════════════════════════
     6. PRÁCTICA · MOTOR DE ESCRITURA
     ═══════════════════════════════════════════════════════════ */
  let tabPressAt = 0;

  function isPunct(ch) { return PUNCT_CHARS.has(ch); }

  function normalizeTargetText(text, tabsToSpaces) {
    let out = String(text == null ? '' : text).replace(/\r\n?/g, '\n');
    if (tabsToSpaces) out = out.replace(/\t/g, '    ');
    return out.replace(/^[\s\uFEFF]+|[\s\uFEFF]+$/g, '');
  }

  function buildCharStates(text, options) {
    const opts = options || {};
    const target = normalizeTargetText(text, !!opts.tabsToSpaces);
    const chars = Array.from(target).map(ch => ({ ch: ch, typed: null, status: 'pending' }));
    return { target: target, chars: chars };
  }

  function normalizeForCompare(ch) {
    const opts = session.options;
    let c = ch;
    if (opts.ignoreAccents) {
      if (c === 'ñ') return 'ñ';
      if (c === 'Ñ') return opts.ignoreCase ? 'ñ' : 'Ñ';
      c = c.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }
    if (opts.ignoreCase) c = c.toLowerCase();
    return c;
  }

  function skipIgnoredChars() {
    if (!session || !session.options.ignorePunctuation) return;
    while (session.index < session.chars.length) {
      const c = session.chars[session.index];
      if (c.status === 'pending' && isPunct(c.ch)) { c.status = 'skipped'; session.index++; }
      else break;
    }
  }

  function startLesson(id) {
    const idx = lessonIndex(id);
    if (idx < 0) return;
    if (!isUnlocked(idx)) {
      toast('Completa la lección anterior con al menos ' + MIN_ACC + '% de precisión para desbloquear esta.', 'info', 3800);
      return;
    }
    const lesson = LESSONS[idx];
    const unit = UNITS.find(u => u.id === lesson.unit) || { title: '' };
    startSession({
      mode: 'lesson',
      lessonId: lesson.id,
      targetText: lesson.text,
      title: lesson.title,
      kicker: 'Lección ' + String(idx + 1).padStart(2, '0') + ' · ' + unit.title,
      tip: lesson.tip || 'Escribe el texto tal como aparece. El cronómetro empieza con la primera tecla.',
      strict: state.settings.strictMode,
      options: { ignoreCase: false, ignoreAccents: false, ignorePunctuation: false, tabsToSpaces: false }
    });
  }

  function cleanupSession() {
    if (session && session.timerId) { clearInterval(session.timerId); session.timerId = null; }
    const overlay = $('#pause-overlay');
    if (overlay) overlay.hidden = true;
    const input = $('#typing-input');
    if (input) input.value = '';
    const panel = $('#typing-panel');
    if (panel) panel.classList.remove('is-error', 'is-focused');
    const hint = $('#typing-click-hint');
    if (hint) hint.hidden = true;
    session = null;
  }

  function startSession(spec) {
    if (!spec) return;
    cleanupSession();
    const built = buildCharStates(spec.targetText, spec.options);
    lastSpec = spec;
    session = {
      mode: spec.mode,
      lessonId: spec.lessonId || null,
      textId: spec.textId || null,
      textName: spec.textName || null,
      chunkIndex: spec.chunkIndex || 0,
      chunkCount: spec.chunkCount || 1,
      chunkSize: spec.chunkSize || null,
      allChunks: !!spec.allChunks,
      title: spec.title || '',
      kicker: spec.kicker || '',
      tip: spec.tip || 'Escribe el texto tal como aparece. El cronómetro empieza con la primera tecla.',
      strict: !!spec.strict,
      options: Object.assign({ ignoreCase: false, ignoreAccents: false, ignorePunctuation: false, tabsToSpaces: true }, spec.options || {}),
      chars: built.chars,
      spans: [],
      index: 0,
      started: false,
      startTime: 0,
      finishTime: 0,
      pausedAt: 0,
      totalPaused: 0,
      paused: false,
      finished: false,
      keystrokes: 0,
      correctKeystrokes: 0,
      errors: 0,
      keyErrors: {},
      correctCount: 0,
      timerId: null,
      errorFlashTimer: 0
    };
    skipIgnoredChars();
    if (session.index >= session.chars.length) {
      session = null;
      toast('El texto no tiene caracteres que se puedan practicar con esas opciones.', 'error', 4800);
      if (spec.mode === 'free') { showView('free'); renderFree(); }
      else if (spec.mode === 'drill') { showView('stats'); renderStats(); }
      else { showView('home'); renderHome(); }
      return;
    }

    $('#practice-kicker').textContent = session.kicker;
    $('#practice-title').textContent = session.title;
    $('#practice-tip').textContent = session.tip;
    $('#pause-overlay').hidden = true;
    $('#typing-panel').classList.remove('is-error');
    $('#typing-click-hint').hidden = true;
    const cb = $('#pause-strict');
    if (cb) cb.checked = session.strict;

    renderTypingText();
    applyPracticeVisibility();
    showView('practice');
    repaintRange(0, session.index);
    updatePracticeLive();
    updateKeyboardForCurrent();
    scrollToTop();
    focusTypingInput();
    scrollCurrentIntoView();
  }

  function focusTypingInput() {
    const input = $('#typing-input');
    if (!input) return;
    input.value = '';
    try { input.focus({ preventScroll: true }); } catch (err) { input.focus(); }
    const panel = $('#typing-panel');
    if (panel) panel.classList.add('is-focused');
    const hint = $('#typing-click-hint');
    if (hint) hint.hidden = true;
  }

  function renderTypingText() {
    const container = $('#typing-text');
    container.textContent = '';
    session.spans = [];
    const frag = document.createDocumentFragment();
    session.chars.forEach((c, i) => {
      const span = document.createElement('span');
      span.className = 'char';
      span.dataset.i = String(i);
      let text = c.ch;
      if (c.ch === ' ') { span.classList.add('ch-space'); }
      else if (c.ch === '\n') { span.classList.add('ch-nl'); text = '↵\n'; }
      else if (c.ch === '\t') { span.classList.add('ch-tab'); text = '→\t'; }
      span.textContent = text;
      frag.appendChild(span);
      session.spans.push(span);
    });
    container.appendChild(frag);
  }

  function paintChar(i) {
    if (!session) return;
    const c = session.chars[i];
    const span = session.spans[i];
    if (!c || !span) return;
    span.classList.remove('correct', 'error', 'skipped', 'current', 'is-wrong');
    if (c.status === 'correct' || c.status === 'error' || c.status === 'skipped') span.classList.add(c.status);
    if (i === session.index && !session.finished) span.classList.add('current');
  }

  function repaintRange(from, to) {
    if (!session) return;
    const len = session.chars.length;
    const a = clamp(from, 0, len - 1);
    const b = clamp(to, 0, len - 1);
    for (let i = a; i <= b; i++) paintChar(i);
  }

  function scrollCurrentIntoView() {
    if (!session) return;
    const scroller = $('#typing-scroll');
    const span = session.spans[session.index];
    if (!scroller || !span) return;
    const top = span.offsetTop;
    const height = span.offsetHeight || 24;
    const viewTop = scroller.scrollTop;
    const viewBottom = viewTop + scroller.clientHeight;
    if (top < viewTop + 10) scroller.scrollTop = Math.max(0, top - 26);
    else if (top + height > viewBottom - 14) scroller.scrollTop = top - scroller.clientHeight + height + 34;
  }

  function announce(msg) {
    const live = $('#practice-live');
    if (live) live.textContent = msg;
  }

  function elapsedMs() {
    if (!session || !session.started) return 0;
    const end = session.finished ? session.finishTime : (session.paused ? session.pausedAt : performance.now());
    return Math.max(0, end - session.startTime - session.totalPaused);
  }

  function liveMetrics() {
    const elapsed = elapsedMs();
    const seconds = elapsed / 1000;
    const pps = seconds > 0.05 ? (session.correctCount / 5) / seconds : 0;
    const accuracy = session.keystrokes > 0 ? (session.correctKeystrokes / session.keystrokes) * 100 : 100;
    return { elapsed: elapsed, pps: pps, accuracy: accuracy };
  }

  function updatePracticeLive() {
    if (!session) return;
    const m = liveMetrics();
    const ppsEl = $('#live-pps');
    if (ppsEl) ppsEl.textContent = fmtPps(m.pps);
    const accEl = $('#live-acc');
    if (accEl) accEl.textContent = Math.round(m.accuracy) + '%';
    const timeEl = $('#live-time');
    if (timeEl) timeEl.textContent = fmtClock(m.elapsed);
    const pct = session.chars.length ? (session.index / session.chars.length) * 100 : 0;
    const fill = $('#practice-progress-fill');
    if (fill) fill.style.width = pct.toFixed(2) + '%';
    const bar = $('#practice-progress');
    if (bar) bar.setAttribute('aria-valuenow', String(Math.round(pct)));
    const errEl = $('#practice-errors');
    if (errEl) {
      errEl.textContent = session.errors + (session.errors === 1 ? ' error' : ' errores');
      errEl.classList.toggle('badge-error', session.errors > 0);
    }
    const modeEl = $('#practice-mode-badge');
    if (modeEl) {
      modeEl.textContent = session.strict ? 'Estricto' : 'Fluido';
      modeEl.title = session.strict
        ? 'El cursor no avanza hasta que pulses la tecla correcta.'
        : 'Puedes seguir escribiendo aunque falles; los errores se marcan en rojo.';
    }
    const pausePps = $('#pause-pps');
    if (pausePps) pausePps.textContent = fmtPps(m.pps);
    const pauseAcc = $('#pause-acc');
    if (pauseAcc) pauseAcc.textContent = Math.round(m.accuracy) + '%';
  }

  function startTimer() {
    session.started = true;
    session.startTime = performance.now();
    if (session.timerId) clearInterval(session.timerId);
    session.timerId = window.setInterval(updatePracticeLive, 200);
    updatePracticeLive();
  }

  function flashPanelError() {
    const panel = $('#typing-panel');
    if (!panel) return;
    panel.classList.remove('is-error');
    // Fuerza el reinicio de la animación
    void panel.offsetWidth;
    panel.classList.add('is-error');
    if (session) {
      if (session.errorFlashTimer) clearTimeout(session.errorFlashTimer);
      session.errorFlashTimer = window.setTimeout(() => panel.classList.remove('is-error'), 240);
    }
  }

  function feedText(text) {
    if (!session || session.paused || session.finished) return;
    for (const ch of Array.from(text)) {
      feedChar(ch);
      if (!session || session.finished) break;
    }
  }

  function feedChar(ch) {
    if (!session || session.paused || session.finished) return;
    skipIgnoredChars();
    if (session.index >= session.chars.length) return;

    // Si se ignoran los signos, teclearlos de más no penaliza
    if (session.options.ignorePunctuation && isPunct(ch)) return;

    const current = session.chars[session.index];
    if (!current) return;
    if (!session.started) startTimer();
    const isCorrect = normalizeForCompare(ch) === normalizeForCompare(current.ch);
    const from = session.index;
    session.keystrokes++;

    if (isCorrect) {
      session.correctKeystrokes++;
      session.correctCount++;
      current.typed = ch;
      current.status = 'correct';
      session.index++;
      skipIgnoredChars();
      soundKey();
      pulseKeyForChar(current.ch);
      repaintRange(from, session.index);
      updateKeyboardForCurrent();
      scrollCurrentIntoView();
      updatePracticeLive();
      if (session.index >= session.chars.length) { finishSession(); return; }
    } else {
      session.errors++;
      const label = displayChar(ch);
      session.keyErrors[label] = (session.keyErrors[label] || 0) + 1;
      soundError();
      flashPanelError();
      announce('Error. Se esperaba «' + displayChar(current.ch) + '».');
      if (session.strict) {
        const span = session.spans[session.index];
        if (span) {
          span.classList.add('is-wrong');
          window.setTimeout(() => { if (span) span.classList.remove('is-wrong'); }, 180);
        }
        updatePracticeLive();
      } else {
        current.typed = ch;
        current.status = 'error';
        session.index++;
        skipIgnoredChars();
        repaintRange(from, session.index);
        updateKeyboardForCurrent();
        scrollCurrentIntoView();
        updatePracticeLive();
        if (session.index >= session.chars.length) { finishSession(); return; }
      }
    }
  }

  function handleBackspace() {
    if (!session || session.paused || session.finished || !session.started) return;
    if (session.strict) {
      toast('En modo estricto el cursor no retrocede: pulsa la tecla correcta.', 'info', 1800);
      return;
    }
    if (session.index === 0) return;
    const oldIndex = session.index;
    let i = session.index - 1;
    while (i >= 0 && session.chars[i].status === 'skipped') i--;
    if (i < 0) return;
    const prev = session.chars[i];
    if (prev.status === 'correct') session.correctCount = Math.max(0, session.correctCount - 1);
    prev.status = 'pending';
    prev.typed = null;
    session.index = i;
    repaintRange(i, oldIndex);
    updateKeyboardForCurrent();
    scrollCurrentIntoView();
    updatePracticeLive();
  }

  function pauseSession(reason) {
    if (!session || session.finished || session.paused) return;
    session.paused = true;
    session.pausedAt = performance.now();
    lastPauseReason = reason || 'manual';
    const reasonEl = $('#pause-reason');
    if (reasonEl) {
      reasonEl.textContent = lastPauseReason === 'blur'
        ? 'La ventana perdió el foco y el cronómetro se ha detenido. Reanuda para seguir donde lo dejaste.'
        : lastPauseReason === 'visibility'
          ? 'La pestaña dejó de estar visible y el cronómetro se ha detenido. Reanuda cuando vuelvas.'
          : 'El cronómetro está detenido. Reanuda para seguir donde lo dejaste.';
    }
    const cb = $('#pause-strict');
    if (cb) cb.checked = session.strict;
    updatePracticeLive();
    const overlay = $('#pause-overlay');
    if (overlay) overlay.hidden = false;
    const panel = $('#typing-panel');
    if (panel) panel.classList.remove('is-focused');
    const hint = $('#typing-click-hint');
    if (hint) hint.hidden = true;
    announce('Sesión en pausa.');
    window.setTimeout(() => {
      const btn = $('#pause-resume');
      if (btn && overlay && !overlay.hidden) btn.focus();
    }, 30);
  }

  function resumeSession() {
    if (!session || !session.paused) return;
    if (session.started) session.totalPaused += performance.now() - session.pausedAt;
    session.paused = false;
    session.pausedAt = 0;
    const overlay = $('#pause-overlay');
    if (overlay) overlay.hidden = true;
    updatePracticeLive();
    focusTypingInput();
    announce('Sesión reanudada.');
  }

  function restartSession() {
    if (!session) return;
    const spec = lastSpec;
    if (!spec) return;
    startSession(spec);
    toast('Sesión reiniciada.', 'info', 1600);
  }

  function confirmExitSession() {
    if (!session) return Promise.resolve(true);
    if (!session.started) return Promise.resolve(true);
    return confirmDialog({
      title: '¿Salir de la práctica?',
      message: 'Perderás el avance de esta sesión y no se guardará en tus estadísticas.',
      confirmLabel: 'Salir',
      cancelLabel: 'Seguir practicando',
      danger: true
    });
  }

  function onGlobalKeyDown(e) {
    if (currentView !== 'practice' || !session || session.finished) return;
    if (anyDialogOpen()) { tabPressAt = 0; return; }
    if (e.key === 'Escape') {
      e.preventDefault();
      if (session.paused) resumeSession(); else pauseSession('manual');
      return;
    }
    if (session.paused) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Tab') {
      const cur = session.chars[session.index];
      if (cur && cur.ch === '\t') { e.preventDefault(); feedChar('\t'); return; }
      e.preventDefault();
      tabPressAt = performance.now();
      return;
    }
    if (e.key === 'Enter' && tabPressAt && (performance.now() - tabPressAt) < 1200) {
      e.preventDefault();
      tabPressAt = 0;
      restartSession();
      return;
    }
    if (e.key !== 'Enter') tabPressAt = 0;
    if (e.key === 'Backspace') {
      e.preventDefault();
      handleBackspace();
    }
  }

  function bindPracticeInput() {
    const input = $('#typing-input');
    if (!input) return;
    let composing = false;
    const consumeInputValue = () => {
      const val = input.value;
      input.value = '';
      if (currentView !== 'practice' || !session || session.paused || session.finished) return;
      if (val) feedText(val);
    };
    input.addEventListener('compositionstart', () => { composing = true; });
    input.addEventListener('compositionend', () => {
      composing = false;
      // En algunos navegadores el evento input posterior llega vacío; consumimos aquí el texto compuesto.
      consumeInputValue();
    });
    input.addEventListener('input', e => {
      if (composing || (e && e.isComposing)) return;
      consumeInputValue();
    });
    const stop = e => e.preventDefault();
    ['paste', 'cut', 'drop'].forEach(evt => input.addEventListener(evt, stop));
    input.addEventListener('focus', () => {
      const panel = $('#typing-panel');
      if (panel) panel.classList.add('is-focused');
      const hint = $('#typing-click-hint');
      if (hint) hint.hidden = true;
    });
    input.addEventListener('blur', e => {
      const panel = $('#typing-panel');
      if (panel) panel.classList.remove('is-focused');
      if (currentView !== 'practice' || !session || session.finished || session.paused) return;
      const hint = $('#typing-click-hint');
      const related = e.relatedTarget;
      if (related && related.closest && related.closest('#view-practice')) {
        if (hint) hint.hidden = false;
        return;
      }
      window.setTimeout(() => {
        if (currentView !== 'practice' || !session || session.finished || session.paused) return;
        const active = document.activeElement;
        if (active === input) return;
        if (active && active.closest && (active.closest('#view-practice') || active.closest('dialog[open]'))) return;
        if (active && active.tagName === 'DIALOG') return;
        pauseSession('blur');
      }, 0);
    });
    const panel = $('#typing-panel');
    if (panel) {
      panel.addEventListener('click', () => {
        if (currentView === 'practice' && session && !session.paused && !session.finished) focusTypingInput();
      });
    }
    document.addEventListener('keydown', onGlobalKeyDown);
    window.addEventListener('blur', () => {
      if (currentView === 'practice' && session && session.started && !session.paused && !session.finished) pauseSession('blur');
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && currentView === 'practice' && session && session.started && !session.paused && !session.finished) pauseSession('visibility');
    });
  }

  /* ═══════════════════════════════════════════════════════════
     7. FIN DE SESIÓN Y RESULTADOS
     ═══════════════════════════════════════════════════════════ */
  function finishSession() {
    if (!session || session.finished) return;
    const s = session;
    s.finished = true;
    s.finishTime = performance.now();
    if (s.timerId) { clearInterval(s.timerId); s.timerId = null; }
    if (s.errorFlashTimer) clearTimeout(s.errorFlashTimer);
    const panel = $('#typing-panel');
    if (panel) panel.classList.remove('is-error');

    const elapsed = Math.max(1, elapsedMs());
    const seconds = elapsed / 1000;
    const correct = s.correctCount;
    const pps = (correct / 5) / seconds;
    const wpm = pps * 60;
    const accuracy = s.keystrokes > 0 ? clamp((s.correctKeystrokes / s.keystrokes) * 100, 0, 100) : 100;
    const stars = computeStars(accuracy, pps);
    const passed = accuracy >= MIN_ACC;
    const now = new Date().toISOString();
    const freeBefore = isFreeUnlocked();
    let prevBest = null;
    let nextLessonId = null;
    let freeNextSpec = null;

    if (s.mode === 'lesson' && s.lessonId) {
      const before = state.lessons[s.lessonId];
      if (before) prevBest = { pps: before.bestPps, accuracy: before.bestAccuracy };
      const rec = before
        ? Object.assign({}, before)
        : { attempts: 0, bestPps: 0, bestWpm: 0, bestAccuracy: 0, stars: 0, passed: false, lastAt: null };
      rec.attempts += 1;
      rec.bestPps = Math.max(rec.bestPps || 0, pps);
      rec.bestWpm = rec.bestPps * 60;
      rec.bestAccuracy = Math.max(rec.bestAccuracy || 0, accuracy);
      rec.stars = Math.max(rec.stars || 0, stars);
      if (passed) rec.passed = true;
      rec.lastAt = now;
      state.lessons[s.lessonId] = rec;
      const idx = lessonIndex(s.lessonId);
      if (idx >= 0 && idx + 1 < LESSONS.length) nextLessonId = LESSONS[idx + 1].id;
    }

    if (s.mode === 'free' && s.textId) {
      const text = state.texts.find(t => t.id === s.textId);
      if (text) {
        const prog = text.progress || defaultProgress();
        if (prog.best) prevBest = { pps: prog.best.pps, accuracy: prog.best.accuracy };
        if (s.allChunks) {
          prog.allDone = true;
          prog.chunkIndex = 0;
          prog.chunkSize = s.chunkSize || prog.chunkSize || state.settings.chunkSize;
        } else {
          if (prog.completedChunks.indexOf(s.chunkIndex) < 0) prog.completedChunks.push(s.chunkIndex);
          prog.chunkSize = s.chunkSize || prog.chunkSize || state.settings.chunkSize;
          if (s.chunkIndex + 1 >= s.chunkCount) prog.chunkIndex = s.chunkCount;
          else if (prog.chunkIndex <= s.chunkIndex) prog.chunkIndex = s.chunkIndex + 1;
        }
        const b = prog.best || { pps: 0, accuracy: 0, stars: 0 };
        prog.best = {
          pps: Math.max(b.pps, pps),
          accuracy: Math.max(b.accuracy, accuracy),
          stars: Math.max(b.stars, stars)
        };
        prog.lastAt = now;
        text.progress = prog;
        if (!s.allChunks && s.chunkIndex + 1 < s.chunkCount) {
          const chunks = chunkText(text.content, s.chunkSize || state.settings.chunkSize);
          const nextText = chunks[s.chunkIndex + 1];
          if (nextText) {
            const nextLen = normalizeTargetText(nextText, s.options && s.options.tabsToSpaces).length;
            freeNextSpec = {
              mode: 'free', textId: text.id, textName: text.name, targetText: nextText,
              title: text.name,
              kicker: 'Textos libres · Fragmento ' + (s.chunkIndex + 2) + ' de ' + chunks.length,
              tip: 'Fragmento ' + (s.chunkIndex + 2) + ' de ' + chunks.length + ' · ' + nextLen + ' caracteres. Continúas donde lo dejaste.',
              strict: state.settings.strictMode, options: Object.assign({}, s.options),
              chunkIndex: s.chunkIndex + 1, chunkCount: chunks.length, chunkSize: s.chunkSize, allChunks: false
            };
          }
        }
      }
    }

    if (s.mode === 'drill') {
      state.sessions.forEach(rec => {
        if (rec.mode !== 'drill') return;
        if (!prevBest || rec.pps > prevBest.pps) prevBest = { pps: rec.pps, accuracy: rec.accuracy };
      });
    }

    const freeAfter = isFreeUnlocked();
    const newlyUnlockedFree = !freeBefore && freeAfter;
    if (newlyUnlockedFree) state.flags.freeUnlockedSeen = false;
    const defaultActivity = s.mode === 'free' ? 'Texto libre' : s.mode === 'drill' ? 'Repaso de fallos' : 'Lección';

    const record = {
      id: uid('s'), date: now, mode: s.mode, lessonId: s.lessonId, textId: s.textId,
      activity: s.title || defaultActivity,
      pps: pps, wpm: wpm, accuracy: accuracy, durationMs: elapsed, errors: s.errors,
      keystrokes: s.keystrokes, correctChars: correct, totalChars: s.chars.length,
      keyErrors: Object.assign({}, s.keyErrors), stars: stars, passed: passed,
      chunkIndex: s.chunkIndex, chunkCount: s.chunkCount, allChunks: s.mode === 'free' && !!s.allChunks
    };
    state.sessions.push(record);
    if (state.sessions.length > MAX_SESSIONS) state.sessions.splice(0, state.sessions.length - MAX_SESSIONS);
    saveState();
    soundSuccess();

    currentResults = {
      mode: s.mode, lessonId: s.lessonId, textId: s.textId, title: s.title,
      kicker: s.kicker, chunkIndex: s.chunkIndex, chunkCount: s.chunkCount, allChunks: s.allChunks,
      pps: pps, wpm: wpm, accuracy: accuracy, elapsed: elapsed, errors: s.errors,
      keystrokes: s.keystrokes, correct: correct, total: s.chars.length,
      keyErrors: record.keyErrors, stars: stars, passed: passed, prevBest: prevBest,
      hasPrevious: !!prevBest,
      nextLessonId: nextLessonId,
      newlyUnlockedFree: newlyUnlockedFree,
      freeNextSpec: freeNextSpec,
      freeNextAvailable: !!freeNextSpec
    };
    renderResults(currentResults);
    showView('results');
    scrollToTop();
    const titleEl = $('#results-title');
    if (titleEl) {
      titleEl.setAttribute('tabindex', '-1');
      try { titleEl.focus({ preventScroll: true }); } catch (err) { titleEl.focus(); }
    }
  }

  function renderResults(r) {
    const isFree = r.mode === 'free';
    const isDrill = r.mode === 'drill';
    const num = r.lessonId ? lessonIndex(r.lessonId) + 1 : 0;
    $('#results-kicker').textContent = isDrill
      ? (r.kicker || 'Repaso de fallos')
      : isFree
        ? 'Textos libres · ' + (r.allChunks ? 'Texto completo' : 'Fragmento ' + (r.chunkIndex + 1) + ' de ' + r.chunkCount)
        : 'Lección ' + String(num).padStart(2, '0') + ' · ' + (r.passed ? 'Completada' : 'No superada');

    let title;
    if (r.passed) title = r.stars === 3 ? '¡Excelente!' : r.stars === 2 ? '¡Muy bien!' : (isDrill ? '¡Buen repaso!' : isFree ? '¡Buen trabajo!' : 'Lección superada');
    else title = (isFree || isDrill) ? 'Sigue practicando' : 'Casi lo tienes';
    $('#results-title').textContent = title;

    const starsEl = $('#results-stars');
    starsEl.textContent = '';
    for (let i = 0; i < 3; i++) starsEl.append(el('span', { class: i < r.stars ? 'star-on' : 'star-off' }, i < r.stars ? '★' : '☆'));

    let msg;
    if (isDrill) {
      msg = r.passed
        ? 'Has completado el repaso con ' + fmtAcc(r.accuracy) + ' de precisión y ' + r.stars + ' de 3 estrellas. Vuelve a tus estadísticas para ver cómo evolucionan tus fallos.'
        : 'Has terminado el repaso con ' + fmtAcc(r.accuracy) + ' de precisión. Repítelo con calma: el objetivo es superar el ' + MIN_ACC + '% en las teclas que más te cuestan.';
    } else if (r.passed) {
      const doneWhat = isFree ? (r.allChunks ? 'el texto completo' : 'el fragmento') : 'la lección';
      msg = 'Has completado ' + doneWhat + ' con ' + fmtAcc(r.accuracy) + ' de precisión y ' + r.stars + ' de 3 estrellas.';
      if (!isFree && r.nextLessonId) msg += ' La siguiente lección ya está desbloqueada.';
      if (!isFree && !r.nextLessonId && isFreeUnlocked()) msg += ' Has terminado todo el plan: Textos libres te espera.';
      if (isFree && r.freeNextAvailable) msg += ' Puedes continuar con el siguiente fragmento.';
    } else {
      const pendingWhat = isFree ? (r.allChunks ? 'afianzar el texto' : 'afianzar el fragmento') : 'superar la lección y desbloquear la siguiente';
      msg = 'Has terminado con ' + fmtAcc(r.accuracy) + ' de precisión. Necesitas al menos ' + MIN_ACC + '% para sumar estrellas y ' + pendingWhat + '. ¡Repite e inténtalo de nuevo!';
    }
    $('#results-message').textContent = msg;

    $('#results-pps').textContent = fmtPps(r.pps);
    $('#results-ppm').textContent = Math.round(r.wpm) + ' PPM';

    $('#results-acc').textContent = fmtAcc(r.accuracy);
    $('#results-acc-note').textContent = r.accuracy >= 98 ? 'Precisión excelente' : r.accuracy >= MIN_ACC ? 'Por encima del ' + MIN_ACC + '%' : 'Mínimo exigido: ' + MIN_ACC + '%';

    $('#results-time').textContent = fmtClock(r.elapsed);
    $('#results-time-note').textContent = (r.elapsed / 1000).toFixed(1).replace('.', ',') + ' s · ' + fmtInt(r.correct) + ' caracteres correctos';

    $('#results-errors').textContent = String(r.errors);
    $('#results-errors-note').textContent = r.errors === 0 ? 'Sin errores. Impecable.' : 'de ' + fmtInt(r.keystrokes) + ' pulsaciones';

    const prevEl = $('#results-prev');
    const deltaEl = $('#results-delta');
    prevEl.textContent = '';
    deltaEl.textContent = '';
    deltaEl.classList.remove('is-record', 'is-fail');
    if (r.hasPrevious) {
      prevEl.textContent = fmtPps(r.prevBest.pps) + ' PPS · ' + fmtAcc(r.prevBest.accuracy);
      const dPps = r.pps - r.prevBest.pps;
      const dAcc = r.accuracy - r.prevBest.accuracy;
      const signP = (dPps >= 0 ? '+' : '−') + fmtPps(Math.abs(dPps));
      const signA = (dAcc >= 0 ? '+' : '−') + Math.abs(dAcc).toFixed(1).replace('.', ',') + ' pts';
      if (dPps > 0.0005) {
        deltaEl.textContent = '¡Nuevo récord! ' + signP + ' PPS · ' + signA + ' precisión';
        deltaEl.classList.add('is-record');
      } else {
        deltaEl.textContent = signP + ' PPS · ' + signA + ' precisión';
        if (dPps < -0.0005) deltaEl.classList.add('is-fail');
      }
    } else {
      prevEl.textContent = 'Sin marca previa';
      deltaEl.textContent = 'Primera marca registrada';
      deltaEl.classList.add('is-record');
    }

    const keysEl = $('#results-keys');
    keysEl.textContent = '';
    const entries = Object.keys(r.keyErrors)
      .map(k => [k, r.keyErrors[k]])
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
    if (!entries.length) {
      keysEl.append(el('span', { class: 'key-chips-empty' }, 'Sin errores. Precisión impecable.'));
    } else {
      entries.forEach(pair => {
        const label = pair[0];
        const count = pair[1];
        keysEl.append(el('span', { class: 'key-chip' + (label === 'espacio' ? ' is-space' : '') },
          el('b', null, label === 'espacio' ? 'espacio' : label),
          el('small', null, '×' + count)
        ));
      });
    }

    $('#results-unlock').hidden = !r.newlyUnlockedFree;

    const nextBtn = $('#results-next');
    nextBtn.textContent = '';
    nextBtn.disabled = false;
    nextBtn.className = 'btn btn-primary';
    nextBtn.removeAttribute('title');
    let nextLabel = '';
    let nextIcon = 'chevron-right';
    if (isDrill) {
      nextLabel = 'Volver a estadísticas';
      nextIcon = 'chart';
    } else if (!isFree) {
      if (r.passed && r.nextLessonId) {
        nextLabel = 'Siguiente lección';
      } else if (!r.nextLessonId && isFreeUnlocked()) {
        nextLabel = 'Ir a Textos libres';
        nextIcon = 'sparkles';
      } else {
        nextLabel = 'Siguiente lección';
        nextBtn.disabled = true;
        nextBtn.title = 'Necesitas al menos ' + MIN_ACC + '% de precisión para desbloquearla';
      }
    } else {
      if (r.freeNextAvailable) {
        nextLabel = 'Siguiente fragmento';
      } else {
        nextLabel = 'Volver a la biblioteca';
        nextBtn.className = 'btn btn-primary';
        nextIcon = 'book';
      }
    }
    nextBtn.append(document.createTextNode(nextLabel), iconEl(nextIcon));
    const menuBtn = $('#results-menu');
    menuBtn.textContent = isDrill ? 'Volver al inicio' : isFree ? 'Volver a la biblioteca' : 'Volver al menú';
    menuBtn.hidden = isFree && !r.freeNextAvailable;
  }

  function onResultsRepeat() {
    if (!lastSpec) return;
    startSession(lastSpec);
  }
  function onResultsNext() {
    const r = currentResults;
    if (!r) return;
    if (r.mode === 'drill') {
      navigate('stats');
      return;
    }
    if (r.mode === 'lesson') {
      if (r.nextLessonId && (r.passed || isFreeUnlocked())) startLesson(r.nextLessonId);
      else if (!r.nextLessonId && isFreeUnlocked()) navigate('free');
      return;
    }
    if (r.freeNextAvailable && r.freeNextSpec) startSession(r.freeNextSpec);
    else navigate('free');
  }
  function onResultsMenu() {
    navigate(currentResults && currentResults.mode === 'free' ? 'free' : 'home');
  }

  /* ═══════════════════════════════════════════════════════════
     8. TEXTOS LIBRES Y BIBLIOTECA LOCAL
     ═══════════════════════════════════════════════════════════ */
  function countWords(text) {
    const t = String(text || '').trim();
    return t ? t.split(/\s+/).length : 0;
  }

  /* Divide un texto largo en fragmentos legibles (párrafo > frase > palabra) */
  function chunkText(text, maxLen) {
    const clean = normalizeNewlines(text).replace(/^\s+|\s+$/g, '');
    const size = Math.max(100, Number(maxLen) || 500);
    if (!clean) return [];
    if (clean.length <= size) return [clean];
    const chunks = [];
    let i = 0;
    const boundaries = ['\n\n', '. ', '? ', '! ', '; ', ': ', ', ', '\n', ' '];
    while (i < clean.length) {
      let end = Math.min(i + size, clean.length);
      if (end < clean.length) {
        const windowText = clean.slice(i, end);
        const minCut = Math.floor(windowText.length * 0.45);
        let cut = -1;
        for (const b of boundaries) {
          const pos = windowText.lastIndexOf(b);
          if (pos >= minCut) { cut = pos + b.length; break; }
        }
        if (cut > 0) end = i + cut;
      }
      const piece = clean.slice(i, end).trim();
      if (piece) chunks.push(piece);
      i = end;
      while (i < clean.length && /\s/.test(clean[i])) i++;
    }
    return chunks;
  }

  function textProgressInfo(text) {
    const prog = text.progress || defaultProgress();
    const size = prog.chunkSize || state.settings.chunkSize;
    const chunks = chunkText(text.content, size);
    const total = Math.max(1, chunks.length);
    let completed = 0;
    const seen = {};
    (prog.completedChunks || []).forEach(n => { if (n >= 0 && n < total && !seen[n]) { seen[n] = true; completed++; } });
    const done = prog.allDone || completed >= total;
    const pct = done ? 100 : Math.round((completed / total) * 100);
    const nextChunk = done ? 0 : nextPendingChunk(seen, total, prog.chunkIndex);
    let label;
    if (done) label = 'Completado · puedes repetirlo cuando quieras';
    else if (completed > 0 || (prog.chunkIndex || 0) > 0) label = 'Continúa en el fragmento ' + (nextChunk + 1) + ' de ' + total;
    else label = total === 1 ? '1 fragmento · sin empezar' : total + ' fragmentos · sin empezar';
    return { total: total, completed: completed, done: done, pct: pct, nextChunk: nextChunk, label: label, chunks: chunks, size: size };
  }

  function renderFree() {
    const unlocked = isFreeUnlocked();
    const lockedEl = $('#free-locked');
    const contentEl = $('#free-content');
    if (lockedEl) lockedEl.hidden = unlocked;
    if (contentEl) contentEl.hidden = !unlocked;
    const navLock = $('#nav-free-lock');
    if (navLock) navLock.classList.toggle('is-unlocked', unlocked);
    const ledeEl = $('#free-lede');
    if (ledeEl) {
      ledeEl.textContent = unlocked
        ? 'Carga cualquier texto o código, guárdalo en tu biblioteca local y practica por fragmentos. Elige el fragmento, retoma donde lo dejaste y compara tus marcas.'
        : 'Carga cualquier texto o código, guárdalo en tu biblioteca local y practica por fragmentos. Se desbloquea al completar las 35 lecciones del plan.';
    }
    if (!unlocked) {
      const done = getCompletedCount();
      const remaining = Math.max(0, LESSONS.length - done);
      const countEl = $('#free-locked-count');
      if (countEl) countEl.textContent = String(remaining);
      const pct = LESSONS.length ? Math.round((done / LESSONS.length) * 100) : 0;
      const fill = $('#free-locked-fill');
      if (fill) fill.style.width = pct + '%';
      const bar = $('#free-locked-bar');
      if (bar) bar.setAttribute('aria-valuenow', String(pct));
      return;
    }
    renderLibrary();
    updateFreeCount();
  }

  function renderLibrary() {
    const list = $('#library-list');
    if (!list) return;
    list.textContent = '';
    const badge = $('#library-count');
    if (badge) badge.textContent = String(state.texts.length);
    if (!state.texts.length) {
      list.append(el('li', { class: 'library-empty' },
        el('strong', null, 'Tu biblioteca está vacía'),
        'Pega un texto o sube un archivo y pulsa «Guardar en biblioteca».'
      ));
      return;
    }
    const sorted = state.texts.slice().sort((a, b) => {
      const ta = a.progress && a.progress.lastAt ? Date.parse(a.progress.lastAt) : 0;
      const tb = b.progress && b.progress.lastAt ? Date.parse(b.progress.lastAt) : 0;
      return (tb - ta) || (Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
    });
    sorted.forEach(text => {
      const info = textProgressInfo(text);
      const tags = el('div', { class: 'library-item-tags' });
      if (text.sample) tags.append(el('span', { class: 'badge badge-accent-soft' }, 'Ejemplo'));
      if (info.done) tags.append(el('span', { class: 'badge badge-ok' }, 'Hecho'));

      const practiceBtn = el('button', { type: 'button', class: 'btn btn-secondary btn-sm', 'data-action': 'practice' }, iconEl('play'), info.done ? 'Repetir' : (info.completed > 0 || (text.progress && text.progress.chunkIndex > 0) ? 'Continuar' : 'Practicar'));
      practiceBtn.addEventListener('click', () => openSessionDialog(text));
      const editBtn = el('button', { type: 'button', class: 'btn btn-ghost btn-sm', 'data-action': 'edit', 'aria-label': 'Editar «' + text.name + '»' }, iconEl('edit'), 'Editar');
      editBtn.addEventListener('click', () => loadTextIntoEditor(text));
      const deleteBtn = el('button', { type: 'button', class: 'btn btn-ghost btn-sm lib-delete', 'data-action': 'delete', 'aria-label': 'Borrar «' + text.name + '»' }, iconEl('trash'), 'Borrar');
      deleteBtn.addEventListener('click', () => deleteLibraryText(text.id));

      const item = el('li', { class: 'library-item', 'data-id': text.id },
        el('div', { class: 'library-item-head' },
          el('span', { class: 'library-item-name' }, text.name),
          tags
        ),
        el('p', { class: 'library-item-meta' }, fmtInt(text.content.length) + ' caracteres · ' + fmtInt(countWords(text.content)) + ' palabras · ' + info.label),
        el('div', { class: 'library-item-progress', 'aria-hidden': 'true' }, el('span', { style: 'width:' + info.pct + '%' })),
        el('div', { class: 'library-item-actions' }, practiceBtn, editBtn, deleteBtn)
      );
      list.append(item);
    });
  }

  async function deleteLibraryText(id) {
    const text = state.texts.find(t => t.id === id);
    if (!text) return;
    const ok = await confirmDialog({
      title: '¿Borrar «' + text.name + '»?',
      message: 'Se eliminará el texto y su progreso de práctica. Esta acción no se puede deshacer.',
      confirmLabel: 'Borrar texto',
      danger: true
    });
    if (!ok) return;
    state.texts = state.texts.filter(t => t.id !== id);
    if (freeEditingId === id) clearFreeEditor();
    saveState();
    renderLibrary();
    toast('Texto borrado de la biblioteca.', 'info');
  }

  function updateFreeCount() {
    const area = $('#free-text');
    const out = $('#free-count');
    if (!area || !out) return;
    const text = area.value;
    out.textContent = fmtInt(text.length) + ' caracteres · ' + fmtInt(countWords(text)) + ' palabras';
  }

  function setEditMode(id) {
    freeEditingId = id || null;
    const editing = !!freeEditingId;
    const title = $('#editor-title');
    if (title) title.textContent = editing ? 'Editar texto' : 'Cargar un texto';
    const subtitle = $('#editor-subtitle');
    if (subtitle) subtitle.textContent = editing ? 'Modifica el nombre o el contenido y guarda los cambios.' : 'Pega, sube o enlaza un texto para practicarlo.';
    const cancel = $('#editor-cancel');
    if (cancel) cancel.hidden = !editing;
    const save = $('#free-save');
    if (save) save.textContent = editing ? 'Actualizar texto' : 'Guardar en biblioteca';
    const note = $('#free-edit-note');
    if (note) {
      note.hidden = !editing;
      note.textContent = editing ? 'Editando un texto guardado' : '';
    }
  }

  function activateSourceTab(source) {
    const tabs = $$('.source-tab');
    tabs.forEach(tab => {
      const active = tab.dataset.source === source;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.tabIndex = active ? 0 : -1;
      const panel = document.getElementById('source-' + tab.dataset.source);
      if (panel) panel.hidden = !active;
    });
  }

  function clearFreeEditor() {
    const text = $('#free-text'); if (text) text.value = '';
    const name = $('#free-name'); if (name) name.value = '';
    const file = $('#free-file'); if (file) file.value = '';
    const url = $('#free-url'); if (url) url.value = '';
    const fileStatus = $('#file-status'); if (fileStatus) fileStatus.textContent = '';
    setUrlStatus('', '');
    activateSourceTab('paste');
    setEditMode(null);
    updateFreeCount();
  }

  function loadTextIntoEditor(text) {
    const textArea = $('#free-text');
    const name = $('#free-name');
    if (!textArea || !name) return;
    textArea.value = text.content;
    name.value = text.name;
    activateSourceTab('paste');
    setEditMode(text.id);
    updateFreeCount();
    const editor = $('#editor-title');
    if (editor) {
      try { editor.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (err) { editor.scrollIntoView(); }
    }
    textArea.focus({ preventScroll: true });
  }

  function deriveNameFromUrl(urlObj) {
    let last = '';
    try { last = decodeURIComponent(urlObj.pathname.split('/').filter(Boolean).pop() || ''); } catch (err) { last = ''; }
    last = last.replace(/\.[a-z0-9]{1,6}$/i, '').replace(/[_-]+/g, ' ').trim();
    return (last || urlObj.hostname.replace(/^www\./, '')).slice(0, 80);
  }

  function setUrlStatus(message, kind) {
    const node = $('#url-status');
    if (!node) return;
    node.textContent = message || '';
    node.classList.remove('is-error', 'is-ok', 'is-loading');
    if (kind) node.classList.add('is-' + kind);
  }

  function editorValues() {
    return {
      name: $('#free-name').value.trim() || 'Texto sin título',
      content: $('#free-text').value
    };
  }

  function validateEditor() {
    const v = editorValues();
    if (!v.content.trim()) { toast('Escribe, pega o carga un texto primero.', 'error'); return null; }
    if (v.content.length > MAX_TEXT_CHARS) { toast('El texto supera los ' + fmtInt(MAX_TEXT_CHARS) + ' caracteres permitidos.', 'error', 4500); return null; }
    return v;
  }

  /* Guarda lo que hay en el editor en la biblioteca (crea o actualiza) */
  function upsertEditorToLibrary() {
    const v = validateEditor();
    if (!v) return null;
    const now = new Date().toISOString();
    if (freeEditingId) {
      const text = state.texts.find(t => t.id === freeEditingId);
      if (text) {
        const changed = text.content !== v.content;
        text.name = v.name.slice(0, 80);
        text.content = v.content;
        text.updatedAt = now;
        text.sample = false;
        if (changed) {
          text.progress = defaultProgress();
          toast('Contenido actualizado: el progreso de este texto se reinició.', 'info', 4200);
        }
        saveState();
        renderLibrary();
        return text;
      }
      setEditMode(null);
    }
    const text = {
      id: uid('t'), name: v.name.slice(0, 80), content: v.content, sample: false,
      createdAt: now, updatedAt: now, progress: defaultProgress()
    };
    state.texts.push(text);
    saveState();
    setEditMode(text.id);
    renderLibrary();
    return text;
  }

  function handleFreeSave() {
    const text = upsertEditorToLibrary();
    if (!text) return;
    toast('«' + text.name + '» guardado en tu biblioteca.', 'success');
    soundClick();
    clearFreeEditor();
  }

  function handleFreePracticeClick() {
    const text = upsertEditorToLibrary();
    if (!text) return;
    openSessionDialog(text);
  }

  function normalizeNewlines(text) {
    return String(text == null ? '' : text).replace(/\r\n?/g, '\n').replace(/^\uFEFF/, '');
  }

  function parseChunkSize(value) {
    const n = Number(value);
    return CHUNK_SIZES.indexOf(n) >= 0 ? n : state.settings.chunkSize;
  }

  function setSelectOptions(select, options, selectedValue) {
    if (!select) return;
    select.textContent = '';
    options.forEach(opt => {
      select.append(el('option', { value: String(opt.value) }, opt.label));
    });
    const values = options.map(o => String(o.value));
    select.value = values.indexOf(String(selectedValue)) >= 0 ? String(selectedValue) : (values[0] || '');
  }

  /* Rellena el select de fragmentos según el tamaño elegido */
  function refreshSessionChunkSelect(text, preferredChunk) {
    const sizeSel = $('#session-size');
    const chunkSel = $('#session-chunk');
    if (!sizeSel || !chunkSel) return;
    const size = parseChunkSize(sizeSel.value);
    const chunks = chunkText(text.content, size);
    const total = Math.max(1, chunks.length);
    const prog = text.progress || defaultProgress();
    const doneMap = {};
    (prog.completedChunks || []).forEach(n => { doneMap[n] = true; });
    let allDone = prog.allDone;
    for (let i = 0; i < total; i++) if (!doneMap[i]) allDone = false;
    const options = [];
    for (let i = 0; i < total; i++) {
      let label = 'Fragmento ' + (i + 1) + ' de ' + total;
      if (doneMap[i]) label += ' · hecho';
      options.push({ value: i, label: label });
    }
    if (total > 1 && total <= 12) {
      options.unshift({ value: 'all', label: 'Texto completo · ' + total + ' fragmentos' });
    }
    const preferred = preferredChunk != null ? preferredChunk :
      (allDone ? 0 : nextPendingChunk(doneMap, total, prog.chunkIndex));
    setSelectOptions(chunkSel, options, preferred);
    updateSessionDialogInfo(text);
  }

  function readSessionDialogChoices() {
    const chunkSel = $('#session-chunk');
    const sizeSel = $('#session-size');
    const rawChunk = chunkSel ? chunkSel.value : '0';
    return {
      chunkValue: rawChunk === 'all' ? 'all' : Math.max(0, Math.round(num(Number(rawChunk), 0))),
      size: parseChunkSize(sizeSel ? sizeSel.value : state.settings.chunkSize),
      ignoreCase: !!($('#session-ignore-case') && $('#session-ignore-case').checked),
      ignoreAccents: !!($('#session-ignore-accents') && $('#session-ignore-accents').checked),
      ignorePunctuation: !!($('#session-ignore-punct') && $('#session-ignore-punct').checked),
      tabsToSpaces: !!($('#session-tabs') && $('#session-tabs').checked)
    };
  }

  function updateSessionDialogInfo(text) {
    const info = $('#session-info');
    if (!info || !text) return;
    const choices = readSessionDialogChoices();
    const chunks = chunkText(text.content, choices.size);
    const total = Math.max(1, chunks.length);
    const words = countWords(text.content);
    const subtitle = $('#session-subtitle');
    if (subtitle) {
      subtitle.textContent = fmtInt(text.content.length) + ' caracteres · ' + fmtInt(words) + ' palabras · ' +
        total + (total === 1 ? ' fragmento.' : ' fragmentos de hasta ' + choices.size + ' caracteres.');
    }
    let chars;
    if (choices.chunkValue === 'all') chars = normalizeTargetText(text.content, choices.tabsToSpaces).length;
    else chars = normalizeTargetText(chunks[choices.chunkValue] || '', choices.tabsToSpaces).length;
    const opts = [];
    if (choices.ignoreCase) opts.push('sin distinguir mayúsculas');
    if (choices.ignoreAccents) opts.push('sin tildes');
    if (choices.ignorePunctuation) opts.push('sin signos');
    if (choices.tabsToSpaces) opts.push('tabulaciones como espacios');
    info.textContent = fmtInt(chars) + ' caracteres en esta sesión · ' + fmtInt(words) + ' palabras en el texto · ' +
      total + (total === 1 ? ' fragmento' : ' fragmentos') + '. Comparación: ' + (opts.length ? opts.join(', ') : 'exacta') + '.';
  }

  function openSessionDialog(text) {
    const dlg = $('#session-dialog');
    if (!dlg || !text) return;
    sessionDialogCtx = { textId: text.id, handler: null };

    const sizeSel = $('#session-size');
    const prog = text.progress || defaultProgress();
    if (sizeSel) sizeSel.value = String(prog.chunkSize || state.settings.chunkSize);

    const cbCase = $('#session-ignore-case');
    const cbAcc = $('#session-ignore-accents');
    const cbPunct = $('#session-ignore-punct');
    const cbTabs = $('#session-tabs');
    if (cbCase) cbCase.checked = !!state.settings.ignoreCase;
    if (cbAcc) cbAcc.checked = !!state.settings.ignoreAccents;
    if (cbPunct) cbPunct.checked = !!state.settings.ignorePunctuation;
    if (cbTabs) cbTabs.checked = state.settings.tabsToSpaces !== false;

    $('#session-title').textContent = text.name;
    refreshSessionChunkSelect(text, undefined);

    const chunkSel = $('#session-chunk');
    const onSizeChange = () => {
      const keepAll = chunkSel && chunkSel.value === 'all' ? 'all' : undefined;
      refreshSessionChunkSelect(text, keepAll);
    };
    const onChunkChange = () => updateSessionDialogInfo(text);
    if (sizeSel) sizeSel.addEventListener('change', onSizeChange);
    if (chunkSel) chunkSel.addEventListener('change', onChunkChange);
    const optChecks = $$('#session-dialog .check input');
    optChecks.forEach(cb => cb.addEventListener('change', onChunkChange));

    const cleanup = () => {
      if (sizeSel) sizeSel.removeEventListener('change', onSizeChange);
      if (chunkSel) chunkSel.removeEventListener('change', onChunkChange);
      optChecks.forEach(cb => cb.removeEventListener('change', onChunkChange));
      dlg.removeEventListener('close', onClose);
    };
    const onClose = () => {
      cleanup();
      const ok = dlg.returnValue === 'ok';
      sessionDialogCtx = null;
      if (!ok) return;
      const fresh = state.texts.find(t => t.id === text.id);
      if (!fresh) return;
      const choices = readSessionDialogChoices();
      const currentChunks = chunkText(fresh.content, choices.size);
      const count = Math.max(1, currentChunks.length);
      let targetText;
      let chunkIndex = 0;
      let allChunks = false;
      let kicker;
      if (choices.chunkValue === 'all' && count > 1) {
        targetText = fresh.content;
        allChunks = true;
        kicker = 'Textos libres · Texto completo';
      } else {
        chunkIndex = clamp(choices.chunkValue === 'all' ? 0 : choices.chunkValue, 0, count - 1);
        targetText = currentChunks[chunkIndex];
        kicker = 'Textos libres · Fragmento ' + (chunkIndex + 1) + ' de ' + count;
      }
      const targetLen = normalizeTargetText(targetText, choices.tabsToSpaces).length;
      startSession({
        mode: 'free',
        textId: fresh.id,
        textName: fresh.name,
        targetText: targetText,
        title: fresh.name,
        kicker: kicker,
        tip: (allChunks ? 'Texto completo en ' + count + ' fragmentos' : 'Fragmento ' + (chunkIndex + 1) + ' de ' + count) +
          ' · ' + targetLen + ' caracteres. El cronómetro empieza con la primera tecla.',
        strict: state.settings.strictMode,
        options: {
          ignoreCase: choices.ignoreCase,
          ignoreAccents: choices.ignoreAccents,
          ignorePunctuation: choices.ignorePunctuation,
          tabsToSpaces: choices.tabsToSpaces
        },
        chunkIndex: chunkIndex,
        chunkCount: count,
        chunkSize: choices.size,
        allChunks: allChunks
      });
      if (currentView === 'practice') {
        clearFreeEditor();
        renderLibrary();
      }
    };
    dlg.addEventListener('close', onClose);
    if (typeof dlg.showModal === 'function') {
      dlg.returnValue = 'cancel';
      dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
    window.setTimeout(() => {
      if (chunkSel && typeof chunkSel.focus === 'function') chunkSel.focus();
    }, 30);
  }

  function setFileStatus(message, kind) {
    const node = $('#file-status');
    if (!node) return;
    node.textContent = message || '';
    node.classList.remove('is-error', 'is-ok');
    if (kind) node.classList.add('is-' + kind);
  }

  function extensionOf(name) {
    const m = /\.([a-z0-9]+)$/i.exec(String(name || ''));
    return m ? m[1].toLowerCase() : '';
  }

  function baseNameOf(fileName) {
    return String(fileName || '').replace(/\.[a-z0-9]{1,8}$/i, '').replace(/[_]+/g, ' ').trim().slice(0, 80);
  }

  function looksBinary(text) {
    if (text.indexOf('\u0000') >= 0) return true;
    const sample = text.slice(0, 4000);
    let control = 0;
    for (let i = 0; i < sample.length; i++) {
      const code = sample.charCodeAt(i);
      if (code < 9 || (code > 13 && code < 32 && code !== 27)) control++;
    }
    return control > sample.length * 0.02;
  }

  function loadTextIntoFreeEditor(name, content, notice, kind) {
    const area = $('#free-text');
    const nameInput = $('#free-name');
    if (!area) return;
    area.value = content;
    if (nameInput) nameInput.value = (name || '').slice(0, 80);
    setEditMode(null);
    updateFreeCount();
    if (notice) {
      if (kind === 'file') setFileStatus(notice, 'is-ok');
      else if (kind === 'url') setUrlStatus(notice, 'ok');
      else toast(notice, 'success');
    }
    try { area.focus({ preventScroll: true }); } catch (err) { area.focus(); }
  }

  async function handleFreeFile(file) {
    if (!file) return;
    const ext = extensionOf(file.name);
    const mimeOk = /^text\//.test(file.type || '') || /json|xml|javascript|x-sh|yaml/.test(file.type || '');
    if (FREE_EXTENSIONS.indexOf(ext) < 0 && !mimeOk) {
      setFileStatus('Formato no admitido (.' + (ext || '?') + '). Usa .txt, .md o un archivo de código fuente.', 'is-error');
      return;
    }
    if (file.size > MAX_TEXT_CHARS) {
      setFileStatus('El archivo pesa ' + Math.round(file.size / 1024) + ' KB y el máximo es 300 KB.', 'is-error');
      return;
    }
    setFileStatus('Leyendo «' + file.name + '»…', '');
    try {
      let raw;
      if (typeof file.text === 'function') raw = await file.text();
      else {
        raw = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result || ''));
          reader.onerror = () => reject(new Error('lectura'));
          reader.readAsText(file);
        });
      }
      if (looksBinary(raw)) {
        setFileStatus('«' + file.name + '» parece un archivo binario, no un texto legible.', 'is-error');
        return;
      }
      const content = normalizeNewlines(raw);
      if (!content.trim()) {
        setFileStatus('El archivo está vacío.', 'is-error');
        return;
      }
      if (content.length > MAX_TEXT_CHARS) {
        setFileStatus('El texto supera los ' + fmtInt(MAX_TEXT_CHARS) + ' caracteres permitidos.', 'is-error');
        return;
      }
      activateSourceTab('paste');
      loadTextIntoFreeEditor(baseNameOf(file.name) || 'Archivo', content,
        'Archivo cargado: ' + file.name + ' (' + fmtInt(content.length) + ' caracteres).', 'file');
    } catch (err) {
      setFileStatus('No se pudo leer el archivo. Prueba a copiar su contenido y pegarlo.', 'is-error');
    }
  }

  function htmlToPlainText(html) {
    try {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      ['script', 'style', 'noscript', 'svg', 'template', 'iframe', 'nav', 'header', 'footer', 'form', 'aside'].forEach(tag => {
        doc.querySelectorAll(tag).forEach(n => n.remove());
      });
      const main = doc.querySelector('main') || doc.querySelector('article') || doc.body;
      if (!main) return '';
      const BLOCKS = /^(ADDRESS|ARTICLE|ASIDE|BLOCKQUOTE|DD|DIV|DL|DT|FIELDSET|FIGCAPTION|FIGURE|H1|H2|H3|H4|H5|H6|HR|LI|MAIN|OL|P|PRE|SECTION|TABLE|TBODY|TD|TFOOT|TH|THEAD|TR|UL)$/;
      let out = '';
      const lineBreak = () => { if (out && out.charAt(out.length - 1) !== '\n') out += '\n'; };
      const walk = node => {
        if (node.nodeType === 3) {
          const text = node.nodeValue.replace(/\s+/g, ' ');
          if (text.trim()) out += text;
          else if (text && out && !/[ \n]$/.test(out)) out += ' ';
          return;
        }
        if (node.nodeType !== 1) return;
        if (node.tagName === 'BR') { out += '\n'; return; }
        const isBlock = BLOCKS.test(node.tagName);
        if (isBlock) lineBreak();
        Array.from(node.childNodes).forEach(walk);
        if (isBlock) lineBreak();
      };
      walk(main);
      return normalizeNewlines(out.split('\n').map(line => line.replace(/[ \t]+/g, ' ').trim()).join('\n'))
        .replace(/\n{3,}/g, '\n\n').trim();
    } catch (err) {
      return '';
    }
  }

  function setUrlStatusWithFallback(message) {
    const node = $('#url-status');
    if (!node) return;
    setUrlStatus(message, 'error');
    const btn = el('button', { type: 'button', class: 'btn btn-ghost btn-sm', style: 'display:inline-flex;margin-top:6px;' }, 'Pegar el texto manualmente');
    btn.addEventListener('click', () => {
      activateSourceTab('paste');
      const area = $('#free-text');
      if (area) area.focus();
    });
    node.append(' ', btn);
  }

  async function handleFreeUrlLoad() {
    const input = $('#free-url');
    const rawUrl = input ? input.value.trim() : '';
    if (!rawUrl) {
      setUrlStatus('Escribe una dirección URL primero.', 'error');
      if (input) input.focus();
      return;
    }
    let urlObj;
    try { urlObj = new URL(rawUrl); } catch (err) { urlObj = null; }
    if (!urlObj || (urlObj.protocol !== 'http:' && urlObj.protocol !== 'https:')) {
      setUrlStatus('La dirección no es válida. Debe empezar por http:// o https://.', 'error');
      return;
    }
    const loadBtn = $('#free-url-load');
    if (loadBtn) loadBtn.disabled = true;
    setUrlStatus('Cargando ' + urlObj.hostname + '…', 'loading');
    const controller = new AbortController();
    const timer = window.setTimeout(() => { try { controller.abort(); } catch (err) {} }, 15000);
    try {
      const res = await fetch(urlObj.href, { signal: controller.signal, redirect: 'follow', headers: { 'Accept': 'text/plain, text/markdown, text/html, application/json, */*;q=0.5' } });
      window.clearTimeout(timer);
      if (!res.ok) {
        setUrlStatusWithFallback('El servidor respondió con un error HTTP ' + res.status + '. Comprueba que la URL es pública y correcta, o copia el texto y pégalo.');
        return;
      }
      const type = (res.headers.get('content-type') || '').toLowerCase();
      if (/^(image|audio|video|font)\//.test(type) || /pdf|zip|octet-stream/.test(type)) {
        setUrlStatusWithFallback('La URL devuelve un archivo no textual (' + type.split(';')[0] + '). Usa una página de texto plano, raw o Markdown.');
        return;
      }
      const lengthHeader = Number(res.headers.get('content-length') || 0);
      if (lengthHeader > MAX_TEXT_CHARS * 2) {
        setUrlStatusWithFallback('El recurso es demasiado grande (más de 300 KB de texto). Elige una URL más corta.');
        return;
      }
      const raw = await res.text();
      if (raw.length > MAX_TEXT_CHARS * 2) {
        setUrlStatusWithFallback('El texto descargado supera el tamaño máximo permitido (300 KB).');
        return;
      }
      const isHtml = /text\/html|application\/xhtml/.test(type) || /^\s*<!doctype html/i.test(raw) || /^\s*<html[\s>]/i.test(raw);
      const content = normalizeNewlines(isHtml ? htmlToPlainText(raw) : raw);
      if (!content.trim()) {
        setUrlStatusWithFallback('No se encontró texto legible en esa dirección. Prueba con otra URL o pega el contenido.');
        return;
      }
      if (content.length > MAX_TEXT_CHARS) {
        setUrlStatusWithFallback('El texto supera los ' + fmtInt(MAX_TEXT_CHARS) + ' caracteres permitidos.');
        return;
      }
      const nameInput = $('#free-name');
      const fallbackName = deriveNameFromUrl(urlObj);
      if (nameInput) nameInput.value = fallbackName;
      activateSourceTab('paste');
      loadTextIntoFreeEditor(fallbackName, content,
        'Cargado desde ' + urlObj.hostname + ' (' + fmtInt(content.length) + ' caracteres' + (isHtml ? ', texto extraído del HTML' : '') + ').', 'url');
      toast('Texto cargado desde la URL. Revísalo y pulsa «Practicar».', 'success');
    } catch (err) {
      window.clearTimeout(timer);
      if (err && err.name === 'AbortError') {
        setUrlStatusWithFallback('La carga tardó demasiado (15 s) y se canceló. Revisa tu conexión o copia el texto y pégalo en la pestaña «Pegar».');
      } else {
        // TypeError de fetch: red caída o bloqueo CORS del servidor remoto
        setUrlStatusWithFallback('No se pudo leer la URL desde el navegador: el sitio puede estar caído o bloquear peticiones externas (CORS). Copia el texto y pégalo en la pestaña «Pegar».');
      }
    } finally {
      if (loadBtn) loadBtn.disabled = false;
    }
  }

  function bindFree() {
    const tabs = $$('.source-tab');
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activateSourceTab(tab.dataset.source));
      tab.addEventListener('keydown', e => {
        let next = -1;
        if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next >= 0) {
          e.preventDefault();
          activateSourceTab(tabs[next].dataset.source);
          tabs[next].focus();
        }
      });
    });

    const area = $('#free-text');
    if (area) {
      area.addEventListener('input', updateFreeCount);
      area.addEventListener('keydown', e => {
        // Permitir Tab dentro del área de texto para pegar código con tabulaciones
        if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey) {
          e.preventDefault();
          const start = area.selectionStart;
          const end = area.selectionEnd;
          area.value = area.value.slice(0, start) + '\t' + area.value.slice(end);
          area.selectionStart = area.selectionEnd = start + 1;
          updateFreeCount();
        }
      });
    }

    const saveBtn = $('#free-save');
    if (saveBtn) saveBtn.addEventListener('click', handleFreeSave);
    const practiceBtn = $('#free-practice');
    if (practiceBtn) practiceBtn.addEventListener('click', handleFreePracticeClick);
    const cancelBtn = $('#editor-cancel');
    if (cancelBtn) cancelBtn.addEventListener('click', () => { clearFreeEditor(); toast('Edición cancelada.', 'info', 1600); });

    const fileInput = $('#free-file');
    if (fileInput) {
      fileInput.addEventListener('change', () => {
        const file = fileInput.files && fileInput.files[0];
        if (file) handleFreeFile(file);
        fileInput.value = '';
      });
    }
    const dropzone = $('#dropzone');
    if (dropzone) {
      ['dragenter', 'dragover'].forEach(evt => dropzone.addEventListener(evt, e => {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.add('is-dragover');
      }));
      ['dragleave', 'dragend'].forEach(evt => dropzone.addEventListener(evt, e => {
        e.preventDefault();
        dropzone.classList.remove('is-dragover');
      }));
      dropzone.addEventListener('drop', e => {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.remove('is-dragover');
        const dt = e.dataTransfer;
        const file = dt && dt.files && dt.files[0];
        if (file) handleFreeFile(file);
      });
    }

    const urlLoad = $('#free-url-load');
    if (urlLoad) urlLoad.addEventListener('click', handleFreeUrlLoad);
    const urlInput = $('#free-url');
    if (urlInput) {
      urlInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleFreeUrlLoad();
        }
      });
    }
  }

  /* ═══════════════════════════════════════════════════════════
     9. ESTADÍSTICAS Y GRÁFICAS (Canvas)
     ═══════════════════════════════════════════════════════════ */
  function renderStats() {
    const hasSessions = state.sessions.length > 0;
    const emptyEl = $('#stats-empty');
    const contentEl = $('#stats-content');
    if (emptyEl) emptyEl.hidden = hasSessions;
    if (contentEl) contentEl.hidden = !hasSessions;
    if (!hasSessions) return;

    const sessions = state.sessions;
    const total = sessions.length;
    const lessonCount = sessions.filter(s => s.mode === 'lesson').length;
    const freeCount = sessions.filter(s => s.mode === 'free').length;
    const drillCount = total - lessonCount - freeCount;
    const totalMs = sessions.reduce((acc, s) => acc + s.durationMs, 0);
    const totalChars = sessions.reduce((acc, s) => acc + s.correctChars, 0);

    $('#kpi-sessions').textContent = fmtInt(total);
    $('#kpi-sessions-note').textContent = fmtInt(lessonCount) + (lessonCount === 1 ? ' lección' : ' lecciones') + ' · ' +
      fmtInt(freeCount) + (freeCount === 1 ? ' texto libre' : ' textos libres') +
      (drillCount ? ' · ' + fmtInt(drillCount) + (drillCount === 1 ? ' repaso' : ' repasos') : '');

    $('#kpi-time').textContent = fmtTimeLong(totalMs);
    const avgSec = total ? (totalMs / total) / 1000 : 0;
    $('#kpi-time-note').textContent = 'Media de ' + (avgSec >= 60 ? fmtTimeLong(avgSec * 1000) : avgSec.toFixed(1).replace('.', ',') + ' s') + ' por sesión';

    const last10 = sessions.slice(-10);
    const prev10 = sessions.slice(-20, -10);
    const avg = (arr, key) => arr.length ? arr.reduce((a, s) => a + s[key], 0) / arr.length : 0;
    const pps10 = avg(last10, 'pps');
    const ppsPrev = avg(prev10, 'pps');
    $('#kpi-pps').textContent = fmtPps(pps10);
    if (prev10.length) {
      const diff = pps10 - ppsPrev;
      const arrow = diff > 0.004 ? '↗ ' : diff < -0.004 ? '↘ ' : '→ ';
      const sign = diff >= 0 ? '+' : '−';
      $('#kpi-pps-note').textContent = arrow + sign + fmtPps(Math.abs(diff)) + ' frente a las 10 anteriores';
    } else {
      const best10 = Math.max.apply(null, last10.map(s => s.pps));
      $('#kpi-pps-note').textContent = 'Mejor de las últimas 10: ' + fmtPps(best10) + ' PPS';
    }

    const acc10 = avg(last10, 'accuracy');
    $('#kpi-acc').textContent = fmtAcc(acc10);
    const good = last10.filter(s => s.accuracy >= MIN_ACC).length;
    $('#kpi-acc-note').textContent = good + ' de ' + last10.length + ' sesiones con ' + MIN_ACC + '% o más';

    let best = sessions[0];
    sessions.forEach(s => { if (s.pps > best.pps) best = s; });
    $('#kpi-best').textContent = fmtPps(best.pps);
    $('#kpi-best-note').textContent = (best.activity || 'Sesión') + ' · ' + fmtDateShort(best.date);

    renderTopErrorKeys();
    renderPlanSummary();
    renderHistory();
    renderCharts();
  }

  function renderTopErrorKeys() {
    const container = $('#top-error-keys');
    if (!container) return;
    container.textContent = '';
    const entries = aggregateErrorKeys();
    const drillBtn = $('#drill-start');
    const drillable = entries.some(pair => isDrillableKey(pair[0]));
    if (drillBtn) {
      drillBtn.hidden = !drillable;
      drillBtn.disabled = !drillable;
      if (drillable) {
        const topKeys = entries.filter(pair => isDrillableKey(pair[0])).slice(0, 4).map(pair => displayChar(pair[0]));
        drillBtn.title = 'Genera una práctica dirigida con: ' + topKeys.join(', ');
      }
    }
    if (!entries.length) {
      container.append(el('p', { class: 'error-keys-empty' }, 'Aún no has fallado ninguna tecla. ¡Sigue así!'));
      return;
    }
    const top = entries.slice(0, 8);
    const max = top[0][1] || 1;
    top.forEach(pair => {
      const label = pair[0];
      const count = pair[1];
      const chip = el('span', { class: 'key-chip' + (label === 'espacio' ? ' is-space' : '') }, label === 'espacio' ? 'espacio' : label);
      const bar = el('div', { class: 'error-key-bar', 'aria-hidden': 'true' }, el('span', { style: 'width:' + Math.max(4, Math.round((count / max) * 100)) + '%' }));
      const row = el('div', { class: 'error-key-row' }, chip, bar, el('span', { class: 'error-key-count' }, '×' + count));
      row.setAttribute('role', 'listitem');
      row.setAttribute('aria-label', 'Tecla ' + (label === 'espacio' ? 'espacio' : label) + ': ' + count + (count === 1 ? ' error' : ' errores'));
      container.append(row);
    });
    container.setAttribute('role', 'list');
  }

  function renderPlanSummary() {
    const container = $('#plan-summary');
    if (!container) return;
    container.textContent = '';
    let totalDone = 0;
    UNITS.forEach(unit => {
      const lessons = LESSONS.filter(l => l.unit === unit.id);
      if (!lessons.length) return;
      const done = lessons.filter(l => isPassed(l.id)).length;
      totalDone += done;
      const pct = Math.round((done / lessons.length) * 100);
      container.append(el('div', { class: 'summary-row' },
        el('span', { class: 'summary-name', title: unit.title }, unit.title),
        el('div', { class: 'summary-bar', 'aria-hidden': 'true' }, el('span', { style: 'width:' + pct + '%' })),
        el('span', { class: 'summary-count' }, done + '/' + lessons.length)
      ));
    });
    container.append(el('div', { class: 'summary-total' },
      el('span', null, 'Total del plan'),
      el('span', null, el('strong', null, totalDone + ' / ' + LESSONS.length), ' lecciones')
    ));
  }

  function historyRow(s) {
    const isFree = s.mode === 'free';
    const isDrill = s.mode === 'drill';
    let subtitle;
    if (isDrill) {
      subtitle = 'Repaso dirigido · teclas que más fallas';
    } else if (isFree) {
      subtitle = 'Texto libre' + (s.allChunks ? ' · Texto completo' : (s.chunkCount > 1 ? ' · Fragmento ' + (s.chunkIndex + 1) + ' de ' + s.chunkCount : ''));
    } else {
      const idx = s.lessonId ? lessonIndex(s.lessonId) : -1;
      subtitle = (idx >= 0 ? 'Lección ' + String(idx + 1).padStart(2, '0') + ' · ' : 'Lección · ') + (s.passed ? 'Superada' : 'No superada');
    }
    const dot = s.passed ? el('span', { class: 'history-pass', 'aria-hidden': 'true' }) : el('span', { class: 'history-fail', 'aria-hidden': 'true' });
    const stars = el('span', { class: 'history-stars', 'aria-label': s.stars + ' de 3 estrellas' });
    for (let i = 0; i < 3; i++) stars.append(el('span', { class: i < s.stars ? 'on' : '', 'aria-hidden': 'true' }, i < s.stars ? '★' : '☆'));
    const tr = el('tr', null,
      el('td', { class: 'mono' }, fmtDateTime(s.date)),
      el('td', { class: 'history-activity' },
        el('strong', null, dot, s.activity || 'Sesión'),
        el('small', null, subtitle)
      ),
      el('td', { class: 'num' }, fmtPps(s.pps)),
      el('td', { class: 'num' }, fmtInt(s.wpm)),
      el('td', { class: 'num' }, fmtAcc(s.accuracy)),
      el('td', { class: 'num' }, fmtClock(s.durationMs)),
      el('td', { class: 'num' }, fmtInt(s.errors)),
      el('td', { class: 'num' }, stars)
    );
    return tr;
  }

  function renderHistory() {
    const body = $('#history-body');
    if (!body) return;
    body.textContent = '';
    const all = state.sessions.slice().sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
    const filtered = all.filter(s => statsFilter === 'all' ? true : s.mode === statsFilter);
    const limit = 80;
    const shown = filtered.slice(0, limit);
    const countEl = $('#history-count');
    if (countEl) {
      const totalLabel = all.length === 1 ? '1 sesión registrada' : all.length + ' sesiones registradas';
      countEl.textContent = statsFilter === 'all'
        ? totalLabel + ' · más recientes primero'
        : (filtered.length === 1 ? '1 sesión' : filtered.length + ' sesiones') + ' · de ' + all.length + ' en total';
    }
    const note = $('#history-note');
    if (note) {
      if (filtered.length > limit) {
        note.hidden = false;
        note.textContent = 'Mostrando las ' + limit + ' sesiones más recientes. Las ' + (filtered.length - limit) + ' anteriores siguen guardadas y cuentan en las gráficas y los totales.';
      } else {
        note.hidden = true;
        note.textContent = '';
      }
    }
    if (!shown.length) {
      const emptyMsg = statsFilter === 'free'
        ? 'Aún no hay sesiones de Textos libres. Desbloquéalos completando el plan.'
        : statsFilter === 'lesson'
          ? 'Aún no hay sesiones de lecciones.'
          : statsFilter === 'drill'
            ? 'Aún no hay sesiones de repaso de fallos.'
            : 'Sin sesiones para mostrar.';
      body.append(el('tr', null, el('td', { colspan: '8', class: 'error-keys-empty', style: 'text-align:center;' }, emptyMsg)));
      return;
    }
    shown.forEach(s => body.append(historyRow(s)));
  }

  function chartPalette() {
    const cs = getComputedStyle(document.documentElement);
    const pick = (name, fallback) => {
      const v = (cs.getPropertyValue(name) || '').trim();
      return v || fallback;
    };
    return {
      accent: pick('--accent', '#c4552d'),
      success: pick('--success', '#2f7a52'),
      muted: pick('--muted', '#777066'),
      grid: pick('--line', 'rgba(120,110,95,.18)'),
      ink: pick('--ink', '#26231f'),
      surface: pick('--surface', '#fbf9f4'),
      font: pick('--font-mono', 'ui-monospace, monospace')
    };
  }

  function niceMax(value) {
    if (value <= 0) return 1;
    const exp = Math.floor(Math.log10(value));
    const base = Math.pow(10, exp);
    const n = value / base;
    let step;
    if (n <= 1) step = 1;
    else if (n <= 2) step = 2;
    else if (n <= 2.5) step = 2.5;
    else if (n <= 5) step = 5;
    else step = 10;
    return step * base;
  }

  function drawLineChart(canvas, points, opts) {
    if (!canvas) return;
    const wrap = canvas.parentElement;
    if (!wrap) return;
    const W = wrap.clientWidth;
    const H = wrap.clientHeight;
    if (W < 10 || H < 10) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const P = chartPalette();
    const values = points.map(p => p.value);
    const padL = 42, padR = 14, padT = 16, padB = 26;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    let minV, maxV;
    if (opts.fixedMin != null && opts.fixedMax != null) {
      minV = opts.fixedMin;
      maxV = opts.fixedMax;
    } else {
      const dataMax = Math.max.apply(null, values.concat([0.01]));
      maxV = niceMax(dataMax * 1.18);
      minV = 0;
    }
    const yOf = v => padT + plotH - ((clamp(v, minV, maxV) - minV) / (maxV - minV)) * plotH;
    const n = values.length;
    const xOf = i => n <= 1 ? padL + plotW / 2 : padL + (i / (n - 1)) * plotW;

    // Líneas de rejilla y etiquetas del eje Y
    ctx.font = '10px ' + P.font;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'right';
    const steps = 4;
    for (let s = 0; s <= steps; s++) {
      const v = minV + ((maxV - minV) * s) / steps;
      const y = Math.round(yOf(v)) + 0.5;
      ctx.strokeStyle = P.grid;
      ctx.globalAlpha = s === 0 ? 0.9 : 0.55;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(W - padR, y);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = P.muted;
      ctx.fillText(opts.formatAxis(v), padL - 7, y);
    }

    // Etiquetas del eje X (máximo 5)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = P.muted;
    const maxLabels = Math.min(5, n);
    const labelIdx = new Set();
    if (n <= maxLabels) {
      for (let i = 0; i < n; i++) labelIdx.add(i);
    } else {
      for (let k = 0; k < maxLabels; k++) labelIdx.add(Math.round((k * (n - 1)) / (maxLabels - 1)));
    }
    labelIdx.forEach(i => {
      const x = xOf(i);
      const align = x < padL + 18 ? 'left' : x > W - padR - 18 ? 'right' : 'center';
      ctx.textAlign = align;
      ctx.fillText(points[i].label, x, H - padB + 8);
    });

    if (n === 0) {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = P.muted;
      ctx.font = '12px ' + P.font;
      ctx.fillText('Sin datos todavía', W / 2, H / 2);
      return;
    }

    // Área bajo la curva
    const coords = values.map((v, i) => ({ x: xOf(i), y: yOf(v) }));
    if (n > 1) {
      const grad = ctx.createLinearGradient(0, padT, 0, padT + plotH);
      grad.addColorStop(0, opts.fillTop);
      grad.addColorStop(1, opts.fillBottom);
      ctx.beginPath();
      ctx.moveTo(coords[0].x, padT + plotH);
      coords.forEach(c => ctx.lineTo(c.x, c.y));
      ctx.lineTo(coords[n - 1].x, padT + plotH);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Línea
      ctx.beginPath();
      coords.forEach((c, i) => { if (i === 0) ctx.moveTo(c.x, c.y); else ctx.lineTo(c.x, c.y); });
      ctx.strokeStyle = opts.color;
      ctx.lineWidth = 2.2;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    // Puntos
    const showDots = n <= 24;
    coords.forEach((c, i) => {
      const last = i === n - 1;
      if (!showDots && !last) return;
      if (last) {
        ctx.beginPath();
        ctx.arc(c.x, c.y, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = opts.fillPointOuter;
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(c.x, c.y, last ? 4 : 2.6, 0, Math.PI * 2);
      ctx.fillStyle = last ? opts.color : P.surface;
      ctx.fill();
      ctx.lineWidth = last ? 2 : 1.6;
      ctx.strokeStyle = opts.color;
      ctx.stroke();
    });

    // Etiqueta del último valor (con fondo para que la línea no la tape)
    const lastC = coords[n - 1];
    const valueTxt = opts.formatValue(values[n - 1]);
    ctx.font = '600 11px ' + P.font;
    const tw = ctx.measureText(valueTxt).width;
    const bw = tw + 14;
    const bh = 18;
    let lx = clamp(lastC.x, padL + bw / 2, W - padR - bw / 2);
    let ly = lastC.y - 24;
    if (ly - bh / 2 < padT) ly = lastC.y + 24;
    const bx = lx - bw / 2;
    const by = ly - bh / 2;
    ctx.fillStyle = P.surface;
    ctx.globalAlpha = 0.92;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') ctx.roundRect(bx, by, bw, bh, 6);
    else ctx.rect(bx, by, bw, bh);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = P.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(valueTxt, bx + 7, ly + 0.5);
  }

  function renderCharts() {
    if (!state) return;
    const ppsCanvas = $('#chart-pps');
    const accCanvas = $('#chart-acc');
    if (!ppsCanvas || !accCanvas) return;
    const statsContent = $('#stats-content');
    if (statsContent && statsContent.hidden) return;
    const recent = state.sessions.slice(-30);
    const firstNumber = state.sessions.length - recent.length + 1;
    const ppsPoints = recent.map((s, i) => ({ value: s.pps, label: '#' + (firstNumber + i) }));
    const accPoints = recent.map((s, i) => ({ value: s.accuracy, label: '#' + (firstNumber + i) }));
    const P = chartPalette();
    const hexToRgba = (hex, a) => {
      const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex || '');
      if (!m) return hex;
      let h = m[1];
      if (h.length === 3) h = h.split('').map(c => c + c).join('');
      const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
      return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
    };
    drawLineChart(ppsCanvas, ppsPoints, {
      color: P.accent,
      fillTop: hexToRgba(P.accent, 0.24),
      fillBottom: hexToRgba(P.accent, 0.01),
      fillPointOuter: hexToRgba(P.accent, 0.18),
      formatAxis: v => (Math.round(v * 100) / 100).toFixed(2).replace('.', ','),
      formatValue: v => fmtPps(v) + ' PPS'
    });
    drawLineChart(accCanvas, accPoints, {
      color: P.success,
      fillTop: hexToRgba(P.success, 0.24),
      fillBottom: hexToRgba(P.success, 0.01),
      fillPointOuter: hexToRgba(P.success, 0.18),
      fixedMin: 0,
      fixedMax: 100,
      formatAxis: v => Math.round(v) + '%',
      formatValue: v => fmtAcc(v)
    });
    // Texto alternativo accesible con el resumen de los datos
    if (recent.length) {
      ppsCanvas.setAttribute('aria-label', 'Gráfica de evolución de PPS en las últimas ' + recent.length + ' sesiones. Último valor: ' + fmtPps(recent[recent.length - 1].pps) + ' PPS.');
      accCanvas.setAttribute('aria-label', 'Gráfica de evolución de la precisión en las últimas ' + recent.length + ' sesiones. Último valor: ' + fmtAcc(recent[recent.length - 1].accuracy) + '.');
    }
  }

  function bindStats() {
    const filter = $('#history-filter');
    if (filter) {
      filter.addEventListener('change', () => {
        statsFilter = (filter.value === 'lesson' || filter.value === 'free' || filter.value === 'drill') ? filter.value : 'all';
        renderHistory();
      });
    }
    const emptyStart = $('#stats-empty-start');
    if (emptyStart) emptyStart.addEventListener('click', () => { if (LESSONS.length) startLesson(LESSONS[0].id); });
    const drillBtn = $('#drill-start');
    if (drillBtn) drillBtn.addEventListener('click', startErrorDrill);
    let resizeTimer = 0;
    window.addEventListener('resize', () => {
      if (currentView !== 'stats') return;
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => { resizeTimer = 0; renderCharts(); }, 120);
    });
  }

  /* ═══════════════════════════════════════════════════════════
     10. DATOS: EXPORTAR, IMPORTAR Y REINICIAR
     ═══════════════════════════════════════════════════════════ */
  function exportProgress() {
    const payload = Object.assign({}, state, { exportedAt: new Date().toISOString(), app: 'pulso' });
    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const d = new Date();
    const stamp = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const a = el('a', { href: url, download: 'pulso-progreso-' + stamp + '.json', style: 'display:none' });
    document.body.appendChild(a);
    a.click();
    window.setTimeout(() => {
      a.remove();
      try { URL.revokeObjectURL(url); } catch (err) {}
    }, 1500);
    toast('Progreso exportado como pulso-progreso-' + stamp + '.json', 'success', 4200);
    soundClick();
  }

  function describeImport(raw) {
    const clean = sanitizeState(raw);
    const lessonRecords = Object.keys(clean.lessons).length;
    const parts = [];
    parts.push(clean.sessions.length + (clean.sessions.length === 1 ? ' sesión' : ' sesiones'));
    parts.push(lessonRecords + (lessonRecords === 1 ? ' lección con registro' : ' lecciones con registro'));
    parts.push(clean.texts.filter(t => !t.sample).length + ' textos propios');
    return { clean: clean, summary: parts.join(', ') };
  }

  async function handleImportFile(file) {
    if (!file) return;
    if (file.size > MAX_IMPORT_BYTES) {
      toast('El archivo es demasiado grande para ser un respaldo de Pulso (máximo 3 MB).', 'error', 4500);
      return;
    }
    let raw;
    try {
      const txt = await file.text();
      raw = JSON.parse(txt);
    } catch (err) {
      toast('No se pudo leer el archivo: no es un JSON válido.', 'error', 4200);
      return;
    }
    if (!raw || typeof raw !== 'object' || Array.isArray(raw) ||
        !(raw.settings || raw.lessons || raw.sessions || raw.texts)) {
      toast('El archivo no parece un respaldo de Pulso (faltan secciones de progreso).', 'error', 4600);
      return;
    }
    const desc = describeImport(raw);
    const ok = await confirmDialog({
      title: '¿Importar este respaldo?',
      message: 'Se reemplazará todo tu progreso actual por el del archivo: ' + desc.summary + '. Esta acción no se puede deshacer.',
      confirmLabel: 'Importar y reemplazar',
      cancelLabel: 'Cancelar',
      danger: true
    });
    if (!ok) return;
    state = desc.clean;
    clearFreeEditor();
    statsFilter = 'all';
    const filterSel = $('#history-filter');
    if (filterSel) filterSel.value = 'all';
    saveState();
    applyTheme();
    updateSoundUI();
    applyPracticeVisibility();
    renderCurrentView();
    toast('Progreso importado correctamente.', 'success', 3800);
    soundSuccess();
  }

  async function handleResetAll() {
    const sessionCount = state.sessions.length;
    const textCount = state.texts.filter(t => !t.sample).length;
    const ok = await confirmDialog({
      title: '¿Reiniciar todo tu progreso?',
      message: 'Se borrarán ' + (sessionCount === 1 ? '1 sesión' : sessionCount + ' sesiones') + ', el avance de las lecciones, ' +
        (textCount === 1 ? '1 texto propio' : textCount + ' textos propios') + ' y tus ajustes. Las lecciones volverán a estar bloqueadas desde el principio. Exporta antes si quieres conservar una copia.',
      confirmLabel: 'Sí, borrar todo',
      cancelLabel: 'Cancelar',
      danger: true
    });
    if (!ok) return;
    cleanupSession();
    clearFreeEditor();
    lastSpec = null;
    currentResults = null;
    statsFilter = 'all';
    const filterSel = $('#history-filter');
    if (filterSel) filterSel.value = 'all';
    try { localStorage.removeItem(STORAGE_KEY); } catch (err) { /* almacenamiento no disponible */ }
    state = seedState();
    saveState();
    applyTheme();
    updateSoundUI();
    applyPracticeVisibility();
    showView('home');
    renderHome();
    scrollToTop();
    toast('Todo listo: tu progreso se ha reiniciado.', 'success', 3600);
  }

  function bindDataButtons() {
    const exportBtn = $('#export-btn');
    if (exportBtn) exportBtn.addEventListener('click', exportProgress);
    const importBtn = $('#import-btn');
    const importFile = $('#import-file');
    if (importBtn && importFile) {
      importBtn.addEventListener('click', () => { importFile.value = ''; importFile.click(); });
      importFile.addEventListener('change', () => {
        const file = importFile.files && importFile.files[0];
        if (file) handleImportFile(file);
        importFile.value = '';
      });
    }
    const resetBtn = $('#reset-btn');
    if (resetBtn) resetBtn.addEventListener('click', handleResetAll);
  }

  /* ═══════════════════════════════════════════════════════════
     11. NAVEGACIÓN, PRÁCTICA, RESULTADOS E INICIO
     ═══════════════════════════════════════════════════════════ */
  function renderCurrentView() {
    if (currentView === 'home') renderHome();
    else if (currentView === 'free') renderFree();
    else if (currentView === 'stats') renderStats();
    else if (currentView === 'settings') renderSettings();
  }

  async function exitPractice() {
    if (!session) { navigate('home', { force: true }); return; }
    const target = session.mode === 'free' ? 'free' : session.mode === 'drill' ? 'stats' : 'home';
    const ok = await confirmExitSession();
    if (!ok) {
      if (session.paused) { const btn = $('#pause-resume'); if (btn) btn.focus(); }
      else focusTypingInput();
      return;
    }
    cleanupSession();
    session = null;
    navigate(target, { force: true });
  }

  function togglePause() {
    if (!session || session.finished) return;
    if (session.paused) resumeSession(); else pauseSession('manual');
  }

  function bindHome() {
    const continueBtn = $('#continue-btn');
    if (continueBtn) {
      continueBtn.addEventListener('click', () => {
        const idx = nextLessonIndex();
        if (idx === -1) {
          if (isFreeUnlocked()) navigate('free');
          else if (LESSONS.length) startLesson(LESSONS[0].id);
        } else {
          startLesson(LESSONS[idx].id);
        }
      });
    }
    const map = $('#lesson-map');
    if (map) {
      map.addEventListener('click', e => {
        const card = e.target && e.target.closest ? e.target.closest('.lesson-card') : null;
        if (!card) return;
        const id = card.dataset.lesson;
        const idx = lessonIndex(id);
        if (idx < 0) return;
        if (!isUnlocked(idx)) {
          const prev = idx > 0 ? LESSONS[idx - 1] : null;
          toast('Lección bloqueada. Supera antes' + (prev ? ' «' + prev.title + '» (lección ' + idx + ')' : ' la lección anterior') + ' con al menos ' + MIN_ACC + '% de precisión.', 'info', 3600);
          return;
        }
        startLesson(id);
      });
    }
    const lockedContinue = $('#free-locked-continue');
    if (lockedContinue) {
      lockedContinue.addEventListener('click', () => {
        const idx = nextLessonIndex();
        if (idx === -1) navigate('free', { force: true });
        else startLesson(LESSONS[idx].id);
      });
    }
  }

  function bindPracticeControls() {
    const exitBtn = $('#practice-exit');
    if (exitBtn) exitBtn.addEventListener('click', exitPractice);
    const pauseBtn = $('#practice-pause');
    if (pauseBtn) pauseBtn.addEventListener('click', togglePause);
    const resumeBtn = $('#pause-resume');
    if (resumeBtn) resumeBtn.addEventListener('click', resumeSession);
    const restartBtn = $('#pause-restart');
    if (restartBtn) restartBtn.addEventListener('click', restartSession);
    const pauseExit = $('#pause-exit');
    if (pauseExit) pauseExit.addEventListener('click', exitPractice);
    const pauseStrict = $('#pause-strict');
    if (pauseStrict) {
      pauseStrict.addEventListener('change', () => {
        const strict = pauseStrict.checked;
        state.settings.strictMode = strict;
        if (session) session.strict = strict;
        const settingCb = $('#set-strict');
        if (settingCb) settingCb.checked = strict;
        saveState();
        updatePracticeLive();
        toast(strict
          ? 'Modo estricto: el cursor no avanza hasta pulsar la tecla correcta.'
          : 'Modo fluido: puedes seguir escribiendo aunque falles; los errores se marcan en rojo.', 'info', 2600);
      });
    }
  }

  function bindResults() {
    const repeatBtn = $('#results-repeat');
    if (repeatBtn) repeatBtn.addEventListener('click', onResultsRepeat);
    const nextBtn = $('#results-next');
    if (nextBtn) nextBtn.addEventListener('click', onResultsNext);
    const menuBtn = $('#results-menu');
    if (menuBtn) menuBtn.addEventListener('click', onResultsMenu);
    const goFree = $('#results-go-free');
    if (goFree) goFree.addEventListener('click', () => navigate('free'));
  }

  function bindChrome() {
    $$('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.nav;
        if (VIEWS.indexOf(target) >= 0) navigate(target);
      });
    });

    const themeToggle = $('#theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const next = effectiveTheme() === 'dark' ? 'light' : 'dark';
        state.settings.theme = next;
        saveState();
        applyTheme();
        soundClick();
      });
    }
    const soundToggle = $('#sound-toggle');
    if (soundToggle) {
      soundToggle.addEventListener('click', () => {
        state.settings.sound = !state.settings.sound;
        saveState();
        updateSoundUI();
        if (state.settings.sound) soundClick();
      });
    }

    const notice = $('#mobile-notice');
    const noticeClose = $('#mobile-notice-close');
    if (noticeClose) {
      noticeClose.addEventListener('click', () => {
        if (notice) notice.hidden = true;
        state.flags.mobileNoticeDismissed = true;
        saveState();
      });
    }
    if (notice && !state.flags.mobileNoticeDismissed) {
      const small = window.matchMedia && window.matchMedia('(max-width: 780px)').matches;
      const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
      if (small || (coarse && window.innerWidth < 1024)) notice.hidden = false;
    }

    if (window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const onSchemeChange = () => { if (state.settings.theme === 'auto') applyTheme(); };
      if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onSchemeChange);
      else if (typeof mq.addListener === 'function') mq.addListener(onSchemeChange);
    }
  }

  function bindDialogBackdrops() {
    $$('dialog.modal').forEach(dlg => {
      dlg.addEventListener('click', e => {
        if (e.target === dlg) {
          dlg.returnValue = 'cancel';
          if (typeof dlg.close === 'function') dlg.close('cancel');
        }
      });
    });
  }

  /* ═══════════════════════════════════════════════════════════
     12. INICIO
     ═══════════════════════════════════════════════════════════ */
  function init() {
    loadState();
    applyTheme();
    updateSoundUI();
    buildKeyboard();
    bindChrome();
    bindHome();
    bindSettings();
    bindDataButtons();
    bindStats();
    bindPracticeInput();
    bindPracticeControls();
    bindResults();
    bindFree();
    bindDialogBackdrops();
    applyPracticeVisibility();
    setEditMode(null);
    updateFreeCount();
    showView('home');
    renderHome();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
