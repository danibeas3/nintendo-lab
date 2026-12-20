(() => {
  const SYSTEMS = [
    {
      name: 'Nintendo DS / DSi',
      cat: 'portatil',
      path: '0:/roms/nds/',
      exts: '.nds, .dsi',
      engine: 'nds-bootstrap (Nativo)'
    },
    {
      name: 'Game Boy Advance',
      cat: 'portatil',
      path: '0:/roms/gba/',
      exts: '.gba',
      engine: 'GBARunner2 / 3'
    },
    {
      name: 'Game Boy / Color',
      cat: 'portatil',
      path: '0:/roms/gb/',
      exts: '.gb, .gbc',
      engine: 'GameYob'
    },
    {
      name: 'Nintendo NES',
      cat: 'sobremesa',
      path: '0:/roms/nes/',
      exts: '.nes',
      engine: 'nesDS'
    },
    {
      name: 'Super Nintendo (SNES)',
      cat: 'sobremesa',
      path: '0:/roms/snes/',
      exts: '.sfc, .smc',
      engine: 'SNEmulDS'
    },
    {
      name: 'SEGA Mega Drive',
      cat: 'sega',
      path: '0:/roms/gen/',
      exts: '.gen, .md, .bin',
      engine: 'jEnesisDS / PicoDrive'
    },
    {
      name: 'SEGA Master System',
      cat: 'sega',
      path: '0:/roms/sms/',
      exts: '.sms',
      engine: 'S8DS'
    },
    {
      name: 'SEGA Game Gear',
      cat: 'sega',
      path: '0:/roms/gg/',
      exts: '.gg',
      engine: 'S8DS'
    }
  ];

  const grid = document.getElementById('roms-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  let activeCat = 'all';

  function render() {
    const list = activeCat === 'all' ? SYSTEMS : SYSTEMS.filter((s) => s.cat === activeCat);
    grid.innerHTML = list
      .map(
        (s) => `
          <article class="rom-card">
            <div class="rom-head">
              <h3>${s.name}</h3>
              <span class="rom-engine">${s.engine}</span>
            </div>
            <p class="rom-exts">Extensiones: <code>${s.exts}</code></p>
            <button type="button" class="copy-path-btn" data-path="${s.path}">
              <span>${s.path}</span>
              <span class="copy-tag">Copiar</span>
            </button>
          </article>
        `
      )
      .join('');
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      render();
    });
  });

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.copy-path-btn');
    if (!btn) return;
    const path = btn.dataset.path;
    const tag = btn.querySelector('.copy-tag');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(path).then(() => {
        tag.textContent = '¡Copiado!';
        setTimeout(() => {
          tag.textContent = 'Copiar';
        }, 1400);
      }).catch(() => {});
    }
  });

  render();
})();
