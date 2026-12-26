/** Sound effects, made with the Web Audio API, so there are no audio files to load. */

// Can be switched off in the settings or right in a session (P.sound).
// [frequency in Hz, start in s, length in s, volume, wave]
const TUNES = {
  ok: [
    [659, 0, 0.16, 0.13],
    [988, 0.09, 0.3, 0.13],
  ], // two notes up
  bad: [
    [262, 0, 0.2, 0.1],
    [220, 0.12, 0.3, 0.09],
  ], // two soft low notes, not a buzzer
  done: [
    [523, 0, 0.18, 0.12],
    [659, 0.12, 0.18, 0.12],
    [784, 0.24, 0.18, 0.12],
    [1047, 0.36, 0.6, 0.13],
  ], // like a station chime
  ach: [
    [784, 0, 0.14, 0.11],
    [1175, 0.1, 0.14, 0.11],
    [1568, 0.2, 0.5, 0.1],
  ],
};

/** Plays the notes of one tune on the given audio context. */
function tune(ctx, name, at = ctx.currentTime) {
  for (const [f, s, len, v, wave = 'triangle'] of TUNES[name]) {
    const o = ctx.createOscillator(),
      g = ctx.createGain(),
      b = at + s;
    o.type = wave;
    o.frequency.value = f;
    g.gain.setValueAtTime(0, b);
    g.gain.linearRampToValueAtTime(v, b + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, b + len);
    o.connect(g).connect(ctx.destination);
    o.start(b);
    o.stop(b + len + 0.02);
  }
}

/** The shared AudioContext, created on first use. */
let audio = null;

// Browsers allow sound only after a tap, so the context is created with the first sound.
function play(name) {
  if (!P.sound) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    audio.resume?.();
    tune(audio, name);
  } catch (e) {}
}
