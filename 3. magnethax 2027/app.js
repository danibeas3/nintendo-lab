(() => {
  const TOOL_INFO = {
    release: {
      title: 'Liberar 3DS - MagnetHax 2027',
      desc: 'Menú gráfico propio Paso 1 (Boot9Strap 1.4 vía SafeB9SInstaller) y Paso 2 (Luma3DS v13.5 ESP + Apps) con retorno automático al Paso 2.',
      badge: 'Instalador oficial · Confirmación paso a paso',
      accent: 'teal'
    },
    recover: {
      title: 'Recuperar - DR Recovery 2027',
      desc: 'Solucionar pantalla negra (reversible + Deshacer), comprobar imágenes CTRTransfer y herramientas avanzadas [EXP] sobre motor GodMode9.',
      badge: 'DR Recovery 2027 · Protecciones activas',
      accent: 'blue'
    },
    backup: {
      title: 'Copias - NAND y archivos',
      desc: 'Rescate rápido de 7 archivos únicos de identidad, copia completa SysNAND verificada por SHA-256 y visor de copias guardadas en la SD.',
      badge: 'Escritura en SD · Nunca sobrescribe copias',
      accent: 'indigo'
    },
    diag: {
      title: 'Diagnóstico - Estado de consola',
      desc: 'Comprueba modelo, Boot9Strap en FIRM0/FIRM1, Luma en CTRNAND, batería (mV y °C), cargador, reloj solo lectura y prueba R/W de SD.',
      badge: 'Solo lectura · No modifica tu consola',
      accent: 'green'
    },
    tools: {
      title: 'Avanzadas - Otras utilidades',
      desc: 'GM9Megascript traducido al español, explorador dinámico de otros scripts .gm9, DR Recovery en modo texto y explorador clásico GodMode9.',
      badge: 'Herramientas de taller unificadas',
      accent: 'amber'
    },
    power: {
      title: 'Energía - Reiniciar / Apagar',
      desc: 'Reinicia hacia Luma3DS / Menú HOME, apaga de forma segura para retirar la SD o sal directamente al explorador clásico de GodMode9.',
      badge: 'Control seguro · Confirmación previa',
      accent: 'red'
    }
  };

  const cards = document.querySelectorAll('.ds-card');
  const titleEl = document.getElementById('preview-title');
  const descEl = document.getElementById('preview-desc');
  const badgeEl = document.getElementById('preview-badge');
  const cardEl = document.getElementById('preview-context');

  cards.forEach((btn) => {
    btn.addEventListener('click', () => {
      const info = TOOL_INFO[btn.dataset.tool];
      if (!info) return;

      cards.forEach((b) => b.classList.toggle('is-active', b === btn));
      titleEl.textContent = info.title;
      descEl.textContent = info.desc;
      badgeEl.textContent = info.badge;
      cardEl.dataset.accent = info.accent;
    });
  });
})();
