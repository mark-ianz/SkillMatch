import { cn } from "@/lib/utils";

/** "Skill" in the sans, "Match" in the serif italic — the identity's two voices. */
export default function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline font-sans text-[1.35rem] font-semibold leading-none tracking-[-0.03em] text-foreground",
        className
      )}
    >
      Skill
      <span className="font-serif text-[1.18em] font-normal italic tracking-[-0.01em] text-brand-strong">
        Match
      </span>
    </span>
  );
}
