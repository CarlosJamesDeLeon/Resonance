import { startAudio } from '../audio/audioEngine';
import usePianoStore from '../store/usePianoStore';
import { DottedSurface } from './DottedSurface';
import styles from './StartOverlay.module.css';

export default function StartOverlay() {
  const isAudioStarted = usePianoStore((s) => s.isAudioStarted);
  const setAudioStarted = usePianoStore((s) => s.setAudioStarted);

  if (isAudioStarted) return null;

  const handleStart = async () => {
    await startAudio();
    setAudioStarted(true);
  };

  return (
    <>
      <div className={styles.solidBackground} />
      <DottedSurface className={styles.surfaceLayer} />
      <div className={styles.overlay}>
        <div className={styles.glow} aria-hidden="true" />
        <div className={styles.container}>
          <h1 className={styles.title}>Resonance</h1>
          <p className={styles.subtitle}>Your personal piano 3D studio</p>
          <button className={styles.btn} onClick={handleStart}>
            <span className={styles.btnIcon}>▶</span>
            Begin
          </button>
          <p className={styles.hint}>
            Use keyboard keys <span>A S D F G H J K L ;</span> to play white keys<br />
            <span>W E T Y U O P ]</span> for black keys
          </p>
        </div>
      </div>
    </>
  );
}
