import { create } from 'zustand';

const usePianoStore = create((set) => ({
  activeNotes: new Set(),
  isAudioStarted: false,

  setAudioStarted: () => set({ isAudioStarted: true }),

  pressNote: (note) =>
    set((state) => ({
      activeNotes: new Set(state.activeNotes).add(note),
    })),

  releaseNote: (note) =>
    set((state) => {
      const next = new Set(state.activeNotes);
      next.delete(note);
      return { activeNotes: next };
    }),

  releaseAll: () => set({ activeNotes: new Set() }),
}));

export default usePianoStore;
