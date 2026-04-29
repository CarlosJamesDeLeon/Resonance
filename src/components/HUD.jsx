import usePianoStore from '../store/usePianoStore';
import styles from './HUD.module.css';

const WHITE_MAP = [
  ['A', 'C3'], ['S', 'D3'], ['D', 'E3'], ['F', 'F3'],
  ['G', 'G3'], ['H', 'A3'], ['J', 'B3'], ['K', 'C4'],
  ['L', 'D4'], [';', 'E4'], ["'", 'F4'], ['Z', 'G4'],
  ['X', 'A4'], ['V', 'B4'],
];

const BLACK_MAP = [
  ['W', 'C#3'], ['E', 'D#3'], ['T', 'F#3'], ['Y', 'G#3'],
  ['U', 'A#3'], ['O', 'C#4'], ['P', 'D#4'], [']', 'F#4'],
  ['C', 'A#4'],
];

export default function HUD() {
  const isAudioStarted = usePianoStore((s) => s.isAudioStarted);
  const activeNotes = usePianoStore((s) => s.activeNotes);

  if (!isAudioStarted) return null;

  return (
    <div className={styles.hud}>
      {/* Active notes display */}
      <div className={styles.activeBar}>
        {activeNotes.size > 0 ? (
          [...activeNotes].map((note) => (
            <span key={note} className={styles.noteChip}>{note}</span>
          ))
        ) : (
          <span className={styles.placeholder}>Play a note…</span>
        )}
      </div>

      {/* Key legend */}
      <div className={styles.legend}>
        <div className={styles.legendRow}>
          <span className={styles.legendLabel}>White keys</span>
          <div className={styles.keys}>
            {WHITE_MAP.map(([k, note]) => (
              <span
                key={k}
                className={`${styles.key} ${activeNotes.has(note) ? styles.keyActive : ''}`}
              >
                {k}
              </span>
            ))}
          </div>
        </div>
        <div className={styles.legendRow}>
          <span className={styles.legendLabel}>Black keys</span>
          <div className={styles.keys}>
            {BLACK_MAP.map(([k, note]) => (
              <span
                key={k}
                className={`${styles.key} ${styles.keyBlack} ${activeNotes.has(note) ? styles.keyActive : ''}`}
              >
                {k}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.brand}>Resonance ♪</div>
    </div>
  );
}
