"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const subscribe = () => () => {};

/**
 * Renders children only after hydration. Lab demos show dates relative to the
 * viewer's clock (interview times, "2 days ago"); rendering them on the server
 * too would mismatch once the dev server's module copy is from an earlier hour.
 */
export default function ClientOnly({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  const isClient = useSyncExternalStore(subscribe, () => true, () => false);
  return <>{isClient ? children : fallback}</>;
}
