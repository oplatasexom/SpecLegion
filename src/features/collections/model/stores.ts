"use client";

import { createCollectionStore } from "./create-collection-store";

export const useFavorites = createCollectionStore("speclegion:favorites");
export const useBookmarks = createCollectionStore("speclegion:bookmarks");

export function useCollectionCount(store: typeof useFavorites): number {
  return store((s) => (s.hydrated ? s.ids.length : 0));
}
