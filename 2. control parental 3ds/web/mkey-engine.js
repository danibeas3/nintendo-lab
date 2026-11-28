/**
 * Pure-JavaScript Nintendo 3DS / DSi / Wii / Wii U Parental Controls Master Key Engine
 * Ported directly from mkey.py (Copyright Daz Jones / SALT, AGPLv3).
 *
 * Includes self-contained CRC-32, SHA-256, HMAC-SHA256, and AES-128-CTR so it works
 * 100% offline even on file:// origins without requiring Secure Contexts.
 */

const MKeyEngine = (() => {
  /* ------------------------------------------------------------------------
     Base64 & Byte Helpers
     ------------------------------------------------------------------------ */

  function base64ToBytes(b64) {
    if (typeof atob === 'function') {
      const bin = atob(b64);
      const out = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return out;
    }
    return Uint8Array.from(Buffer.from(b64, 'base64'));
  }

  function asciiToBytes(str) {
    const out = new Uint8Array(str.length);
    for (let i = 0; i < str.length; i++) out[i] = str.charCodeAt(i) & 0xff;
    return out;
  }

  function hex2(n) {
    return n.toString(16).padStart(2, '0');
  }

  /* ------------------------------------------------------------------------
     Pure-JS SHA-256 & HMAC-SHA256
     ------------------------------------------------------------------------ */

  const SHA256_K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ]);

  function rotr(x, n) {
    return (x >>> n) | (x << (32 - n));
  }

  function sha256(message) {
    const bitLen = message.length * 8;
    const paddedLen = Math.ceil((message.length + 9) / 64) * 64;
    const buf = new Uint8Array(paddedLen);
    buf.set(message);
    buf[message.length] = 0x80;

    const view = new DataView(buf.buffer);
    view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(paddedLen - 4, bitLen >>> 0, false);

    let h0 = 0x6a09e667;
    let h1 = 0xbb67ae85;
    let h2 = 0x3c6ef372;
    let h3 = 0xa54ff53a;
    let h4 = 0x510e527f;
    let h5 = 0x9b05688c;
    let h6 = 0x1f83d9ab;
    let h7 = 0x5be0cd19;

    const w = new Uint32Array(64);

    for (let offset = 0; offset < paddedLen; offset += 64) {
      for (let i = 0; i < 16; i++) {
        w[i] = view.getUint32(offset + i * 4, false);
      }
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }

      let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;

      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;

        h = g;
        g = f;
        f = e;
        e = (d + temp1) >>> 0;
        d = c;
        c = b;
        b = a;
        a = (temp1 + temp2) >>> 0;
      }

      h0 = (h0 + a) >>> 0;
      h1 = (h1 + b) >>> 0;
      h2 = (h2 + c) >>> 0;
      h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0;
      h5 = (h5 + f) >>> 0;
      h6 = (h6 + g) >>> 0;
      h7 = (h7 + h) >>> 0;
    }

    const out = new Uint8Array(32);
    const outView = new DataView(out.buffer);
    outView.setUint32(0, h0, false);
    outView.setUint32(4, h1, false);
    outView.setUint32(8, h2, false);
    outView.setUint32(12, h3, false);
    outView.setUint32(16, h4, false);
    outView.setUint32(20, h5, false);
    outView.setUint32(24, h6, false);
    outView.setUint32(28, h7, false);
    return out;
  }

  function hmacSha256(key, message) {
    const blockSize = 64;
    let k = key.length > blockSize ? sha256(key) : key;
    const keyBlock = new Uint8Array(blockSize);
    keyBlock.set(k);

    const oPad = new Uint8Array(blockSize + 32);
    const iPad = new Uint8Array(blockSize + message.length);
    for (let i = 0; i < blockSize; i++) {
      oPad[i] = keyBlock[i] ^ 0x5c;
      iPad[i] = keyBlock[i] ^ 0x36;
    }
    iPad.set(message, blockSize);
    oPad.set(sha256(iPad), blockSize);
    return sha256(oPad);
  }

  /* ------------------------------------------------------------------------
     Pure-JS AES-128-CTR (FIPS-197)
     ------------------------------------------------------------------------ */

  const SBOX = new Uint8Array([
    0x63,0x7c,0x77,0x7b,0xf2,0x6b,0x6f,0xc5,0x30,0x01,0x67,0x2b,0xfe,0xd7,0xab,0x76,
    0xca,0x82,0xc9,0x7d,0xfa,0x59,0x47,0xf0,0xad,0xd4,0xa2,0xaf,0x9c,0xa4,0x72,0xc0,
    0xb7,0xfd,0x93,0x26,0x36,0x3f,0xf7,0xcc,0x34,0xa5,0xe5,0xf1,0x71,0xd8,0x31,0x15,
    0x04,0xc7,0x23,0xc3,0x18,0x96,0x05,0x9a,0x07,0x12,0x80,0xe2,0xeb,0x27,0xb2,0x75,
    0x09,0x83,0x2c,0x1a,0x1b,0x6e,0x5a,0xa0,0x52,0x3b,0xd6,0xb3,0x29,0xe3,0x2f,0x84,
    0x53,0xd1,0x00,0xed,0x20,0xfc,0xb1,0x5b,0x6a,0xcb,0xbe,0x39,0x4a,0x4c,0x58,0xcf,
    0xd0,0xef,0xaa,0xfb,0x43,0x4d,0x33,0x85,0x45,0xf9,0x02,0x7f,0x50,0x3c,0x9f,0xa8,
    0x51,0xa3,0x40,0x8f,0x92,0x9d,0x38,0xf5,0xbc,0xb6,0xda,0x21,0x10,0xff,0xf3,0xd2,
    0xcd,0x0c,0x13,0xec,0x5f,0x97,0x44,0x17,0xc4,0xa7,0x7e,0x3d,0x64,0x5d,0x19,0x73,
    0x60,0x81,0x4f,0xdc,0x22,0x2a,0x90,0x88,0x46,0xee,0xb8,0x14,0xde,0x5e,0x0b,0xdb,
    0xe0,0x32,0x3a,0x0a,0x49,0x06,0x24,0x5c,0xc2,0xd3,0xac,0x62,0x91,0x95,0xe4,0x79,
    0xe7,0xc8,0x37,0x6d,0x8d,0xd5,0x4e,0xa9,0x6c,0x56,0xf4,0xea,0x65,0x7a,0xae,0x08,
    0xba,0x78,0x25,0x2e,0x1c,0xa6,0xb4,0xc6,0xe8,0xdd,0x74,0x1f,0x4b,0xbd,0x8b,0x8a,
    0x70,0x3e,0xb5,0x66,0x48,0x03,0xf6,0x0e,0x61,0x35,0x57,0xb9,0x86,0xc1,0x1d,0x9e,
    0xe1,0xf8,0x98,0x11,0x69,0xd9,0x8e,0x94,0x9b,0x1e,0x87,0xe9,0xce,0x55,0x28,0xdf,
    0x8c,0xa1,0x89,0x0d,0xbf,0xe6,0x42,0x68,0x41,0x99,0x2d,0x0f,0xb0,0x54,0xbb,0x16
  ]);

  const RCON = new Uint8Array([0x01, 0x02, 0x04, 0x08, 0x10, 0x20, 0x40, 0x80, 0x1b, 0x36]);

  function xtime(a) {
    return ((a << 1) ^ ((a & 0x80) ? 0x1b : 0)) & 0xff;
  }

  function aes128ExpandKey(key) {
    const roundKeys = new Uint8Array(176);
    roundKeys.set(key);
    let bytesGenerated = 16;
    let rconIdx = 0;

    while (bytesGenerated < 176) {
      let t0 = roundKeys[bytesGenerated - 4];
      let t1 = roundKeys[bytesGenerated - 3];
      let t2 = roundKeys[bytesGenerated - 2];
      let t3 = roundKeys[bytesGenerated - 1];

      if (bytesGenerated % 16 === 0) {
        const tmp = t0;
        t0 = SBOX[t1] ^ RCON[rconIdx++];
        t1 = SBOX[t2];
        t2 = SBOX[t3];
        t3 = SBOX[tmp];
      }

      roundKeys[bytesGenerated] = roundKeys[bytesGenerated - 16] ^ t0;
      roundKeys[bytesGenerated + 1] = roundKeys[bytesGenerated - 15] ^ t1;
      roundKeys[bytesGenerated + 2] = roundKeys[bytesGenerated - 14] ^ t2;
      roundKeys[bytesGenerated + 3] = roundKeys[bytesGenerated - 13] ^ t3;
      bytesGenerated += 4;
    }
    return roundKeys;
  }

  function aes128EncryptBlock(input, roundKeys) {
    const s = new Uint8Array(input);

    for (let i = 0; i < 16; i++) s[i] ^= roundKeys[i];

    for (let round = 1; round <= 10; round++) {
      // SubBytes
      for (let i = 0; i < 16; i++) s[i] = SBOX[s[i]];

      // ShiftRows (column-major)
      let t = s[1]; s[1] = s[5]; s[5] = s[9]; s[9] = s[13]; s[13] = t;
      t = s[2]; s[2] = s[10]; s[10] = t;
      t = s[6]; s[6] = s[14]; s[14] = t;
      t = s[15]; s[15] = s[11]; s[11] = s[7]; s[7] = s[3]; s[3] = t;

      // MixColumns (rounds 1..9)
      if (round < 10) {
        for (let c = 0; c < 4; c++) {
          const i = c * 4;
          const a0 = s[i], a1 = s[i + 1], a2 = s[i + 2], a3 = s[i + 3];
          const u = a0 ^ a1 ^ a2 ^ a3;
          s[i] ^= u ^ xtime(a0 ^ a1);
          s[i + 1] ^= u ^ xtime(a1 ^ a2);
          s[i + 2] ^= u ^ xtime(a2 ^ a3);
          s[i + 3] ^= u ^ xtime(a3 ^ a0);
        }
      }

      // AddRoundKey
      const rkOffset = round * 16;
      for (let i = 0; i < 16; i++) s[i] ^= roundKeys[rkOffset + i];
    }

    return s;
  }

  function incrementCounterBE(counter) {
    for (let i = 15; i >= 0; i--) {
      counter[i] = (counter[i] + 1) & 0xff;
      if (counter[i] !== 0) break;
    }
  }

  function aes128CtrCrypt(key, initialCounter, data) {
    const roundKeys = aes128ExpandKey(key);
    const counter = new Uint8Array(initialCounter);
    const output = new Uint8Array(data.length);

    for (let offset = 0; offset < data.length; offset += 16) {
      const keystream = aes128EncryptBlock(counter, roundKeys);
      const blockLen = Math.min(16, data.length - offset);
      for (let i = 0; i < blockLen; i++) {
        output[offset + i] = data[offset + i] ^ keystream[i];
      }
      incrementCounterBE(counter);
    }

    return output;
  }

  /* ------------------------------------------------------------------------
     CRC-32 (v0 algorithm)
     ------------------------------------------------------------------------ */

  function calculateCrc(poly, xorout, addout, inbuf) {
    let crc = 0xffffffff;
    for (let b = 0; b < inbuf.length; b++) {
      crc = (crc ^ inbuf[b]) >>> 0;
      for (let i = 0; i < 8; i++) {
        const mask = (crc & 1) ? 0xffffffff : 0;
        crc = ((crc >>> 1) ^ (poly & mask)) >>> 0;
      }
    }
    crc = (crc ^ xorout) >>> 0;
    crc = (crc + addout) >>> 0;
    return crc;
  }

  /* ------------------------------------------------------------------------
     Device & Region Definitions
     ------------------------------------------------------------------------ */

  const DEVICES = {
    CTR: {
      label: 'Nintendo 3DS / 2DS',
      algorithms: ['v0', 'v1', 'v2'],
      v0: { poly: 0xedba6320, xorout: 0xaaaa, addout: 0x1657 }
    },
    TWL: {
      label: 'Nintendo DSi',
      algorithms: ['v0'],
      v0: { poly: 0xedb88320, xorout: 0xaaaa, addout: 0x14c1 }
    },
    RVL: {
      label: 'Nintendo Wii',
      algorithms: ['v0'],
      v0: { poly: 0xedb88320, xorout: 0xaaaa, addout: 0x14c1 }
    },
    WUP: {
      label: 'Nintendo Wii U (v0)',
      algorithms: ['v0'],
      v0: { poly: 0xedba6320, xorout: 0xaaaa, addout: 0x1657 }
    }
  };

  const REGION_NAMES = {
    0: 'Japón (JPN)',
    1: 'América (USA)',
    2: 'Europa / Australia (EUR)',
    5: 'Corea del Sur (KOR)',
    9: 'Taiwán / China (TWN/CHN)'
  };

  function getKeyFile(fileName) {
    const store = (typeof window !== 'undefined' && window.MKEY_KEYS) || {};
    const b64 = store[fileName];
    if (!b64) {
      throw new Error(
        `No se encontró el archivo de clave "${fileName}". Es posible que corresponda a una región o versión de firmware no soportada.`
      );
    }
    return base64ToBytes(b64);
  }

  function formatInquiry(clean) {
    if (clean.length === 10) return `${clean.slice(0, 5)} ${clean.slice(5)}`;
    if (clean.length === 8) return `${clean.slice(0, 4)} ${clean.slice(4)}`;
    return clean;
  }

  /* ------------------------------------------------------------------------
     Main Master Key Generator
     ------------------------------------------------------------------------ */

  function generate({ inquiry, month, day, device = 'CTR' }) {
    const clean = String(inquiry || '').replace(/[\s\-]/g, '');

    if (!/^\d+$/.test(clean)) {
      throw new Error('El número de consulta debe contener únicamente dígitos (0–9).');
    }

    const dev = DEVICES[device];
    if (!dev) {
      throw new Error(`Consola no soportada: ${device}.`);
    }

    const m = Number.parseInt(month, 10);
    const d = Number.parseInt(day, 10);
    if (!Number.isInteger(m) || m < 1 || m > 12) {
      throw new Error('El mes debe estar entre 1 y 12.');
    }
    if (!Number.isInteger(d) || d < 1 || d > 31) {
      throw new Error('El día debe estar entre 1 y 31.');
    }

    const inquiryNum = Number.parseInt(clean, 10);
    const mm = String(m).padStart(2, '0');
    const dd = String(d).padStart(2, '0');

    // Detect algorithm from inquiry length
    let algorithm = null;
    if (clean.length === 8) {
      algorithm = 'v0';
    } else if (clean.length === 10) {
      if (device !== 'CTR') {
        throw new Error(
          `El código de 10 dígitos en este modo solo está disponible para Nintendo 3DS / 2DS. Para ${dev.label} usa 8 dígitos.`
        );
      }
      const version = Math.floor(inquiryNum / 10000000) % 100;
      algorithm = version < 10 ? 'v1' : 'v2';
    } else {
      throw new Error('El número de consulta debe tener 8 dígitos (firmware antiguo) o 10 dígitos (3DS moderno).');
    }

    if (algorithm === 'v0') {
      const { poly, xorout, addout } = dev.v0;
      const tail4 = String(inquiryNum % 10000).padStart(4, '0');
      const inbuf = asciiToBytes(`${mm}${dd}${tail4}`);
      const output = calculateCrc(poly, xorout, addout, inbuf);
      const masterKey = String(output % 100000).padStart(5, '0');

      return {
        masterKey,
        algorithm: 'v0 (CRC-32)',
        device,
        deviceLabel: dev.label,
        regionCode: null,
        regionName: 'Universal (v0)',
        versionLabel: 'Firmware 1.0 – 6.x',
        inquiryClean: clean,
        inquiryFormatted: formatInquiry(clean),
        month: m,
        day: d
      };
    }

    // CTR v1 or v2
    const region = Math.floor(inquiryNum / 1000000000) % 10;
    const version = Math.floor(inquiryNum / 10000000) % 100;
    let hmacKey;

    if (algorithm === 'v1') {
      const fileName = `ctr_${hex2(region)}.bin`;
      hmacKey = getKeyFile(fileName);
      if (hmacKey.length !== 32) {
        throw new Error(`Tamaño inválido para ${fileName}.`);
      }
    } else {
      const mkeyFileName = `ctr_${hex2(region)}_${hex2(version)}.bin`;
      const aesFileName = `ctr_aes_${hex2(region)}.bin`;

      const mkeyBytes = getKeyFile(mkeyFileName);
      const aesKey = getKeyFile(aesFileName);

      if (mkeyBytes.length !== 64 || aesKey.length !== 16) {
        throw new Error('Archivos de clave v2 corruptos o de tamaño inválido.');
      }

      const fileRegion = mkeyBytes[0];
      const fileVersion = mkeyBytes[1];
      if (fileRegion !== region || fileVersion !== version) {
        throw new Error('Los metadatos internos de la clave no coinciden con el número de consulta.');
      }

      const ctr = mkeyBytes.slice(16, 32);
      const encHmacKey = mkeyBytes.slice(32, 64);
      hmacKey = aes128CtrCrypt(aesKey, ctr, encHmacKey);
    }

    const inq10 = String(inquiryNum % 10000000000).padStart(10, '0');
    const inbuf = asciiToBytes(`${mm}${dd}${inq10}`);
    const digest = hmacSha256(hmacKey, inbuf);
    const outView = new DataView(digest.buffer, digest.byteOffset, digest.byteLength);
    const outputWord = outView.getUint32(0, true); // little-endian for CTR
    const masterKey = String(outputWord % 100000).padStart(5, '0');

    return {
      masterKey,
      algorithm: algorithm === 'v1' ? 'v1 (HMAC-SHA256)' : 'v2 (AES-128-CTR + HMAC)',
      device,
      deviceLabel: dev.label,
      regionCode: region,
      regionName: REGION_NAMES[region] || `Región 0x${hex2(region)}`,
      versionLabel: algorithm === 'v1' ? 'Firmware 7.0 – 7.1' : `CVer clave 0x${hex2(version)} (${version})`,
      inquiryClean: clean,
      inquiryFormatted: formatInquiry(clean),
      month: m,
      day: d
    };
  }

  return { generate, DEVICES };
})();

if (typeof window !== 'undefined') {
  window.MKeyEngine = MKeyEngine;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MKeyEngine;
}
