(() => {
  const HISTORY_KEY = 'mkey_3ds_history_v1';
  const MAX_HISTORY = 6;

  const form = document.getElementById('mkey-form');
  const inquiryInput = document.getElementById('inquiry-input');
  const monthSelect = document.getElementById('month-select');
  const daySelect = document.getElementById('day-select');
  const deviceSelect = document.getElementById('device-select');
  const todayBtn = document.getElementById('today-btn');
  const soundToggle = document.getElementById('sound-toggle');
  const topScreen = document.getElementById('top-screen');
  const indicator3d = document.getElementById('indicator-3d');
  const lcdDateDisplay = document.getElementById('lcd-date-display');
  const resultArea = document.getElementById('result-area');
  const historyBar = document.getElementById('history-bar');
  const historyList = document.getElementById('history-list');
  const clearHistoryBtn = document.getElementById('clear-history');
  const announcer = document.getElementById('live-announcer');

  let announceTimer = null;

  /* ========================================================================
     1. Populate Days & Set Default Date to Today
     ======================================================================== */

  for (let d = 1; d <= 31; d++) {
    const opt = document.createElement('option');
    opt.value = String(d);
    opt.textContent = String(d).padStart(2, '0');
    daySelect.appendChild(opt);
  }

  function updateLcdDate() {
    const mm = String(monthSelect.value).padStart(2, '0');
    const dd = String(daySelect.value).padStart(2, '0');
    lcdDateDisplay.textContent = `FECHA: ${dd}/${mm}`;
  }

  function setToday() {
    const now = new Date();
    monthSelect.value = String(now.getMonth() + 1);
    daySelect.value = String(now.getDate());
    updateLcdDate();
  }

  setToday();
  monthSelect.addEventListener('change', updateLcdDate);
  daySelect.addEventListener('change', updateLcdDate);

  todayBtn.addEventListener('click', () => {
    setToday();
    window.Chime3DS.playTap();
    announcePolite('Fecha ajustada al día de hoy.');
  });

  /* ========================================================================
     2. Accessible Validation Sync (:user-invalid + aria-invalid + fallback)
     ======================================================================== */

  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
  const dirtyMap = new WeakMap();

  function linkError(el, shown) {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  }

  function announcePolite(message, delayMs = 120) {
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announceTimer = setTimeout(() => {
      announcer.textContent = message;
    }, delayMs);
  }

  function validateInquiryCustom() {
    const digits = inquiryInput.value.replace(/[\s\-]/g, '');
    if (digits.length === 0) {
      inquiryInput.setCustomValidity('');
      return;
    }
    if (!/^\d+$/.test(digits) || (digits.length !== 8 && digits.length !== 10)) {
      inquiryInput.setCustomValidity('Debe tener exactamente 8 o 10 dígitos.');
    } else {
      inquiryInput.setCustomValidity('');
    }
  }

  function syncFieldAria(el, shouldAnnounce = false) {
    validateInquiryCustom();

    let isInvalid = false;
    if (supportsUserInvalid) {
      isInvalid = el.matches(':user-invalid');
    } else {
      const state = dirtyMap.get(el);
      if (state?.hasBlurred) {
        isInvalid = !el.validity.valid;
        el.classList.toggle('user-invalid-fallback', isInvalid);
        el.classList.toggle('user-valid-fallback', !isInvalid);
      }
    }

    el.setAttribute('aria-invalid', isInvalid ? 'true' : 'false');
    linkError(el, isInvalid);

    if (isInvalid && shouldAnnounce) {
      const errorEl = document.getElementById(el.dataset.error);
      if (errorEl) announcePolite(errorEl.textContent.trim(), 450);
    }
  }

  inquiryInput.setAttribute('aria-invalid', 'false');

  inquiryInput.addEventListener('blur', () => {
    const state = dirtyMap.get(inquiryInput) || { hasInteracted: false, hasBlurred: false };
    state.hasBlurred = true;
    dirtyMap.set(inquiryInput, state);
    syncFieldAria(inquiryInput, true);
  });

  inquiryInput.addEventListener('input', () => {
    const state = dirtyMap.get(inquiryInput) || { hasInteracted: false, hasBlurred: false };
    state.hasInteracted = true;
    dirtyMap.set(inquiryInput, state);
    syncFieldAria(inquiryInput, false);
  });

  inquiryInput.addEventListener('invalid', (e) => {
    e.preventDefault();
    dirtyMap.set(inquiryInput, { hasInteracted: true, hasBlurred: true });
    if (!supportsUserInvalid) {
      inquiryInput.classList.add('user-invalid-fallback');
      inquiryInput.classList.remove('user-valid-fallback');
    }
    inquiryInput.setAttribute('aria-invalid', 'true');
    linkError(inquiryInput, true);
  });

  /* ========================================================================
     3. Sound Toggle
     ======================================================================== */

  function syncSoundButton() {
    soundToggle.setAttribute('aria-pressed', String(window.Chime3DS.isEnabled()));
  }

  syncSoundButton();
  soundToggle.addEventListener('click', () => {
    window.Chime3DS.setEnabled(!window.Chime3DS.isEnabled());
    syncSoundButton();
  });

  /* ========================================================================
     4. Top 3D Screen Rendering
     ======================================================================== */

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderIdle() {
    topScreen.dataset.state = 'idle';
    indicator3d.classList.remove('is-lit');
    resultArea.innerHTML = `
      <div class="lcd-idle">
        <svg class="lock-glyph" viewBox="0 0 48 48" width="44" height="44" fill="none" aria-hidden="true">
          <rect x="9" y="21" width="30" height="21" rx="4" stroke="currentColor" stroke-width="2.5"/>
          <path d="M15 21v-6a9 9 0 0 1 18 0v6" stroke="currentColor" stroke-width="2.5"/>
          <circle cx="24" cy="31" r="2.8" fill="currentColor"/>
        </svg>
        <h2 id="result-heading" class="lcd-title">Esperando número de consulta</h2>
        <p class="lcd-subtitle">Introduce abajo el código de 8 o 10 dígitos que muestra tu consola para calcular la clave maestra.</p>
      </div>
    `;
  }

  function renderError(message) {
    topScreen.dataset.state = 'error';
    indicator3d.classList.remove('is-lit');
    resultArea.innerHTML = `
      <div class="key-result">
        <span class="key-status-pill is-error">NO SE PUDO GENERAR LA CLAVE</span>
        <h2 id="result-heading" class="lcd-title">Revisa los datos introducidos</h2>
        <p class="lcd-subtitle">${escapeHtml(message)}</p>
      </div>
    `;
    window.Chime3DS.playError();
    announcePolite(`Error: ${message}`);
  }

  function renderMasterKey(res) {
    topScreen.dataset.state = 'unlocked';
    indicator3d.classList.add('is-lit');

    const digitsHtml = res.masterKey
      .split('')
      .map((d) => `<span class="key-digit">${escapeHtml(d)}</span>`)
      .join('');

    resultArea.innerHTML = `
      <div class="key-result">
        <div class="key-result-top">
          <span class="key-status-pill">CLAVE MAESTRA GENERADA</span>
          <span class="lcd-badge">${escapeHtml(res.deviceLabel)}</span>
        </div>

        <h2 id="result-heading" class="visually-hidden">Clave maestra: ${escapeHtml(res.masterKey)}</h2>

        <div class="key-digits-row" aria-label="Clave maestra de 5 dígitos: ${escapeHtml(res.masterKey.split('').join(' '))}">
          ${digitsHtml}
        </div>

        <dl class="key-meta-grid">
          <div>
            <dt>Algoritmo</dt>
            <dd>${escapeHtml(res.algorithm)}</dd>
          </div>
          <div>
            <dt>Región</dt>
            <dd>${escapeHtml(res.regionName)}</dd>
          </div>
          <div>
            <dt>Versión</dt>
            <dd>${escapeHtml(res.versionLabel)}</dd>
          </div>
        </dl>

        <div class="key-actions">
          <button type="button" class="copy-key-btn" id="copy-key-btn">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <rect x="9" y="9" width="13" height="13" rx="2"/>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
            </svg>
            <span>Copiar clave maestra</span>
          </button>
          <span class="copy-feedback" id="copy-feedback"></span>
        </div>
      </div>
    `;

    const copyBtn = document.getElementById('copy-key-btn');
    const copyFeedback = document.getElementById('copy-feedback');
    copyBtn.addEventListener('click', () => {
      navigator.clipboard?.writeText(res.masterKey).then(
        () => {
          window.Chime3DS.playTap();
          copyFeedback.textContent = '¡Copiada!';
          announcePolite(`Clave maestra ${res.masterKey} copiada al portapapeles.`);
        },
        () => {
          copyFeedback.textContent = 'No se pudo copiar.';
        }
      );
    });

    window.Chime3DS.playUnlock();
    announcePolite(`Clave maestra generada: ${res.masterKey.split('').join(' ')}.`);
  }

  /* ========================================================================
     5. Local History
     ======================================================================== */

  function loadHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveHistory(items) {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage restrictions
    }
  }

  function pushHistory(res) {
    const id = `${res.device}-${res.inquiryClean}-${res.month}-${res.day}`;
    const items = loadHistory().filter((item) => item.id !== id);
    items.unshift({
      id,
      inquiry: res.inquiryClean,
      masterKey: res.masterKey,
      month: res.month,
      day: res.day,
      device: res.device
    });
    saveHistory(items.slice(0, MAX_HISTORY));
    renderHistory();
  }

  function renderHistory() {
    const items = loadHistory();
    if (items.length === 0) {
      historyBar.hidden = true;
      historyList.innerHTML = '';
      return;
    }

    historyBar.hidden = false;
    historyList.innerHTML = items
      .map(
        (item) => `
          <li>
            <button type="button" class="history-item-btn" data-inquiry="${escapeHtml(item.inquiry)}" data-month="${item.month}" data-day="${item.day}" data-device="${escapeHtml(item.device)}">
              <span>${escapeHtml(item.inquiry)}</span>
              <span class="history-key-chip">→ ${escapeHtml(item.masterKey)}</span>
            </button>
          </li>
        `
      )
      .join('');
  }

  historyList.addEventListener('click', (e) => {
    const btn = e.target.closest('.history-item-btn');
    if (!btn) return;
    inquiryInput.value = btn.dataset.inquiry;
    monthSelect.value = btn.dataset.month;
    daySelect.value = btn.dataset.day;
    deviceSelect.value = btn.dataset.device;
    updateLcdDate();
    runGenerate();
  });

  clearHistoryBtn.addEventListener('click', () => {
    saveHistory([]);
    renderHistory();
    window.Chime3DS.playTap();
    announcePolite('Historial borrado.');
  });

  /* ========================================================================
     6. Form Actions & Samples
     ======================================================================== */

  function runGenerate() {
    validateInquiryCustom();
    if (!inquiryInput.checkValidity()) {
      inquiryInput.focus();
      return;
    }

    syncFieldAria(inquiryInput, false);

    try {
      const res = window.MKeyEngine.generate({
        inquiry: inquiryInput.value,
        month: monthSelect.value,
        day: daySelect.value,
        device: deviceSelect.value
      });
      renderMasterKey(res);
      pushHistory(res);
    } catch (err) {
      renderError(err.message || 'Error al generar la clave maestra.');
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    runGenerate();
  });

  form.addEventListener('reset', () => {
    dirtyMap.delete(inquiryInput);
    inquiryInput.setCustomValidity('');
    inquiryInput.classList.remove('user-invalid-fallback', 'user-valid-fallback');
    inquiryInput.setAttribute('aria-invalid', 'false');
    linkError(inquiryInput, false);
    setTimeout(() => {
      setToday();
      renderIdle();
      window.Chime3DS.playTap();
      inquiryInput.focus();
    }, 0);
  });

  document.querySelectorAll('.sample-link').forEach((btn) => {
    btn.addEventListener('click', () => {
      inquiryInput.value = btn.dataset.inquiry;
      deviceSelect.value = btn.dataset.device;
      runGenerate();
    });
  });

  renderHistory();
})();
