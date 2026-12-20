/**
 * Nintendo Lab — Tools Registry
 * Para añadir una nueva herramienta a la lanzadera, basta con agregar un objeto a este array.
 */

window.NINTENDO_TOOLS = [
  {
    id: 'switch-check',
    slot: 'CART-01',
    title: 'Switch Check',
    consoleLabel: 'Nintendo Switch',
    categories: ['switch'],
    status: 'ready',
    theme: 'famicom',
    accent: 'famicom',
    href: './1. switch vulnerable/index.html',
    description:
      'Comprueba al instante si una Nintendo Switch es vulnerable al exploit RCM (Fusée Gelée), posiblemente parcheada o parcheada de fábrica introduciendo su número de serie.',
    features: ['Rangos V1 / V2 / Lite / OLED', 'Detector de región', 'Estética Famicom'],
    artwork: 'switch'
  },
  {
    id: '3ds-keygen',
    slot: 'CART-02',
    title: '3DS KeyGen (Control Parental)',
    consoleLabel: '3DS · 2DS · DSi · Wii',
    categories: ['3ds'],
    status: 'ready',
    theme: '3ds',
    accent: '3ds',
    href: './2. control parental 3ds/web/index.html',
    description:
      'Genera la clave maestra de 5 dígitos para desbloquear el Control Parental olvidado de tu Nintendo 3DS / 2DS (firmwares 1.0 a 11.17), DSi o Wii. 100% offline en el navegador.',
    features: ['Firmware 1.0 – 11.17', '134 claves integradas', 'Estética 3DS Aqua Blue'],
    artwork: '3ds'
  },
  {
    id: 'magnethax-2027',
    slot: 'CART-03',
    title: 'MagnetHax 2027 — Graphic Edition',
    consoleLabel: 'Nintendo 3DS / 2DS',
    categories: ['3ds'],
    status: 'ready',
    theme: 'magnethax',
    accent: 'magnethax',
    href: './3. magnethax 2027/index.html',
    description:
      'Herramienta integral gráfica y táctil ARM9 de DR Tutoriales: arranque directo por ntrboot, liberación paso a paso (Boot9Strap 1.4 + Luma3DS v13.5 ESP), copias SysNAND SHA-256 y DR Recovery 2027.',
    features: ['UI gráfica y táctil ARM9', 'Paso 1 → Paso 2 automático', 'DR Recovery 2027'],
    artwork: 'magnethax'
  },
  {
    id: 'twilight-menu-2027',
    slot: 'CART-04',
    title: 'TWiLight Menu++ (DR Tutoriales 2027)',
    consoleLabel: '3DS · 2DS · NDS · Retro',
    categories: ['3ds'],
    status: 'ready',
    theme: 'twilight',
    accent: 'twilight',
    href: './4. twilight menu 2027/index.html',
    description:
      'Guía completa de TWiLight Menu++ v27.25.1 personalizado por DR Tutoriales: tema SNES 2027, instalación correcta desde FBI, carpetas limpias para 8 consolas retro y solución de problemas.',
    features: ['v27.25.1 + nds-bootstrap', 'Tema SNES DR 2027', '8 carpetas retro limpias'],
    artwork: 'twilight'
  },
  {
    id: 'next-slot',
    slot: 'CART-05',
    title: 'Próxima herramienta Nintendo',
    consoleLabel: 'Slot disponible',
    categories: ['upcoming'],
    status: 'upcoming',
    theme: 'upcoming',
    accent: 'upcoming',
    href: null,
    description:
      'Espacio reservado para la siguiente utilidad que quieras añadir a tu colección (por ejemplo, DR Switch Manager, conversor CIA o calculadora de bloques SD).',
    features: ['Listo para ampliar', '100% offline'],
    artwork: 'slot'
  }
];
