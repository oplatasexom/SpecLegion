"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type CollectionStore = {
  ids: number[];
  hydrated: boolean;
  markHydrated: () => void;
  has: (id: number) => boolean;
  toggle: (id: number) => void;
  add: (id: number) => void;
  remove: (id: number) => void;
  clear: () => void;
};

export function createCollectionStore(storageKey: string) {
  return create<CollectionStore>()(
    persist(
      (set, get) => ({
        ids: [],
        hydrated: false,

        markHydrated: () => set({ hydrated: true }),

        has: (id) => get().ids.includes(id),

        toggle: (id) =>
          set((state) =>
            state.ids.includes(id)
              ? { ids: state.ids.filter((x) => x !== id) }
              : { ids: [...state.ids, id] },
          ),

        add: (id) =>
          set((state) =>
            state.ids.includes(id) ? state : { ids: [...state.ids, id] },
          ),

        remove: (id) => set((state) => ({ ids: state.ids.filter((x) => x !== id) })),

        clear: () => set({ ids: [] }),
      }),
      {
        name: storageKey,
        partialize: (state) => ({ ids: state.ids }),
        onRehydrateStorage: () => (state) => {
          state?.markHydrated();
        },
      },
    ),
  );
}
