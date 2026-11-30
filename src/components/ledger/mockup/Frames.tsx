"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};
/** True only after hydration; mockup data uses the viewer's clock and timezone. */
function useIsClient() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

/**
 * Light device chrome for product mockups (plain CSS, no images/gradients).
 * The inner app UI is `inert`: it's a picture of the product, so it never
 * fires real requests or traps keyboard focus. The frame itself has hover.
 */
export function BrowserFrame({
  url,
  children,
  className,
  bodyClassName,
  label = "Example",
  toolbar,
}: {
  url: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  label?: string;
  /** Interactive controls shown above the (inert) app UI. */
  toolbar?: ReactNode;
}) {
  const isClient = useIsClient();
  return (
    <figure
      className={cn(
        "group/frame overflow-hidden rounded-lg border border-border bg-background transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-foreground/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className
      )}
    >
      <div className="flex items-center gap-3 border-b border-border bg-muted/60 px-3 py-2">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-foreground/15 transition-colors group-hover/frame:bg-brand" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-[4px] bg-background px-2.5 py-1 font-mono text-[0.7rem] text-muted-foreground">
          {url}
        </span>
        <span className="hidden font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground sm:inline">
          {label}
        </span>
      </div>
      {toolbar && <div className="border-b border-border px-3 py-2.5 sm:px-5">{toolbar}</div>}
      <div inert className={cn("pointer-events-none min-h-64 select-none p-3 sm:p-5", bodyClassName)}>
        {isClient ? children : null}
      </div>
    </figure>
  );
}

export function PhoneFrame({
  children,
  className,
  title,
}: {
  children: ReactNode;
  className?: string;
  title: string;
}) {
  const isClient = useIsClient();
  return (
    <figure
      className={cn(
        "group/frame mx-auto w-full max-w-[22rem] overflow-hidden rounded-[1.75rem] border-[6px] border-foreground bg-background transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-border px-4 pb-2 pt-3">
        <span className="text-sm font-semibold">{title}</span>
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">Example</span>
      </div>
      <div inert className="pointer-events-none min-h-80 select-none space-y-2 p-3">
        {isClient ? children : null}
      </div>
    </figure>
  );
}
