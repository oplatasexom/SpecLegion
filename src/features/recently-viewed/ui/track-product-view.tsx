"use client";

import { useEffect } from "react";

import { useRecentlyViewed } from "../model/recently-viewed-store";

export function TrackProductView({ productId }: { productId: number }) {
  const record = useRecentlyViewed((state) => state.record);

  useEffect(() => {
    record(productId);
  }, [record, productId]);

  return null;
}
