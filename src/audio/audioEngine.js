import * as Tone from 'tone';

let synth = null;
let reverb = null;

/**
 * Call once after a user gesture to unlock the AudioContext.
 */
export async function startAudio() {
  await Tone.start();

  reverb = new Tone.Reverb({
    decay: 2.5,
    wet: 0.28,
  }).toDestination();

  synth = new Tone.PolySynth(Tone.Synth, {
    oscillator: { type: 'triangle' },
    envelope: {
      attack: 0.01,
      decay: 0.3,
      sustain: 0.55,
      release: 1.4,
    },
    volume: -8,
  }).connect(reverb);

  console.log('[Audio] Tone.js started ✓');
}

export function playNote(note) {
  if (!synth) return;
  try {
    synth.triggerAttack(note, Tone.now());
  } catch (e) {
    console.warn('[Audio] playNote error:', e);
  }
}

export function stopNote(note) {
  if (!synth) return;
  try {
    synth.triggerRelease(note, Tone.now());
  } catch (e) {
    console.warn('[Audio] stopNote error:', e);
  }
}

export function stopAllNotes() {
  if (!synth) return;
  synth.releaseAll();
}
