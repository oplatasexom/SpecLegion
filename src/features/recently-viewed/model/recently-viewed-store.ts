"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export const RECENTLY_VIEWED_LIMIT = 10;

type RecentlyViewedStore = {
  ids: number[];
  hydrated: boolean;
  markHydrated: () => void;
  record: (id: number) => void;
  clear: () => void;
};

export const useRecentlyViewed = create<RecentlyViewedStore>()(
  persist(
    (set) => ({
      ids: [],
      hydrated: false,

      markHydrated: () => set({ hydrated: true }),

      record: (id) =>
        set((state) => ({
          ids: [id, ...state.ids.filter((item) => item !== id)].slice(
            0,
            RECENTLY_VIEWED_LIMIT,
          ),
        })),

      clear: () => set({ ids: [] }),
    }),
    {
      name: "speclegion:recently-viewed",
      partialize: (state) => ({ ids: state.ids }),
      onRehydrateStorage: () => (state) => {
        state?.markHydrated();
      },
    },
  ),
);
