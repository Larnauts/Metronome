// Wood-block audio engine using Web Audio API.
// Models: short noise transient ("strike") + dual modal resonators tuned to
// real wood-block partials, fast exponential decay. Three voices:
//   accent  — high pitched wood block (downbeat)
//   normal  — mid pitched wood block
//   sub     — low body, very short

const Audio = (() => {
  let ctx = null;
  let muted = false;
  let convolver = null; // small room ambience for body
  let unlocked = false;

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
      // tiny impulse for body warmth
      const len = Math.floor(ctx.sampleRate * 0.06);
      const ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = ir.getChannelData(ch);
        for (let i = 0; i < len; i++) {
          d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 4) * 0.4;
        }
      }
      convolver = ctx.createConvolver();
      convolver.buffer = ir;
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  // Unlock audio on first user gesture (mobile browsers block until then).
  function installUnlocker() {
    if (typeof window === 'undefined') return;
    const unlock = () => {
      if (unlocked) return;
      const ac = ensureCtx();
      // Play a silent buffer to fully wake the audio context on iOS/Android
      const buf = ac.createBuffer(1, 1, 22050);
      const src = ac.createBufferSource();
      src.buffer = buf;
      src.connect(ac.destination);
      src.start(0);
      ac.resume().then(() => { unlocked = true; });
    };
    ['touchstart', 'touchend', 'mousedown', 'click', 'keydown'].forEach(ev => {
      window.addEventListener(ev, unlock, { once: false, passive: true });
    });
  }
  installUnlocker();

  // Modal resonator: drive an exponentially-decaying sine at given freq.
  // We use a sine osc with an envelope (cheap, sounds clean and wood-like).
  function modal(ac, t, freq, dur, peak, dest) {
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 1.15, t);
    osc.frequency.exponentialRampToValueAtTime(freq, t + 0.005);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.0015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(dest);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  // Strike noise: very short filtered noise burst — the "tock" attack.
  function strike(ac, t, centerFreq, dur, peak, dest) {
    const bufLen = Math.floor(ac.sampleRate * 0.02);
    const buf = ac.createBuffer(1, bufLen, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufLen, 2);
    }
    const src = ac.createBufferSource();
    src.buffer = buf;
    const bp = ac.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = centerFreq;
    bp.Q.value = 6;
    const g = ac.createGain();
    g.gain.setValueAtTime(peak, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(bp); bp.connect(g); g.connect(dest);
    src.start(t); src.stop(t + dur + 0.01);
  }

  function woodBlock(when, kind = 'normal') {
    const ac = ensureCtx();
    if (muted) return;
    const t = when;

    // master output for this hit
    const master = ac.createGain();
    master.gain.value = 0.85;
    const dryMix = ac.createGain(); dryMix.gain.value = 1.0;
    const wetMix = ac.createGain(); wetMix.gain.value = 0.18;
    dryMix.connect(master);
    if (convolver) { wetMix.connect(convolver); convolver.connect(master); }
    master.connect(ac.destination);

    // hi-hat: high-frequency metallic noise, no clear pitch.
    // Accent = open hat (long sizzle), normal = closed hat (short tick),
    // sub = very short closed hat.
    let decay, attackPeak, hiPassFreq, isOpen;
    if (kind === 'accent') {
      decay = 0.32; attackPeak = 0.55; hiPassFreq = 7000; isOpen = true;
    } else if (kind === 'sub') {
      decay = 0.025; attackPeak = 0.16; hiPassFreq = 8000; isOpen = false;
    } else {
      decay = 0.06; attackPeak = 0.4; hiPassFreq = 8000; isOpen = false;
    }

    // Generate noise burst, hi-pass + band-pass for that metallic sizzle
    const bufLen = Math.floor(ac.sampleRate * Math.max(decay, 0.05));
    const buf = ac.createBuffer(1, bufLen, ac.sampleRate);
    const data = buf.getChannelData(0);
    // Mix multiple square-wave-derived inharmonic frequencies for cymbal-ish character
    const freqs = [2300, 3400, 4100, 5300, 6500, 7800];
    for (let i = 0; i < bufLen; i++) {
      let s = 0;
      for (const f of freqs) {
        s += Math.sign(Math.sin(2 * Math.PI * f * i / ac.sampleRate));
      }
      data[i] = (s / freqs.length) * 0.5 + (Math.random() * 2 - 1) * 0.5;
    }
    const src = ac.createBufferSource();
    src.buffer = buf;

    const hp = ac.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = hiPassFreq;
    const bp = ac.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = isOpen ? 9500 : 10500;
    bp.Q.value = 0.8;

    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(attackPeak, t + 0.001);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);

    src.connect(hp); hp.connect(bp); bp.connect(g); g.connect(dryMix);
    src.start(t); src.stop(t + decay + 0.05);

    // very subtle ambient sheen
    const wetG = ac.createGain();
    wetG.gain.setValueAtTime(0, t);
    wetG.gain.linearRampToValueAtTime(attackPeak * 0.15, t + 0.002);
    wetG.gain.exponentialRampToValueAtTime(0.0001, t + decay * 0.6);
    g.connect(wetG); wetG.connect(wetMix);
  }

  return {
    now: () => ensureCtx().currentTime,
    schedule: (when, kind) => woodBlock(when, kind),
    setMuted: (m) => { muted = m; },
    isMuted: () => muted,
    resume: () => ensureCtx(),
  };
})();

window.MetroAudio = Audio;
