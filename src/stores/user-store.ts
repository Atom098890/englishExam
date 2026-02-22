import { create } from "zustand";

interface UserState {
  userId: string | null;
  email: string | null;
  targetBand: 5 | 6 | 7 | 8;
  streakDays: number;
  setUser: (user: {
    userId: string;
    email: string;
    targetBand: 5 | 6 | 7 | 8;
    streakDays: number;
  }) => void;
  setTargetBand: (band: 5 | 6 | 7 | 8) => void;
  setStreakDays: (days: number) => void;
  clear: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  userId: null,
  email: null,
  targetBand: 6,
  streakDays: 0,
  setUser: (user) => set(user),
  setTargetBand: (band) => set({ targetBand: band }),
  setStreakDays: (days) => set({ streakDays: days }),
  clear: () => set({ userId: null, email: null, targetBand: 6, streakDays: 0 }),
}));
