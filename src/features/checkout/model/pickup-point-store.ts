"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type PickupPointStore = {
  pointId: string | null;
  hydrated: boolean;
  markHydrated: () => void;
  choose: (pointId: string) => void;
};

export const usePickupPoint = create<PickupPointStore>()(
  persist(
    (set) => ({
      pointId: null,
      hydrated: false,
      markHydrated: () => set({ hydrated: true }),
      choose: (pointId) => set({ pointId }),
    }),
    {
      name: "speclegion:pickup-point",
      partialize: (state) => ({ pointId: state.pointId }),
      onRehydrateStorage: () => (state) => {
        state?.markHydrated();
      },
    },
  ),
);
