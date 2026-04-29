import { useEffect } from 'react';
import usePianoStore from '../store/usePianoStore';
import { playNote, stopNote } from '../audio/audioEngine';
import { KEYBOARD_MAP } from '../data/keys';

export default function KeyboardController() {
  const pressNote   = usePianoStore((s) => s.pressNote);
  const releaseNote = usePianoStore((s) => s.releaseNote);
  const releaseAll  = usePianoStore((s) => s.releaseAll);
  const isAudioStarted = usePianoStore((s) => s.isAudioStarted);

  useEffect(() => {
    if (!isAudioStarted) return;

    const heldKeys = new Set();

    const onKeyDown = (e) => {
      if (e.repeat) return;
      const note = KEYBOARD_MAP[e.key.toLowerCase()];
      if (!note || heldKeys.has(e.key)) return;
      heldKeys.add(e.key);
      pressNote(note);
      playNote(note);
    };

    const onKeyUp = (e) => {
      const note = KEYBOARD_MAP[e.key.toLowerCase()];
      if (!note) return;
      heldKeys.delete(e.key);
      releaseNote(note);
      stopNote(note);
    };

    const onBlur = () => {
      heldKeys.clear();
      releaseAll();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      releaseAll();
    };
  }, [isAudioStarted, pressNote, releaseNote, releaseAll]);

  return null;
}
