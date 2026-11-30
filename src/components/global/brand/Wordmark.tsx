import { cn } from "@/lib/utils";

/** SKILLMATCH in the condensed display face; "MATCH" carries the signal colour. */
export default function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline font-display text-[1.45rem] font-extrabold uppercase leading-none tracking-[-0.02em] text-foreground [font-variation-settings:'wdth'_75]",
        className
      )}
    >
      Skill
      <span className="text-brand-strong">Match</span>
    </span>
  );
}
