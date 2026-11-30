import { APPLICATION_STATUS_CONFIG } from "@/const/applicationStatusConfig";
import { cn } from "@/lib/utils";

/** The real pipeline order shown in the application tracker (status IDs). */
const PIPELINE = [8, 13, 14, 9, 10, 11] as const;

/**
 * Read-only strip of the application stages, using the tracker's own labels
 * and icons from `APPLICATION_STATUS_CONFIG`.
 */
export default function StatusLedger({
  highlight = 9,
  compact = false,
}: {
  highlight?: number;
  /** Three columns max, for narrow containers. */
  compact?: boolean;
}) {
  return (
    <ol className={cn("grid grid-cols-2 border-l border-t border-border sm:grid-cols-3", !compact && "lg:grid-cols-6")}>
      {PIPELINE.map((id, i) => {
        const cfg = APPLICATION_STATUS_CONFIG[id];
        const Icon = cfg.icon;
        const active = id === highlight;
        return (
          <li
            key={id}
            className={cn(
              "flex min-h-28 flex-col justify-between gap-6 border-b border-r border-border p-4",
              active && "bg-foreground text-background"
            )}
            aria-current={active ? "step" : undefined}
          >
            <span
              className={cn(
                "font-mono text-[0.7rem] tabular-nums",
                active ? "text-brand" : "text-muted-foreground"
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="flex items-start gap-2 text-sm font-medium leading-snug">
              <Icon className={cn("mt-0.5 size-4 shrink-0", active ? "text-brand" : "text-muted-foreground")} />
              {cfg.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
