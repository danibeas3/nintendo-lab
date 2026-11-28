/**
 * Nintendo 3DS-inspired Gentle UI Chime Synthesizer (Web Audio API)
 * Warm sine/triangle tones reminiscent of the 3DS Home Menu & System Settings.
 */

const Chime3DS = (() => {
  const STORAGE_KEY = 'mkey_3ds_sfx_enabled';
  let ctx = null;
  let enabled = true;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) enabled = saved === 'true';
  } catch {
    // Ignore storage restrictions
  }

  function getContext() {
    if (!enabled) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, offset, duration, type = 'sine', volume = 0.08) {
    const audioCtx = getContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime + offset;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  return {
    isEnabled() {
      return enabled;
    },
    setEnabled(next) {
      enabled = Boolean(next);
      try {
        localStorage.setItem(STORAGE_KEY, String(enabled));
      } catch {
        // Ignore storage restrictions
      }
      if (enabled) this.playTap();
    },
    playTap() {
      tone(880, 0, 0.055, 'triangle', 0.05);
    },
    playUnlock() {
      // Bright Nintendo 3DS-style confirmation chord arpeggio
      tone(587.33, 0.0, 0.14, 'sine', 0.075);   // D5
      tone(739.99, 0.07, 0.14, 'sine', 0.075);  // F#5
      tone(880.0, 0.14, 0.16, 'sine', 0.08);    // A5
      tone(1174.66, 0.21, 0.28, 'triangle', 0.065); // D6
    },
    playError() {
      tone(330, 0.0, 0.1, 'triangle', 0.07);
      tone(277.18, 0.1, 0.16, 'triangle', 0.07);
    }
  };
})();

window.Chime3DS = Chime3DS;
