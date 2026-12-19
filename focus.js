// focus-sfx.js
let sfxCtx = null;

function getCtx() {
  if (!sfxCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    sfxCtx = new AC();
  }
  if (sfxCtx.state === 'suspended') sfxCtx.resume(); // must follow a user gesture
  return sfxCtx;
}

// Warm bloom: low triangle that swells in ~300ms, then fades.
// volume: 0-1 (default 0.10). Pass a lower value while narration plays.
export function playWarmBloom({ volume = 0.10 } = {}) {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const freq = 220 * (1 + (Math.random() - 0.5) * 0.06); // +/-3% pitch variation

  // Main tone
  const osc = ctx.createOscillator();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.linearRampToValueAtTime(freq * 1.01, now + 0.3); // tiny upward drift

  // Soft second layer an octave up, very quiet, adds warmth
  const osc2 = ctx.createOscillator();
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(freq * 2, now);
  const gain2 = ctx.createGain();
  gain2.gain.value = 0.25;

  // Warm it up: roll off the highs
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(600, now);
  filter.frequency.linearRampToValueAtTime(1400, now + 0.3); // opens as it blooms
  filter.Q.value = 0.7;

  // Envelope: swell 300ms, then ~450ms fade
  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, now);
  env.gain.exponentialRampToValueAtTime(volume, now + 0.3);
  env.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);

  osc.connect(filter);
  osc2.connect(gain2).connect(filter);
  filter.connect(env).connect(ctx.destination);

  osc.start(now);
  osc2.start(now);
  osc.stop(now + 0.8);
  osc2.stop(now + 0.8);
}
