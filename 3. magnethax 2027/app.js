(() => {
  // Simulador interactivo fiel a MagnetHax 2027 - Graphic Edition v1.0.1
  // Reproduce el menu principal 2x3, los 6 submenus reales, proteccion 2-toques,
  // dialogos tactiles y salida al explorador clasico de GodMode9.

  const MAIN_ITEMS = [
    {
      id: 'release',
      title: 'Liberar 3DS',
      sub: 'MagnetHax',
      fullTitle: 'Liberar 3DS - MagnetHax 2027',
      desc: 'Instala Boot9Strap 1.4, Luma3DS v13.5 ESP y apps. Menú gráfico propio Paso 1 y Paso 2 con retorno automático.',
      badge: 'Instalador oficial · Confirmación paso a paso',
      accent: 'teal',
      items: [
        {
          id: 'paso1',
          title: 'Paso 1 - Instalar Boot9Strap 1.4',
          sub: 'Verifica SHA-256 y abre SafeB9SInstaller',
          desc: 'Verifica boot9strap.firm por SHA-256 y abre SafeB9SInstaller oficial. Al reiniciar volverás directo aquí con el foco en el Paso 2.',
          when: 'Primer paso al liberar una Nintendo 3DS / 2DS virgen.',
          modifies: 'Boot9Strap 1.4 (mediante SafeB9SInstaller oficial).',
          accent: 'teal',
          actionMsg: 'En la consola real:\n1. Verifica SHA-256 de boot9strap.firm.\n2. Copia 0:/boot9strap y lanza SafeB9SInstaller.\n3. Al reiniciar, vuelve DIRECTO a este menú enfocado en el Paso 2.'
        },
        {
          id: 'paso2',
          title: 'Paso 2 - Instalar Luma3DS + Apps',
          sub: 'Luma3DS v13.5 ESP, GodMode9 y aplicaciones',
          desc: 'Instala Luma3DS v13.5 en español (en SD y CTRNAND), GodMode9 y las aplicaciones de taller, realizando limpieza segura.',
          when: 'Justo después de completar el Paso 1 (Boot9Strap 1.4).',
          modifies: 'SD (0:/boot.firm), CTRNAND (1:/) y aplicaciones en A:/.',
          accent: 'green',
          actionMsg: 'En la consola real:\n1. Instala Luma3DS v13.5 ESP en SD y CTRNAND.\n2. Instala GodMode9 Graphic Edition en 1:/rw/luma/payloads/.\n3. Instala las apps, limpia temporales y reinicia al Menú HOME.'
        },
        {
          id: 'check_files',
          title: 'Comprobar archivos de MagnetHax',
          sub: 'Verifica TR_MagnetHax, B9S y Luma en SD',
          desc: 'Comprueba en solo lectura que todos los archivos críticos del instalador están presentes en la tarjeta SD.',
          when: 'Antes de empezar una liberación o si dudas de la SD.',
          modifies: 'NADA (solo lectura).',
          accent: 'blue',
          actionMsg: '[OK] Script Paso 1 (MagnetHax_Paso1.gm9)\n[OK] Script Paso 2 (MagnetHax_Paso2.gm9)\n[OK] Boot9Strap 1.4 + Hash .sha\n[OK] SafeB9SInstaller (MagnetHax.firm)\n[OK] Luma3DS v13.5 ESP + Payload GodMode9\n\nRESULTADO: Paquete MagnetHax completo y listo.'
        },
        {
          id: 'guide',
          title: 'Guía rápida de liberación',
          sub: 'Resumen paso a paso en español',
          desc: 'Explica en lenguaje sencillo el proceso de liberación paso a paso y el arranque posterior con Luma3DS.',
          when: 'Si es tu primera vez liberando una 3DS o 2DS.',
          modifies: 'NADA (solo lectura).',
          accent: 'indigo',
          actionMsg: 'PASO 1: Instala Boot9Strap 1.4 con SafeB9SInstaller.\nPASO 2: Al reiniciar, entra directo al Paso 2 para instalar Luma3DS v13.5 ESP y apps.\nFINAL: Encendido normal -> Menú HOME. START+POWER -> esta interfaz gráfica.'
        }
      ]
    },
    {
      id: 'recover',
      title: 'Recuperar',
      sub: 'Reparar sistema',
      fullTitle: 'Recuperar - DR Recovery 2027',
      desc: 'Pantalla negra reversible con Deshacer, comprobación de imágenes CTRTransfer y herramientas avanzadas.',
      badge: 'DR Recovery 2027 · Protecciones activas',
      accent: 'blue',
      items: [
        {
          id: 'black_screen',
          title: 'Solucionar pantalla negra',
          sub: 'Reparaciones reversibles + Deshacer',
          desc: 'Resuelve fallos de configuración de Luma, extdata del Menú HOME y problemas de arranque guardando copia Deshacer.',
          when: 'Si la consola enciende pero queda en pantalla negra.',
          modifies: 'Configuración en SD (con copia Deshacer) o CTRNAND si lo autorizas.',
          accent: 'blue',
          actionMsg: 'Niveles reversibles disponibles:\n1. Restablecer 0:/luma/config.ini (con Deshacer)\n2. Limpiar extdata del Menú HOME\n3. Reparar Luma en SD / CTRNAND\n4. Deshacer último cambio'
        },
        {
          id: 'verify_ctr',
          title: 'Comprobar imagen de recuperación',
          sub: 'Revisa archivos .bin y .sha en 0:/gm9/in/',
          desc: 'Analiza integridad SHA-256, modelo (Old/New), región y procedencia antes de cualquier reparación.',
          when: 'Antes de intentar un CTRTransfer.',
          modifies: 'NADA (solo lectura).',
          accent: 'green',
          actionMsg: 'Escanea 0:/gm9/in/ y bloquea automáticamente:\n- Imágenes de modelo distinto (Old vs New)\n- Imágenes de región incompatible\n- Imágenes sin .sha o con hash distinto'
        },
        {
          id: 'ctr_transfer',
          title: 'Reparar sistema (CTRTransfer)',
          sub: 'Recuperación profunda del sistema operativo',
          desc: 'Pre-valida batería (>=50% + cargador), modelo, región e imagen antes de delegar en el motor nativo de GodMode9.',
          when: 'Solo si la consola tiene brick grave y pantalla negra no lo resolvió.',
          modifies: 'Sistema operativo (CTRNAND), preservando identidad de hardware.',
          experimental: true,
          accent: 'amber',
          actionMsg: '[EXPERIMENTAL] Pendiente de prueba física en consola averiada.\nRequisitos obligatorios: batería >= 50% + cargador conectado + imagen verificada en 0:/gm9/in/.'
        },
        {
          id: 'nand_restore',
          title: 'Restaurar copia SysNAND',
          sub: 'Restaura un backup .bin de ESTA consola',
          desc: 'Valida identidad criptográfica y SHA-256 de una copia propia antes de delegar en Restore SysNAND (safe).',
          when: 'Si tienes una copia válida previa de esta misma consola.',
          modifies: 'SysNAND (conservando Boot9Strap en modo safe).',
          experimental: true,
          accent: 'red',
          actionMsg: '[EXPERIMENTAL] Pendiente de prueba física.\nSolo acepta backups .bin pertenecientes al número de serie de ESTA misma consola y exige cargador.'
        }
      ]
    },
    {
      id: 'backup',
      title: 'Copias',
      sub: 'NAND y archivos',
      fullTitle: 'Copias - NAND y archivos',
      desc: 'Rescate rápido de 7 archivos únicos, copia completa SysNAND verificada por SHA-256 y visor de copias.',
      badge: 'Escritura en SD · Nunca sobrescribe copias',
      accent: 'indigo',
      items: [
        {
          id: 'quick_rescue',
          title: 'Guardar archivos esenciales (rápido)',
          sub: '~35 MiB · ~30 s · 7 archivos de identidad',
          desc: 'Copia SecureInfo, movable.sed, LocalFriendCodeSeed, HWCAL, ticket.db y essential.exefs verificados con SHA-256.',
          when: 'Siempre recomendable antes de cualquier reparación.',
          modifies: 'NADA en la consola (solo guarda en 0:/gm9/out/).',
          accent: 'teal',
          actionMsg: 'Rescate verificado en Old 3DS EUR (~32 s):\nGuarda 7 archivos únicos + resumen_rescate.txt con hashes SHA-256 completos.'
        },
        {
          id: 'full_nand',
          title: 'Crear copia completa SysNAND',
          sub: 'Recomendada · ~943 MiB / ~1.2 GiB · SHA-256',
          desc: 'Crea respaldo completo verificado por SHA-256 usando archivo temporal .tmp y sin sobrescribir copias previas.',
          when: 'Antes de cambios importantes o al entregar una consola.',
          modifies: 'NADA en la consola (requiere >=40% batería o cargador).',
          accent: 'indigo',
          actionMsg: 'Backup verificado en Old 3DS EUR (943 MiB en ~3 min 55 s):\nGenera .bin + .bin.sha en 0:/gm9/out/ con tu número de serie.'
        },
        {
          id: 'part_nand',
          title: 'Copia por particiones (avanzado)',
          sub: 'Respaldo selectivo si la NAND tiene errores',
          desc: 'Permite rescatar particiones clave por separado si una copia completa falla por sectores dañados.',
          when: 'Solo si el respaldo completo da error de lectura.',
          modifies: 'NADA en la consola (solo guarda en SD).',
          accent: 'amber',
          actionMsg: 'Respalda por separado FIRM0, FIRM1, CTRNAND y TWLN si la NAND completa presenta sectores ilegibles.'
        },
        {
          id: 'list_backups',
          title: 'Ver copias guardadas en la SD',
          sub: 'Lista backups .bin y rescates en 0:/gm9/out/',
          desc: 'Muestra copias existentes, tamaño, si tienen archivo .sha y si pertenecen a esta consola.',
          when: 'Para comprobar si ya tienes copia antes de hacer otra.',
          modifies: 'NADA (solo lectura).',
          accent: 'green',
          actionMsg: '[NAND] 261220_SEF11114876_sysnand.bin\n       943.00 MiB | ESTA CONSOLA | SHA OK\n[RESC] rescate_SEF11114876_261220 (ESTA CONSOLA)'
        }
      ]
    },
    {
      id: 'diag',
      title: 'Diagnóstico',
      sub: 'Estado de consola',
      fullTitle: 'Diagnóstico - Estado de consola',
      desc: 'Comprueba modelo, Boot9Strap, batería, cargador, reloj y estado real de tu tarjeta SD.',
      badge: 'Solo lectura · No modifica tu consola',
      accent: 'green',
      items: [
        {
          id: 'diag_full',
          title: 'Comprobar mi consola (completo)',
          sub: 'Hardware, B9S, Luma, batería y tarjeta SD',
          desc: 'Ejecuta un chequeo integral de solo lectura y guarda informe técnico completo en 0:/gm9/out/.',
          when: 'Al recibir una consola en taller o detectar un fallo.',
          modifies: 'Solo guarda el informe .txt en 0:/gm9/out/.',
          accent: 'green',
          actionMsg: 'Modelo: Old 3DS (EUR) · Serie: SEF11114876\nFIRM0/FIRM1: Boot9Strap 1.4 [OK]\nLuma 1:/: Detectado [OK]\nBatería: 84% · 4020 mV · 27 °C · Cargando\nSD R/W: Correcto'
        },
        {
          id: 'diag_combined',
          title: 'Comprobar consola + imagen sistema',
          sub: 'Diagnóstico completo + escaneo 0:/gm9/in/',
          desc: 'Combina el diagnóstico de hardware con la validación automática de imágenes CTRTransfer en la SD.',
          when: 'Antes de preparar una recuperación CTRTransfer.',
          modifies: 'Solo guarda el informe .txt en 0:/gm9/out/.',
          accent: 'blue',
          actionMsg: 'Ejecuta el diagnóstico completo y destaca al final si alguna imagen de 0:/gm9/in/ está bloqueada o lista.'
        },
        {
          id: 'hw_info',
          title: 'Batería, reloj y versión',
          sub: 'Voltaje, temperatura, SD y versiones',
          desc: 'Muestra en pantalla el estado en vivo de energía, SD, reloj interno (solo lectura) y versiones.',
          when: 'Para consultar rápido energía, cargador o número de serie.',
          modifies: 'NADA (solo lectura).',
          accent: 'teal',
          actionMsg: 'MagnetHax 2027 Graphic Edition v1.0\nSerie: SEF11114876 · Inicio: ntrboot\nBatería: 84% (Cargando) · 4020 mV · 27 °C\nReloj interno: Solo lectura'
        }
      ]
    },
    {
      id: 'tools',
      title: 'Avanzadas',
      sub: 'Otras utilidades',
      fullTitle: 'Avanzadas - Otras utilidades',
      desc: 'GM9Megascript ESP, otros scripts .gm9, DR Recovery en modo texto y explorador GodMode9.',
      badge: 'Herramientas de taller unificadas',
      accent: 'amber',
      items: [
        {
          id: 'megascript',
          title: 'GM9Megascript (en español)',
          sub: 'Utilidades clásicas de GodMode9 traducidas',
          desc: 'Abre GM9Megascript traducido por DR Tutoriales directamente desde la interfaz gráfica.',
          when: 'Para operaciones avanzadas específicas de GodMode9.',
          modifies: 'Según la herramienta que elijas y confirmes.',
          accent: 'amber',
          actionMsg: 'Ejecuta 0:/gm9/scripts/GM9Megascript.gm9 mediante gfx.run_gm9() con permisos reseteados a PERM_BASE.'
        },
        {
          id: 'other_gm9',
          title: 'Otros scripts .gm9 de la SD',
          sub: 'Explora y ejecuta scripts en 0:/gm9/scripts/',
          desc: 'Lista todos los scripts .gm9 de la SD y permite lanzarlos con confirmación gráfica.',
          when: 'Si añadiste scripts personalizados en 0:/gm9/scripts/.',
          modifies: 'Según el script ejecutado.',
          accent: 'blue',
          actionMsg: 'Scripts detectados en 0:/gm9/scripts/:\n- DRTutoriales_Instalador_2027.gm9\n- MagnetHax_Paso1.gm9\n- MagnetHax_Paso2.gm9\n- GM9Megascript.gm9'
        },
        {
          id: 'classic_recovery',
          title: 'DR Recovery (modo texto clásico)',
          sub: 'Interfaz terminal original v1.0',
          desc: 'Ejecuta DR_Recovery_2027.lua con los diálogos clásicos de GodMode9.',
          when: 'Como alternativa clásica en modo texto.',
          modifies: 'Según la opción elegida.',
          accent: 'indigo',
          actionMsg: 'Restaura temporalmente la UI clásica de texto para DR_Recovery_2027.lua y al salir vuelve aquí.'
        },
        {
          id: 'exit_gm9',
          title: 'Abrir explorador clásico GodMode9',
          sub: 'Cierra la interfaz gráfica sin reiniciar',
          desc: 'Sale limpiamente al explorador tradicional de archivos de GodMode9 v2.2.3.',
          when: 'Para navegar manualmente por S:/, 0:/ o 1:/.',
          modifies: 'NADA.',
          accent: 'teal',
          openGm9: true
        }
      ]
    },
    {
      id: 'power',
      title: 'Energía',
      sub: 'Reiniciar / Apagar',
      fullTitle: 'Energía - Reiniciar / Apagar',
      desc: 'Reinicia o apaga de forma segura, o entra al explorador clásico de GodMode9.',
      badge: 'Control seguro · Confirmación previa',
      accent: 'red',
      items: [
        {
          id: 'reboot',
          title: 'Reiniciar consola',
          sub: 'Reinicia hacia Luma3DS / Menú HOME',
          desc: 'Reinicia tu Nintendo 3DS / 2DS de forma limpia y segura previa confirmación.',
          when: 'Al terminar una liberación, diagnóstico o copia.',
          modifies: 'NADA.',
          accent: 'blue',
          actionMsg: 'Confirmación en consola real:\n«¿Seguro que deseas reiniciar la consola ahora?»\n[B] Cancelar  |  [A] Sí, seguir'
        },
        {
          id: 'poweroff',
          title: 'Apagar consola',
          sub: 'Apagado seguro para retirar la tarjeta SD',
          desc: 'Apaga completamente la consola para extraer la tarjeta SD sin riesgo.',
          when: 'Antes de sacar la tarjeta SD para conectarla al PC.',
          modifies: 'NADA.',
          accent: 'red',
          actionMsg: 'Confirmación en consola real:\n«¿Seguro que deseas apagar la consola ahora?»\n[B] Cancelar  |  [A] Sí, seguir'
        },
        {
          id: 'exit_gm9',
          title: 'Salir al explorador clásico GodMode9',
          sub: 'Acceso directo a unidades y menús GM9',
          desc: 'Cierra esta interfaz gráfica y abre el explorador de archivos clásico de GodMode9.',
          when: 'Para tareas manuales avanzadas en GodMode9.',
          modifies: 'NADA.',
          accent: 'teal',
          openGm9: true
        }
      ]
    }
  ];

  const topEl = document.getElementById('ds-top-screen');
  const botEl = document.getElementById('ds-bot-screen');
  if (!topEl || !botEl) return;

  // Estado del simulador: 'main' | 'submenu' | 'dialog' | 'gm9'
  const state = {
    view: 'main',
    mainFocus: 0,
    subFocus: 0,
    activeDialog: null
  };

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function renderTopMain() {
    const item = MAIN_ITEMS[state.mainFocus];
    topEl.innerHTML = `
      <div class="ds-top-header">
        <div class="ds-logo-mark" aria-hidden="true">DR</div>
        <div class="ds-header-titles">
          <strong>MagnetHax 2027</strong>
          <span>Graphic Edition · DR Tutoriales</span>
        </div>
        <span class="ds-ver-pill">v1.0</span>
      </div>

      <div class="ds-console-bar">
        <div>
          <strong>Old 3DS · EUR</strong> <span class="ds-tag">[ntrboot]</span>
          <div class="ds-muted">Serie: SEF11114876</div>
        </div>
        <div class="ds-bat-box">
          <span class="ds-bat-pct">84%</span>
          <span class="ds-bat-sub">Cargando</span>
        </div>
      </div>

      <div class="ds-sd-bar">
        <div class="ds-sd-labels">
          <strong>SD usada: 12%</strong>
          <span>Libre: 28.00 GiB / 32.00 GiB</span>
        </div>
        <div class="ds-progress-track"><span style="width: 12%"></span></div>
      </div>

      <div class="ds-context-card" data-accent="${item.accent}">
        <strong>${esc(item.fullTitle)}</strong>
        <p>${esc(item.desc)}</p>
        <span class="ds-context-badge">${esc(item.badge)}</span>
      </div>
    `;
  }

  function renderBotMain() {
    const cardsHtml = MAIN_ITEMS.map((item, idx) => `
      <button type="button" class="ds-card ${idx === state.mainFocus ? 'is-active' : ''}" data-idx="${idx}" data-accent="${item.accent}">
        <strong>${esc(item.title)}</strong>
        <span>${esc(item.sub)}</span>
      </button>
    `).join('');

    botEl.innerHTML = `
      <div class="ds-bot-header">1.er toque: elegir · 2.º toque o Enter: abrir</div>
      <div class="ds-card-grid" role="group" aria-label="Menú principal MagnetHax 2027">${cardsHtml}</div>
      <div class="ds-bot-footer">
        <span>DRTutoriales · ARM9</span>
        <button type="button" class="ds-exit-pill" data-action="gm9">Salir a GM9</button>
      </div>
    `;
  }

  function renderSubmenu() {
    const cat = MAIN_ITEMS[state.mainFocus];
    const sub = cat.items[state.subFocus];

    topEl.innerHTML = `
      <div class="ds-top-status">
        <div class="ds-status-bar" data-accent="${sub.accent || cat.accent}">
          <strong>${esc(cat.title)} - ${esc(sub.title)}</strong>
          <span class="ds-tag">DR Tutoriales</span>
        </div>
        <div class="ds-status-panel" data-accent="${sub.accent || cat.accent}">
          <p>${esc(sub.desc)}</p>
          <div class="ds-status-meta"><strong>Cuándo usar:</strong> ${esc(sub.when)}</div>
          <div class="ds-status-meta"><strong>Modifica:</strong> ${esc(sub.modifies)}</div>
          ${sub.experimental ? '<div class="ds-status-exp">[EXPERIMENTAL] Pendiente de validación física.</div>' : ''}
        </div>
      </div>
    `;

    const listHtml = cat.items.map((it, idx) => `
      <button type="button" class="ds-sub-item ${idx === state.subFocus ? 'is-active' : ''}" data-sub-idx="${idx}" data-accent="${it.accent || cat.accent}">
        <div class="ds-sub-row">
          <strong>${esc(it.title)}</strong>
          ${it.experimental ? '<span class="ds-exp-tag">[EXP]</span>' : ''}
        </div>
        <span class="ds-sub-desc">${esc(it.sub)}</span>
      </button>
    `).join('');

    botEl.innerHTML = `
      <div class="ds-bot-header">${esc(cat.fullTitle)}</div>
      <div class="ds-submenu-list" role="group" aria-label="Submenú ${esc(cat.title)}">${listHtml}</div>
      <div class="ds-bot-footer">
        <span>${state.subFocus + 1}/${cat.items.length} · 2.º toque abre</span>
        <button type="button" class="ds-exit-pill" data-action="back">Volver (B)</button>
      </div>
    `;
  }

  function renderDialog() {
    const cat = MAIN_ITEMS[state.mainFocus];
    const sub = cat.items[state.subFocus];
    topEl.innerHTML = `
      <div class="ds-top-status">
        <div class="ds-status-bar" data-accent="${sub.accent || cat.accent}">
          <strong>${esc(sub.title)}</strong>
          <span class="ds-tag">Vista previa</span>
        </div>
        <div class="ds-status-panel" data-accent="${sub.accent || cat.accent}">
          <strong>Simulación de acción real en consola</strong>
          <p>${esc(sub.desc)}</p>
          <div class="ds-status-meta"><strong>Modifica:</strong> ${esc(sub.modifies)}</div>
        </div>
      </div>
    `;

    botEl.innerHTML = `
      <div class="ds-bot-header">${esc(sub.title)}</div>
      <div class="ds-dialog-box">
        <div class="ds-dialog-panel">${esc(sub.actionMsg)}</div>
        <div class="ds-dialog-actions">
          <button type="button" class="ds-dialog-btn" data-action="close-dialog">[A / B] Volver al submenú</button>
        </div>
      </div>
      <div class="ds-bot-footer">
        <span>Simulador web interactivo</span>
        <button type="button" class="ds-exit-pill" data-action="home">Inicio</button>
      </div>
    `;
  }

  function renderGm9Classic() {
    topEl.innerHTML = `
      <div class="ds-gm9-classic">
        <div>[root] GodMode9 v2.2.3 (Español)</div>
        <div>--------------------------------------</div>
        <div class="gm9-sel">[0:] SDCARD (FAT32)</div>
        <div>[1:] SYSNAND CTRNAND</div>
        <div>[2:] SYSNAND TWLN</div>
        <div>[S:] SYSNAND VIRTUAL</div>
        <div>[A:] SYSNAND SD</div>
        <div>[M:] MEMORY VIRTUAL</div>
      </div>
    `;

    botEl.innerHTML = `
      <div class="ds-bot-header">Explorador clásico de GodMode9</div>
      <div class="ds-dialog-box">
        <div class="ds-dialog-panel">Al pulsar [Salir a GM9] (o mantener R al encender), entras al explorador clásico de GodMode9 v2.2.3 sin reiniciar la consola.</div>
        <div class="ds-dialog-actions">
          <button type="button" class="ds-dialog-btn" data-action="home">Volver a Graphic Edition</button>
        </div>
      </div>
      <div class="ds-bot-footer">
        <span>GodMode9 v2.2.3 ESP</span>
        <span>0:/gm9/</span>
      </div>
    `;
  }

  function render() {
    if (state.view === 'main') {
      renderTopMain();
      renderBotMain();
    } else if (state.view === 'submenu') {
      renderSubmenu();
    } else if (state.view === 'dialog') {
      renderDialog();
    } else if (state.view === 'gm9') {
      renderGm9Classic();
    }
  }

  botEl.addEventListener('click', (e) => {
    const actionBtn = e.target.closest('[data-action]');
    if (actionBtn) {
      const act = actionBtn.dataset.action;
      if (act === 'gm9') state.view = 'gm9';
      else if (act === 'back' || act === 'home') state.view = 'main';
      else if (act === 'close-dialog') state.view = 'submenu';
      render();
      return;
    }

    const mainCard = e.target.closest('.ds-card');
    if (mainCard && state.view === 'main') {
      const idx = Number(mainCard.dataset.idx);
      if (idx !== state.mainFocus) {
        state.mainFocus = idx;
      } else {
        state.subFocus = 0;
        state.view = 'submenu';
      }
      render();
      return;
    }

    const subItem = e.target.closest('.ds-sub-item');
    if (subItem && state.view === 'submenu') {
      const sidx = Number(subItem.dataset.subIdx);
      if (sidx !== state.subFocus) {
        state.subFocus = sidx;
      } else {
        const chosen = MAIN_ITEMS[state.mainFocus].items[sidx];
        if (chosen.openGm9) state.view = 'gm9';
        else state.view = 'dialog';
      }
      render();
    }
  });

  // Navegacion opcional con teclado cuando el usuario interactua con el simulador
  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter', 'Escape'].includes(e.key)) return;
    if (!document.getElementById('ds-simulator')?.contains(document.activeElement)) return;

    e.preventDefault();
    if (state.view === 'main') {
      if (e.key === 'ArrowRight') state.mainFocus = (state.mainFocus + 1) % MAIN_ITEMS.length;
      else if (e.key === 'ArrowLeft') state.mainFocus = (state.mainFocus + MAIN_ITEMS.length - 1) % MAIN_ITEMS.length;
      else if (e.key === 'ArrowDown') state.mainFocus = (state.mainFocus + 2) % MAIN_ITEMS.length;
      else if (e.key === 'ArrowUp') state.mainFocus = (state.mainFocus + MAIN_ITEMS.length - 2) % MAIN_ITEMS.length;
      else if (e.key === 'Enter') { state.subFocus = 0; state.view = 'submenu'; }
      else if (e.key === 'Escape') state.view = 'gm9';
    } else if (state.view === 'submenu') {
      const len = MAIN_ITEMS[state.mainFocus].items.length;
      if (e.key === 'ArrowDown') state.subFocus = (state.subFocus + 1) % len;
      else if (e.key === 'ArrowUp') state.subFocus = (state.subFocus + len - 1) % len;
      else if (e.key === 'Enter') {
        const chosen = MAIN_ITEMS[state.mainFocus].items[state.subFocus];
        state.view = chosen.openGm9 ? 'gm9' : 'dialog';
      } else if (e.key === 'Escape') state.view = 'main';
    } else if (state.view === 'dialog') {
      if (e.key === 'Enter' || e.key === 'Escape') state.view = 'submenu';
    } else if (state.view === 'gm9') {
      if (e.key === 'Enter' || e.key === 'Escape') state.view = 'main';
    }
    render();
  });

  render();
})();
