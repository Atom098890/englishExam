import { create } from "zustand";

interface TimerState {
  secondsRemaining: number;
  isRunning: boolean;
  isPaused: boolean;
  intervalId: ReturnType<typeof setInterval> | null;
  start: (durationSeconds: number) => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  tick: () => void;
}

export const useTimerStore = create<TimerState>((set, get) => ({
  secondsRemaining: 0,
  isRunning: false,
  isPaused: false,
  intervalId: null,

  start: (durationSeconds) => {
    const existing = get().intervalId;
    if (existing) clearInterval(existing);

    const id = setInterval(() => {
      get().tick();
    }, 1000);

    set({
      secondsRemaining: durationSeconds,
      isRunning: true,
      isPaused: false,
      intervalId: id,
    });
  },

  pause: () => {
    const id = get().intervalId;
    if (id) clearInterval(id);
    set({ isPaused: true, isRunning: false, intervalId: null });
  },

  resume: () => {
    const id = setInterval(() => {
      get().tick();
    }, 1000);
    set({ isPaused: false, isRunning: true, intervalId: id });
  },

  reset: () => {
    const id = get().intervalId;
    if (id) clearInterval(id);
    set({
      secondsRemaining: 0,
      isRunning: false,
      isPaused: false,
      intervalId: null,
    });
  },

  tick: () => {
    const { secondsRemaining, intervalId } = get();
    if (secondsRemaining <= 1) {
      if (intervalId) clearInterval(intervalId);
      set({
        secondsRemaining: 0,
        isRunning: false,
        isPaused: false,
        intervalId: null,
      });
    } else {
      set({ secondsRemaining: secondsRemaining - 1 });
    }
  },
}));
