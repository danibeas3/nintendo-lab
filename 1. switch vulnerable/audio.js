/**
 * Lightweight 8-bit Famicom / NES Chiptune Sound Engine (Web Audio API)
 * Zero external audio files; respects user mute preference.
 */

const RetroAudio = (() => {
  const STORAGE_KEY = 'switch_check_sfx_enabled';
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

  function playTone(freq, startOffset, duration, type = 'square', volume = 0.06) {
    const audioCtx = getContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime + startOffset;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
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
      if (enabled) this.playClick();
    },
    playClick() {
      playTone(660, 0, 0.045, 'square', 0.04);
    },
    playUnpatched() {
      // Classic 1-UP / Coin inspired ascending triad
      playTone(523.25, 0.0, 0.09, 'square', 0.055);
      playTone(659.25, 0.08, 0.09, 'square', 0.055);
      playTone(783.99, 0.16, 0.09, 'square', 0.055);
      playTone(1046.5, 0.24, 0.22, 'square', 0.06);
    },
    playPossibly() {
      // Mystery / caution two-step arpeggio
      playTone(440.0, 0.0, 0.1, 'triangle', 0.08);
      playTone(554.37, 0.1, 0.1, 'triangle', 0.08);
      playTone(493.88, 0.2, 0.18, 'triangle', 0.075);
    },
    playPatched() {
      // Retro low descending tone
      playTone(311.13, 0.0, 0.12, 'square', 0.05);
      playTone(233.08, 0.12, 0.22, 'square', 0.05);
    }
  };
})();

window.RetroAudio = RetroAudio;
