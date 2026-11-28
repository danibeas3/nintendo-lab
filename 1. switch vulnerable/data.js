/**
 * Nintendo Switch Serial Number Database & Classifier
 * Based on community-verified Fusée Gelée (RCM) hardware ranges.
 *
 * Numeric values correspond to the 10-digit sequence following the 4-character prefix
 * (e.g. XAW1 + 0074000000 -> 7400000).
 */

const SWITCH_RANGES = [
  {
    prefix: 'XAW1',
    category: 'v1',
    model: 'Switch V1 (Erista)',
    region: 'América (NTSC-U)',
    unpatchedMax: 74000000,
    possiblyMax: 120000000,
    unpatchedLabel: 'XAW1000000 – XAW1007400',
    possiblyLabel: 'XAW1007401 – XAW1012000',
    patchedLabel: 'XAW1012001 en adelante',
    notes: 'Primer lote norteamericano. Muy fiable por debajo de XAW1007400.'
  },
  {
    prefix: 'XAW4',
    category: 'v1',
    model: 'Switch V1 (Erista)',
    region: 'América (NTSC-U)',
    unpatchedMax: 11000000,
    possiblyMax: 12000000,
    unpatchedLabel: 'XAW4000000 – XAW4001100',
    possiblyLabel: 'XAW4001101 – XAW4001200',
    patchedLabel: 'XAW4001201 en adelante',
    notes: 'Ventana de transición corta; la mayoría por encima de XAW4001200 están parcheadas.'
  },
  {
    prefix: 'XAW7',
    category: 'v1',
    model: 'Switch V1 (Erista)',
    region: 'América (NTSC-U)',
    unpatchedMax: 17800000,
    possiblyMax: 30000000,
    unpatchedLabel: 'XAW7000000 – XAW7001780',
    possiblyLabel: 'XAW7001781 – XAW7003000',
    patchedLabel: 'XAW7003001 en adelante',
    notes: 'Lote norteamericano con margen de transición entre 001780 y 003000.'
  },
  {
    prefix: 'XAW9',
    category: 'v1',
    model: 'Switch V1 (Reacondicionada)',
    region: 'América (Nintendo Refurbished)',
    alwaysStatus: 'possibly',
    unpatchedLabel: 'Depende de la placa',
    possiblyLabel: 'Todos los seriales XAW9',
    patchedLabel: 'Requiere prueba RCM',
    notes: 'Unidades reacondicionadas oficialmente por Nintendo. Algunas conservan placa vulnerable y otras fueron sustituidas.'
  },
  {
    prefix: 'XAJ1',
    category: 'v1',
    model: 'Switch V1 (Erista)',
    region: 'Europa / Japón / Australia',
    unpatchedMax: 20000000,
    possiblyMax: 30000000,
    unpatchedLabel: 'XAJ1000000 – XAJ1002000',
    possiblyLabel: 'XAJ1002001 – XAJ1003000',
    patchedLabel: 'XAJ1003001 en adelante',
    notes: 'Primer lote japonés/europeo. Vulnerable por debajo de XAJ1002000.'
  },
  {
    prefix: 'XAJ4',
    category: 'v1',
    model: 'Switch V1 (Erista)',
    region: 'Europa / Japón / Australia',
    unpatchedMax: 46000000,
    possiblyMax: 60000000,
    unpatchedLabel: 'XAJ4000000 – XAJ4004600',
    possiblyLabel: 'XAJ4004601 – XAJ4006000',
    patchedLabel: 'XAJ4006001 en adelante',
    notes: 'Uno de los prefijos más comunes en España y Europa.'
  },
  {
    prefix: 'XAJ7',
    category: 'v1',
    model: 'Switch V1 (Erista)',
    region: 'Europa / Japón / Australia',
    unpatchedMax: 40000000,
    possiblyMax: 50000000,
    unpatchedLabel: 'XAJ7000000 – XAJ7004000',
    possiblyLabel: 'XAJ7004001 – XAJ7005000',
    patchedLabel: 'XAJ7005001 en adelante',
    notes: 'Común en Europa y Japón. A partir de XAJ7005000 están parcheadas.'
  },
  {
    prefix: 'XAK1',
    category: 'v1',
    model: 'Switch V1 (Erista)',
    region: 'Corea del Sur (KOR)',
    unpatchedMax: 5000000,
    possiblyMax: 6000000,
    unpatchedLabel: 'XAK1000000 – XAK1000500',
    possiblyLabel: 'XAK1000501 – XAK1000600',
    patchedLabel: 'XAK1000601 en adelante',
    notes: 'Lote surcoreano. Solo las primeras unidades hasta XAK1000500 son vulnerables.'
  },
  {
    prefix: 'XKJ',
    category: 'patched',
    model: 'Switch V2 (Mariko · Caja roja)',
    region: 'Europa / Japón / Asia',
    alwaysStatus: 'patched',
    unpatchedLabel: 'Ninguna',
    possiblyLabel: 'Ninguna',
    patchedLabel: '100% parcheada de fábrica',
    notes: 'Revisión de 2019 con mayor batería (chip Mariko). El fallo RCM fue corregido en silicio.'
  },
  {
    prefix: 'XKW',
    category: 'patched',
    model: 'Switch V2 (Mariko · Caja roja)',
    region: 'América (NTSC-U)',
    alwaysStatus: 'patched',
    unpatchedLabel: 'Ninguna',
    possiblyLabel: 'Ninguna',
    patchedLabel: '100% parcheada de fábrica',
    notes: 'Revisión V2 norteamericana con chip Mariko. No admite exploit por software RCM.'
  },
  {
    prefix: 'XJJ',
    category: 'patched',
    model: 'Nintendo Switch Lite',
    region: 'Japón / Europa / Asia',
    alwaysStatus: 'patched',
    unpatchedLabel: 'Ninguna',
    possiblyLabel: 'Ninguna',
    patchedLabel: '100% parcheada de fábrica',
    notes: 'Todas las Nintendo Switch Lite usan arquitectura Mariko parcheada.'
  },
  {
    prefix: 'XJW',
    category: 'patched',
    model: 'Nintendo Switch Lite',
    region: 'América (NTSC-U)',
    alwaysStatus: 'patched',
    unpatchedLabel: 'Ninguna',
    possiblyLabel: 'Ninguna',
    patchedLabel: '100% parcheada de fábrica',
    notes: 'Todas las Nintendo Switch Lite están parcheadas de fábrica.'
  },
  {
    prefix: 'XJE',
    category: 'patched',
    model: 'Nintendo Switch Lite',
    region: 'Europa (PAL)',
    alwaysStatus: 'patched',
    unpatchedLabel: 'Ninguna',
    possiblyLabel: 'Ninguna',
    patchedLabel: '100% parcheada de fábrica',
    notes: 'Todas las Nintendo Switch Lite están parcheadas de fábrica.'
  },
  {
    prefix: 'XTJ',
    category: 'patched',
    model: 'Nintendo Switch OLED',
    region: 'Europa / Japón / Asia',
    alwaysStatus: 'patched',
    unpatchedLabel: 'Ninguna',
    possiblyLabel: 'Ninguna',
    patchedLabel: '100% parcheada de fábrica',
    notes: 'El modelo OLED (Aula) está completamente parcheado contra Fusée Gelée.'
  },
  {
    prefix: 'XTW',
    category: 'patched',
    model: 'Nintendo Switch OLED',
    region: 'América (NTSC-U)',
    alwaysStatus: 'patched',
    unpatchedLabel: 'Ninguna',
    possiblyLabel: 'Ninguna',
    patchedLabel: '100% parcheada de fábrica',
    notes: 'El modelo OLED (Aula) está completamente parcheado contra Fusée Gelée.'
  }
];

function normalizeSerial(raw) {
  return String(raw || '')
    .toUpperCase()
    .replace(/[\s\-_]/g, '');
}

function checkSwitchSerial(rawInput) {
  const clean = normalizeSerial(rawInput);

  if (clean.length < 7 || !/^[A-Z]{3}[A-Z0-9]+$/.test(clean)) {
    return null;
  }

  const prefix4 = clean.slice(0, 4);
  const prefix3 = clean.slice(0, 3);

  // Match exact 4-char V1 prefix first, then 3-char hardware family prefix
  const entry =
    SWITCH_RANGES.find((item) => item.prefix === prefix4) ||
    SWITCH_RANGES.find((item) => item.prefix === prefix3);

  if (!entry) {
    return {
      serial: clean,
      prefix: prefix4,
      status: 'unknown',
      badge: 'PREFIJO DESCONOCIDO',
      headline: 'Prefijo no reconocido en la base de datos',
      summary:
        'Este prefijo no coincide con los lotes conocidos de Switch V1, V2, Lite u OLED. Revisa que no hayas confundido la letra O con el número 0.',
      model: 'No identificado',
      region: 'Desconocida',
      method: 'Verifica los primeros 4 caracteres',
      meter: null
    };
  }

  // Always patched / always possibly patched entries
  if (entry.alwaysStatus === 'patched') {
    return {
      serial: clean,
      prefix: entry.prefix,
      status: 'patched',
      badge: 'PARCHEADA · SEGURA',
      headline: 'Tu consola está parcheada de fábrica',
      summary: `${entry.notes} No es vulnerable al exploit RCM por software; cualquier modificación requiere instalación física de un modchip.`,
      model: entry.model,
      region: entry.region,
      method: 'Solo modchip físico',
      meter: null
    };
  }

  if (entry.alwaysStatus === 'possibly') {
    return {
      serial: clean,
      prefix: entry.prefix,
      status: 'possibly',
      badge: 'POSIBLEMENTE PARCHEADA',
      headline: 'Unidad reacondicionada: requiere comprobación RCM',
      summary: `${entry.notes} Para salir de dudas al 100%, entra en modo RCM con un jig e intenta inyectar un payload de prueba (como Hekate o fusee-test).`,
      model: entry.model,
      region: entry.region,
      method: 'Probar payload RCM',
      meter: null
    };
  }

  // Numeric range comparison for V1 prefixes (10 digits after the 4-char prefix)
  const digitsRaw = clean.slice(4);
  if (!/^\d+$/.test(digitsRaw) || digitsRaw.length < 3) {
    return {
      serial: clean,
      prefix: entry.prefix,
      status: 'unknown',
      badge: 'FORMATO INCOMPLETO',
      headline: 'Faltan dígitos numéricos tras el prefijo',
      summary: `Tras el prefijo ${entry.prefix} deben aparecer solo números (al menos 6 dígitos, por ejemplo ${entry.prefix}004500).`,
      model: entry.model,
      region: entry.region,
      method: 'Revisa el número de serie',
      meter: null
    };
  }

  // Pad right with zeros to 10 digits so both 10-char (XAW1007400) and 14-char (XAW10074000000) compare identically
  const digits10 = digitsRaw.slice(0, 10).padEnd(10, '0');
  const serialNum = Number.parseInt(digits10, 10);

  // Build visual meter scale (0 to possiblyMax * 1.35)
  const scaleMax = Math.round(entry.possiblyMax * 1.35);
  const unpatchedPct = Math.round((entry.unpatchedMax / scaleMax) * 100);
  const possiblyPct = Math.round(((entry.possiblyMax - entry.unpatchedMax) / scaleMax) * 100);
  const patchedPct = Math.max(0, 100 - unpatchedPct - possiblyPct);
  const markerPct = Math.min(98, Math.max(2, (serialNum / scaleMax) * 100));

  const meter = {
    unpatchedPct,
    possiblyPct,
    patchedPct,
    markerPct,
    minLabel: `${entry.prefix}000000`,
    maxLabel: `${entry.prefix}${String(Math.round(scaleMax / 10000)).padStart(6, '0')}+`
  };

  if (serialNum <= entry.unpatchedMax) {
    return {
      serial: clean,
      prefix: entry.prefix,
      status: 'unpatched',
      badge: 'NO PARCHEADA · VULNERABLE',
      headline: '¡Tu Nintendo Switch es vulnerable!',
      summary:
        'Esta consola cae en el rango seguro de unidades V1 sin parchear. Es compatible con el exploit RCM (Fusée Gelée) mediante un jig y un cable USB-C, sin abrir la consola.',
      model: entry.model,
      region: entry.region,
      method: 'Exploit RCM (Soft-mod)',
      meter
    };
  }

  if (serialNum <= entry.possiblyMax) {
    return {
      serial: clean,
      prefix: entry.prefix,
      status: 'possibly',
      badge: 'POSIBLEMENTE PARCHEADA',
      headline: 'Zona gris: puede estar parcheada o no',
      summary:
        'Se fabricó justo durante la transición de Nintendo en verano de 2018. La única forma de confirmarlo al 100% es ponerla en modo RCM e inyectar un payload de prueba con TegraRcmGUI.',
      model: entry.model,
      region: entry.region,
      method: 'Verificar con payload RCM',
      meter
    };
  }

  return {
    serial: clean,
    prefix: entry.prefix,
    status: 'patched',
    badge: 'PARCHEADA · SEGURA',
    headline: 'Tu Nintendo Switch está parcheada',
    summary:
      'Este número de serie supera el límite de unidades vulnerables. El fallo bootROM RCM está corregido de fábrica; solo admite modificación mediante modchip físico.',
    model: entry.model,
    region: entry.region,
    method: 'Solo modchip físico',
    meter
  };
}

window.SWITCH_RANGES = SWITCH_RANGES;
window.normalizeSerial = normalizeSerial;
window.checkSwitchSerial = checkSwitchSerial;
