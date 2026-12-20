(() => {
  const SOUND_KEY = 'nintendo_lab_sfx_enabled';
  const grid = document.getElementById('tools-grid');
  const searchInput = document.getElementById('tool-search');
  const filterBtns = document.querySelectorAll('.filter-pill');
  const statActive = document.getElementById('stat-active');
  const soundToggle = document.getElementById('sound-toggle');

  let activeFilter = 'all';
  let audioCtx = null;
  let sfxEnabled = true;

  try {
    const saved = localStorage.getItem(SOUND_KEY);
    if (saved !== null) sfxEnabled = saved === 'true';
  } catch {
    // Ignore storage restrictions
  }

  function playBeep(freq = 740, dur = 0.055) {
    if (!sfxEnabled) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function syncSoundBtn() {
    soundToggle.setAttribute('aria-pressed', String(sfxEnabled));
  }

  syncSoundBtn();
  soundToggle.addEventListener('click', () => {
    sfxEnabled = !sfxEnabled;
    try {
      localStorage.setItem(SOUND_KEY, String(sfxEnabled));
    } catch {
      // Ignore storage restrictions
    }
    syncSoundBtn();
    if (sfxEnabled) playBeep(880, 0.06);
  });

  function artworkSvg(kind) {
    if (kind === 'switch') {
      return `
        <svg viewBox="0 0 156 84" width="146" height="78" fill="none" aria-hidden="true">
          <rect x="6" y="10" width="144" height="64" rx="14" fill="#1c1a19" stroke="#f3ece1" stroke-width="2.5"/>
          <rect x="6" y="10" width="28" height="64" rx="12" fill="#e63946" stroke="#f3ece1" stroke-width="2"/>
          <rect x="122" y="10" width="28" height="64" rx="12" fill="#2a75d3" stroke="#f3ece1" stroke-width="2"/>
          <rect x="40" y="18" width="76" height="48" rx="4" fill="#12161d" stroke="#e5c67e" stroke-width="1.6"/>
          <circle cx="20" cy="30" r="5" fill="#1c1a19"/>
          <circle cx="136" cy="52" r="5" fill="#1c1a19"/>
          <text x="78" y="46" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#74f0ad">RCM OK</text>
        </svg>
      `;
    }
    if (kind === '3ds') {
      return `
        <svg viewBox="0 0 156 84" width="146" height="78" fill="none" aria-hidden="true">
          <rect x="26" y="6" width="104" height="36" rx="7" fill="#141c26" stroke="#9be8ef" stroke-width="2"/>
          <rect x="38" y="12" width="80" height="24" rx="3" fill="#0d131a" stroke="#4fe3e8" stroke-width="1.3"/>
          <text x="78" y="28" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">5 8 7 1 4</text>
          <circle cx="123" cy="18" r="2.5" fill="#3ce093"/>
          <rect x="32" y="46" width="92" height="32" rx="7" fill="#dce7f2" stroke="#141c26" stroke-width="2"/>
          <rect x="52" y="52" width="52" height="20" rx="3" fill="#ffffff" stroke="#00707c" stroke-width="1.5"/>
          <circle cx="42" cy="62" r="5" fill="#7c8ea3"/>
          <circle cx="114" cy="58" r="2.2" fill="#141c26"/>
          <circle cx="114" cy="66" r="2.2" fill="#141c26"/>
        </svg>
      `;
    }
    if (kind === 'magnethax') {
      return `
        <svg viewBox="0 0 156 84" width="146" height="78" fill="none" aria-hidden="true">
          <rect x="20" y="5" width="116" height="36" rx="7" fill="#0b1324" stroke="#2dd4bf" stroke-width="2"/>
          <rect x="28" y="11" width="100" height="8" rx="2" fill="#162440"/>
          <text x="78" y="17.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.5" font-weight="700" fill="#2dd4bf">MAGNETHAX 2027</text>
          <rect x="28" y="23" width="60" height="11" rx="2" fill="#162440" stroke="#334e7b" stroke-width="1"/>
          <rect x="92" y="23" width="36" height="11" rx="2" fill="#162440" stroke="#2dd4bf" stroke-width="1"/>
          <rect x="30" y="45" width="96" height="34" rx="7" fill="#0b1324" stroke="#38bdf8" stroke-width="2"/>
          <rect x="38" y="50" width="36" height="10" rx="2" fill="#243b68" stroke="#2dd4bf" stroke-width="1.3"/>
          <rect x="82" y="50" width="36" height="10" rx="2" fill="#1a2b4c" stroke="#38bdf8" stroke-width="1"/>
          <rect x="38" y="64" width="36" height="10" rx="2" fill="#1a2b4c" stroke="#818cf8" stroke-width="1"/>
          <rect x="82" y="64" width="36" height="10" rx="2" fill="#1a2b4c" stroke="#4ade80" stroke-width="1"/>
        </svg>
      `;
    }
    if (kind === 'twilight') {
      return `
        <svg viewBox="0 0 156 84" width="146" height="78" fill="none" aria-hidden="true">
          <rect x="24" y="10" width="108" height="64" rx="10" fill="#191d2b" stroke="#e2e8f0" stroke-width="2"/>
          <rect x="34" y="18" width="88" height="30" rx="5" fill="#272c42" stroke="#818cf8" stroke-width="1.6"/>
          <text x="78" y="36" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#f8fafc">TWiLight++</text>
          <circle cx="54" cy="60" r="4.5" fill="#d92638"/>
          <circle cx="70" cy="60" r="4.5" fill="#d99b00"/>
          <circle cx="86" cy="60" r="4.5" fill="#168a51"/>
          <circle cx="102" cy="60" r="4.5" fill="#225fd1"/>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 156 84" width="146" height="78" fill="none" aria-hidden="true">
        <rect x="24" y="12" width="108" height="60" rx="8" stroke="#9aa4b5" stroke-width="2" stroke-dasharray="5 4"/>
        <path d="M78 30v24M66 42h24" stroke="#f3c868" stroke-width="2.5" stroke-linecap="round"/>
      </svg>
    `;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderTools() {
    const tools = window.NINTENDO_TOOLS || [];
    const activeCount = tools.filter((t) => t.status === 'ready').length;
    statActive.textContent = String(activeCount);

    const query = searchInput.value.trim().toLowerCase();
    const filtered = tools.filter((tool) => {
      if (activeFilter !== 'all' && !tool.categories.includes(activeFilter)) return false;
      if (!query) return true;
      const hay = `${tool.title} ${tool.consoleLabel} ${tool.description} ${tool.features.join(' ')}`.toLowerCase();
      return hay.includes(query);
    });

    if (filtered.length === 0) {
      grid.innerHTML =
        '<div class="empty-state">No hay herramientas que coincidan con tu búsqueda. Prueba con «Switch», «3DS» o cambia el filtro.</div>';
      return;
    }

    grid.innerHTML = filtered
      .map((tool) => {
        const isReady = tool.status === 'ready';
        const featuresHtml = tool.features
          .map((f) => `<li>${escapeHtml(f)}</li>`)
          .join('');

        const actionHtml = isReady
          ? `
            <a href="${escapeHtml(tool.href)}" class="launch-link" data-accent="${escapeHtml(tool.accent)}">
              <span>Abrir herramienta</span>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6"/>
              </svg>
            </a>
          `
          : `<span class="launch-disabled">En preparación · Slot listo</span>`;

        return `
          <article class="tool-tile ${isReady ? '' : 'is-upcoming'}">
            <div class="tile-art" data-theme="${escapeHtml(tool.theme)}">
              <span class="tile-slot-tag">${escapeHtml(tool.slot)}</span>
              <div class="tile-svg-wrap">${artworkSvg(tool.artwork)}</div>
            </div>
            <div class="tile-body">
              <div class="tile-meta">
                <span class="console-tag">${escapeHtml(tool.consoleLabel)}</span>
                <span class="status-badge ${isReady ? 'is-ready' : 'is-soon'}">
                  ${isReady ? 'Disponible' : 'Próximamente'}
                </span>
              </div>
              <h3 class="tile-title">${escapeHtml(tool.title)}</h3>
              <p class="tile-desc">${escapeHtml(tool.description)}</p>
              <ul class="tile-features" role="list">${featuresHtml}</ul>
              <div class="tile-footer">${actionHtml}</div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  searchInput.addEventListener('input', renderTools);

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      playBeep(780, 0.05);
      renderTools();
    });
  });

  grid.addEventListener('click', (e) => {
    if (e.target.closest('.launch-link')) {
      playBeep(987.77, 0.07);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (
      e.key === '/' &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
    ) {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
  });

  renderTools();
})();
