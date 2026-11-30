import { cn } from "@/lib/utils";

/**
 * SkillMatch mark: a tick made of two pieces that meet — a short stroke (the
 * student's skills) and a long vermilion stroke (the opening) — on an ink tile.
 * Colours follow the theme: the tile is the foreground ink, so it inverts in
 * dark mode. Flat, no gradients.
 */
export default function LogoMark({
  className,
  title,
}: {
  className?: string;
  /** Accessible name; omit when the mark sits next to the wordmark. */
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("size-8 shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect width="32" height="32" rx="7" fill="var(--foreground)" />
      {/* short piece */}
      <path d="M8.5 16.5 L13.5 21.5" stroke="var(--background)" strokeWidth="3.6" strokeLinecap="square" fill="none" />
      {/* long piece, meets the short one at the notch */}
      <path d="M15.8 19.2 L24 11" stroke="var(--brand)" strokeWidth="3.6" strokeLinecap="square" fill="none" />
    </svg>
  );
}
