"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Renders wide example UI at its design width and scales it down to fit
 * narrower containers (never up), so tables stay whole on phones.
 */
export default function FitToWidth({ width, children }: { width: number; children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({ scale: 1, height: 0 });

  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const update = () => {
      const scale = Math.min(1, o.clientWidth / width);
      setFit({ scale, height: i.offsetHeight * scale });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div ref={outer} className="overflow-hidden" style={{ height: fit.height || undefined }}>
      <div ref={inner} style={{ width, transform: `scale(${fit.scale})`, transformOrigin: "0 0" }}>
        {children}
      </div>
    </div>
  );
}
