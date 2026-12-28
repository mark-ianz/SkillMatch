"use client";

import { useSyncExternalStore } from "react";

/**
 * Subscribes to a media query. `serverValue` is used for SSR and the
 * hydration pass, then the real value takes over without a mismatch.
 */
export function useMedia(query: string, serverValue = false): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue
  );
}

/** OS-level reduced motion. Only these users get static versions of scroll scenes. */
export const useReducedMotion = () => useMedia("(prefers-reduced-motion: reduce)");
