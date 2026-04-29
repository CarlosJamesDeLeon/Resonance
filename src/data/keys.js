/**
 * 2-Octave Piano Key Definitions (C3 – B4)
 * 14 white keys × 2 octaves = 28 white keys
 * 5 black keys × 2 octaves = 10 black keys
 * Total: 38 keys visible, but PRD says 24 — we do C3–B4 = 24 notes
 *
 * Octave layout per octave:
 *   White: C D E F G A B  (7 keys)
 *   Black: C# D# F# G# A# (5 keys)
 * 2 octaves: 14 white + 10 black = 24 keys ✓
 */

// White key width = 1 unit, depth = 6 units, height = 0.18 units
// Black key width = 0.6 units, depth = 3.8 units, height = 0.28 units

export const WHITE_KEY_WIDTH = 1.0;
export const WHITE_KEY_GAP = 0.04;
export const BLACK_KEY_WIDTH = 0.62;
export const BLACK_KEY_DEPTH = 3.8;
export const WHITE_KEY_DEPTH = 6.0;

// Keyboard shortcut mapping: computerKey → note
export const KEYBOARD_MAP = {
  a: 'C3',
  w: 'C#3',
  s: 'D3',
  e: 'D#3',
  d: 'E3',
  f: 'F3',
  t: 'F#3',
  g: 'G3',
  y: 'G#3',
  h: 'A3',
  u: 'A#3',
  j: 'B3',
  k: 'C4',
  o: 'C#4',
  l: 'D4',
  p: 'D#4',
  ';': 'E4',
  "'": 'F4',
  ']': 'F#4',
  // Additional keys for 2nd octave completion
  z: 'G4',
  x: 'A4',
  c: 'A#4',
  v: 'B4',
};

/**
 * Generate key layout for n octaves starting at octaveStart.
 * Returns array of key objects sorted by position.
 */
function generateKeys(startOctave = 3, numOctaves = 2) {
  const noteNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const whiteNotes = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const blackNotes = ['C#', 'D#', 'F#', 'G#', 'A#'];

  // Black key x-offsets within an octave (relative to first white key of octave)
  // White key positions within octave: C=0, D=1, E=2, F=3, G=4, A=5, B=6
  const blackOffsets = {
    'C#': 0.5,   // between C and D
    'D#': 1.5,   // between D and E
    'F#': 3.5,   // between F and G
    'G#': 4.5,   // between G and A
    'A#': 5.5,   // between A and B
  };

  const step = WHITE_KEY_WIDTH + WHITE_KEY_GAP;
  const octaveWhiteWidth = 7 * step;

  const keys = [];
  let whiteIndex = 0;

  for (let oct = 0; oct < numOctaves; oct++) {
    const octave = startOctave + oct;
    const octaveOffset = oct * octaveWhiteWidth;

    // White keys
    for (const noteName of whiteNotes) {
      const note = `${noteName}${octave}`;
      const keyboardKey = Object.keys(KEYBOARD_MAP).find(k => KEYBOARD_MAP[k] === note) || null;
      keys.push({
        id: note,
        note,
        type: 'white',
        keyboardKey,
        // x position: center the whole keyboard
        xIndex: whiteIndex,
        octave,
      });
      whiteIndex++;
    }

    // Black keys
    for (const noteName of blackNotes) {
      const note = `${noteName}${octave}`;
      const keyboardKey = Object.keys(KEYBOARD_MAP).find(k => KEYBOARD_MAP[k] === note) || null;
      // x position in units: octave offset + black offset within octave
      const xPos = octaveOffset + blackOffsets[noteName] * step;
      keys.push({
        id: note,
        note,
        type: 'black',
        keyboardKey,
        xPos, // raw x before centering
        octave,
      });
    }
  }

  // Calculate total white width to center
  const totalWhiteWidth = whiteIndex * step;
  const centerOffset = totalWhiteWidth / 2 - step / 2;

  // Finalize white key positions
  let wi = 0;
  for (const key of keys) {
    if (key.type === 'white') {
      key.x = wi * step - centerOffset;
      wi++;
    }
  }

  // Finalize black key positions
  for (const key of keys) {
    if (key.type === 'black') {
      key.x = key.xPos - centerOffset;
    }
  }

  return keys;
}

export const PIANO_KEYS = generateKeys(3, 2);
export const WHITE_KEYS = PIANO_KEYS.filter(k => k.type === 'white');
export const BLACK_KEYS = PIANO_KEYS.filter(k => k.type === 'black');
