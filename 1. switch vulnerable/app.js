(() => {
  const HISTORY_KEY = 'switch_check_history_v1';
  const MAX_HISTORY = 6;

  const form = document.getElementById('serial-form');
  const serialInput = document.getElementById('serial-input');
  const clearBtn = document.getElementById('clear-btn');
  const crtScreen = document.getElementById('crt-screen');
  const crtSerialTag = document.getElementById('crt-serial-tag');
  const resultContent = document.getElementById('result-content');
  const powerLed = document.getElementById('power-led');
  const soundToggle = document.getElementById('sound-toggle');
  const historyBar = document.getElementById('history-bar');
  const historyList = document.getElementById('history-list');
  const clearHistoryBtn = document.getElementById('clear-history');
  const tableFilter = document.getElementById('table-filter');
  const rangesTbody = document.getElementById('ranges-tbody');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const announcer = document.getElementById('live-announcer');

  let activeCategory = 'all';
  let announceTimer = null;

  /* ========================================================================
     1. Accessible Validation Sync (:user-invalid + aria-invalid + fallback)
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

  function syncFieldAria(el, shouldAnnounce = false) {
    if (!el.matches?.('input')) return;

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
      if (errorEl) {
        announcePolite(errorEl.textContent.trim(), 450);
      }
    }
  }

  serialInput.setAttribute('aria-invalid', 'false');

  serialInput.addEventListener('blur', () => {
    const state = dirtyMap.get(serialInput) || { hasInteracted: false, hasBlurred: false };
    state.hasBlurred = true;
    dirtyMap.set(serialInput, state);
    syncFieldAria(serialInput, true);
  });

  serialInput.addEventListener('input', () => {
    const state = dirtyMap.get(serialInput) || { hasInteracted: false, hasBlurred: false };
    state.hasInteracted = true;
    dirtyMap.set(serialInput, state);
    clearBtn.hidden = serialInput.value.length === 0;
    syncFieldAria(serialInput, false);
  });

  serialInput.addEventListener('invalid', (e) => {
    e.preventDefault();
    dirtyMap.set(serialInput, { hasInteracted: true, hasBlurred: true });
    if (!supportsUserInvalid) {
      serialInput.classList.add('user-invalid-fallback');
      serialInput.classList.remove('user-valid-fallback');
    }
    serialInput.setAttribute('aria-invalid', 'true');
    linkError(serialInput, true);
  });

  /* ========================================================================
     2. Sound Toggle
     ======================================================================== */

  function syncSoundButton() {
    soundToggle.setAttribute('aria-pressed', String(window.RetroAudio.isEnabled()));
  }

  syncSoundButton();

  soundToggle.addEventListener('click', () => {
    window.RetroAudio.setEnabled(!window.RetroAudio.isEnabled());
    syncSoundButton();
  });

  /* ========================================================================
     3. CRT Result Rendering
     ======================================================================== */

  function statusIconSvg(status) {
    if (status === 'unpatched') {
      return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';
    }
    if (status === 'possibly') {
      return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.6L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0z"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6M9 9l6 6"/></svg>';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderIdleState() {
    crtScreen.dataset.state = 'idle';
    crtSerialTag.textContent = 'STANDBY';
    powerLed.removeAttribute('data-led');
    resultContent.innerHTML = `
      <div class="crt-idle">
        <svg class="cartridge-glyph" viewBox="0 0 64 52" width="64" height="52" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="56" height="44" rx="4" stroke="currentColor" stroke-width="2.5"/>
          <path d="M12 4v10h40V4" stroke="currentColor" stroke-width="2.5"/>
          <rect x="14" y="20" width="36" height="16" rx="2" stroke="currentColor" stroke-width="2"/>
          <path d="M22 28h20" stroke="currentColor" stroke-width="2.5"/>
          <path d="M16 44v4M24 44v4M32 44v4M40 44v4M48 44v4" stroke="currentColor" stroke-width="2"/>
        </svg>
        <h2 id="result-heading" class="crt-title">INSERTA NÚMERO DE SERIE</h2>
        <p class="crt-desc">Escribe el código de tu consola en el panel izquierdo y pulsa <strong>Comprobar serie</strong> para ver el diagnóstico completo.</p>
      </div>
    `;
  }

  function renderResult(result) {
    crtScreen.dataset.state = result.status;
    crtSerialTag.textContent = result.serial;
    powerLed.setAttribute('data-led', result.status);

    const meterHtml = result.meter
      ? `
        <div class="range-meter">
          <div class="range-meter-label">
            <span>${escapeHtml(result.meter.minLabel)}</span>
            <span>Posición en el lote ${escapeHtml(result.prefix)}</span>
            <span>${escapeHtml(result.meter.maxLabel)}</span>
          </div>
          <div class="range-track" aria-hidden="true">
            <div class="range-seg-unpatched" style="width:${result.meter.unpatchedPct}%"></div>
            <div class="range-seg-possibly" style="width:${result.meter.possiblyPct}%"></div>
            <div class="range-seg-patched" style="width:${result.meter.patchedPct}%"></div>
            <div class="range-marker" style="left:${result.meter.markerPct}%"></div>
          </div>
        </div>
      `
      : '';

    resultContent.innerHTML = `
      <div class="verdict-card">
        <div class="verdict-badge" data-status="${escapeHtml(result.status)}">
          ${statusIconSvg(result.status)}
          <span>${escapeHtml(result.badge)}</span>
        </div>
        <h2 id="result-heading" class="verdict-headline">${escapeHtml(result.headline)}</h2>
        <p class="verdict-summary">${escapeHtml(result.summary)}</p>
        <dl class="spec-list">
          <div class="spec-item">
            <dt>Modelo</dt>
            <dd>${escapeHtml(result.model)}</dd>
          </div>
          <div class="spec-item">
            <dt>Región</dt>
            <dd>${escapeHtml(result.region)}</dd>
          </div>
          <div class="spec-item">
            <dt>Prefijo</dt>
            <dd>${escapeHtml(result.prefix)}</dd>
          </div>
          <div class="spec-item">
            <dt>Método</dt>
            <dd>${escapeHtml(result.method)}</dd>
          </div>
        </dl>
        ${meterHtml}
        <div class="verdict-footer">
          <button type="button" class="copy-btn" id="copy-result-btn">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <rect x="9" y="9" width="13" height="13" rx="2"/>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
            </svg>
            <span>Copiar resultado</span>
          </button>
          <span class="copy-feedback" id="copy-feedback"></span>
        </div>
      </div>
    `;

    const copyBtn = document.getElementById('copy-result-btn');
    const copyFeedback = document.getElementById('copy-feedback');
    copyBtn.addEventListener('click', () => {
      const text = `Switch Check — ${result.serial}: ${result.badge} (${result.model}, ${result.region})`;
      navigator.clipboard?.writeText(text).then(
        () => {
          window.RetroAudio.playClick();
          copyFeedback.textContent = '¡Copiado al portapapeles!';
          announcePolite('Resultado copiado al portapapeles.');
        },
        () => {
          copyFeedback.textContent = 'No se pudo copiar.';
        }
      );
    });

    if (result.status === 'unpatched') window.RetroAudio.playUnpatched();
    else if (result.status === 'possibly') window.RetroAudio.playPossibly();
    else window.RetroAudio.playPatched();

    announcePolite(`Resultado para ${result.serial}: ${result.badge}. ${result.headline}.`);
  }

  /* ========================================================================
     4. Local History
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

  function pushHistory(result) {
    const items = loadHistory().filter((item) => item.serial !== result.serial);
    items.unshift({ serial: result.serial, status: result.status, badge: result.badge });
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
            <button type="button" class="history-item-btn" data-serial="${escapeHtml(item.serial)}">
              <span class="status-dot" data-status="${escapeHtml(item.status)}" aria-hidden="true"></span>
              <span>${escapeHtml(item.serial)}</span>
            </button>
          </li>
        `
      )
      .join('');
  }

  historyList.addEventListener('click', (e) => {
    const btn = e.target.closest('.history-item-btn');
    if (!btn) return;
    runCheck(btn.dataset.serial);
  });

  clearHistoryBtn.addEventListener('click', () => {
    saveHistory([]);
    renderHistory();
    window.RetroAudio.playClick();
    announcePolite('Historial borrado.');
  });

  /* ========================================================================
     5. Form Submit, Quick Chips & Sample Triggers
     ======================================================================== */

  function runCheck(rawValue) {
    const normalized = window.normalizeSerial(rawValue);
    serialInput.value = normalized;
    clearBtn.hidden = normalized.length === 0;

    if (!serialInput.checkValidity()) {
      serialInput.focus();
      return;
    }

    syncFieldAria(serialInput, false);
    const result = window.checkSwitchSerial(normalized);
    if (!result) {
      serialInput.focus();
      return;
    }

    renderResult(result);
    pushHistory(result);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    runCheck(serialInput.value);
  });

  form.addEventListener('reset', () => {
    dirtyMap.delete(serialInput);
    serialInput.classList.remove('user-invalid-fallback', 'user-valid-fallback');
    serialInput.setAttribute('aria-invalid', 'false');
    linkError(serialInput, false);
    clearBtn.hidden = true;
    renderIdleState();
    window.RetroAudio.playClick();
    serialInput.focus();
  });

  clearBtn.addEventListener('click', () => {
    form.reset();
  });

  document.querySelectorAll('.chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.RetroAudio.playClick();
      serialInput.value = btn.dataset.prefix;
      clearBtn.hidden = false;
      serialInput.focus();
      serialInput.setSelectionRange(serialInput.value.length, serialInput.value.length);
    });
  });

  document.querySelectorAll('.sample-link').forEach((btn) => {
    btn.addEventListener('click', () => {
      runCheck(btn.dataset.sample);
    });
  });

  // Keyboard shortcut "/" to focus serial input
  document.addEventListener('keydown', (e) => {
    if (
      e.key === '/' &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
    ) {
      e.preventDefault();
      serialInput.focus();
      serialInput.select();
    }
  });

  /* ========================================================================
     6. Filterable Reference Table
     ======================================================================== */

  function renderTable() {
    const query = tableFilter.value.trim().toLowerCase();
    const rows = window.SWITCH_RANGES.filter((row) => {
      if (activeCategory !== 'all' && row.category !== activeCategory) return false;
      if (!query) return true;
      const haystack = `${row.prefix} ${row.model} ${row.region} ${row.notes}`.toLowerCase();
      return haystack.includes(query);
    });

    if (rows.length === 0) {
      rangesTbody.innerHTML =
        '<tr class="empty-row"><td colspan="5">No hay prefijos que coincidan con ese filtro.</td></tr>';
      return;
    }

    rangesTbody.innerHTML = rows
      .map(
        (row) => `
          <tr>
            <th scope="row">
              <button type="button" class="prefix-load-btn" data-load-prefix="${escapeHtml(row.prefix)}" aria-label="Cargar prefijo ${escapeHtml(row.prefix)} en el comprobador">
                ${escapeHtml(row.prefix)}
              </button>
            </th>
            <td>
              <strong>${escapeHtml(row.model)}</strong><br>
              <span>${escapeHtml(row.region)}</span>
            </td>
            <td class="range-mono">
              ${
                row.alwaysStatus === 'patched'
                  ? '<span class="pill-tag pill-patched">Ninguna</span>'
                  : `<span class="pill-tag pill-unpatched">${escapeHtml(row.unpatchedLabel)}</span>`
              }
            </td>
            <td class="range-mono">
              ${
                row.alwaysStatus === 'patched'
                  ? '—'
                  : `<span class="pill-tag pill-possibly">${escapeHtml(row.possiblyLabel)}</span>`
              }
            </td>
            <td class="range-mono">
              <span class="pill-tag pill-patched">${escapeHtml(row.patchedLabel)}</span>
            </td>
          </tr>
        `
      )
      .join('');
  }

  tableFilter.addEventListener('input', renderTable);

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      window.RetroAudio.playClick();
      renderTable();
    });
  });

  rangesTbody.addEventListener('click', (e) => {
    const btn = e.target.closest('.prefix-load-btn');
    if (!btn) return;
    window.RetroAudio.playClick();
    serialInput.value = btn.dataset.loadPrefix;
    clearBtn.hidden = false;
    serialInput.focus();
    serialInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  // Initial render
  renderHistory();
  renderTable();
})();
