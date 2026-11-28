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
    id: 'next-slot',
    slot: 'CART-03',
    title: 'Próxima herramienta Nintendo',
    consoleLabel: 'Slot disponible',
    categories: ['upcoming'],
    status: 'upcoming',
    theme: 'upcoming',
    accent: 'upcoming',
    href: null,
    description:
      'Espacio reservado para la siguiente utilidad que quieras añadir a tu colección (por ejemplo, calculadora de bloques SD 3DS, identificador de cartuchos o guía rápida).',
    features: ['Listo para ampliar', '100% offline'],
    artwork: 'slot'
  }
];
