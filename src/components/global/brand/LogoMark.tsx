import { cn } from "@/lib/utils";
import { ARROW, DOT, FULL_BOX, ORBIT, TURN } from "./mark";

/**
 * SkillMatch mark: the student's arrow and the company's arrow going both ways round
 * one dot, the match. Colours follow the theme: the ink arrow inverts in dark mode,
 * the vermilion one stays.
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
      viewBox={FULL_BOX}
      className={cn("size-9 shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d={ARROW} fill="var(--foreground)" />
      <path d={ARROW} fill="var(--brand)" transform={TURN} />
      <circle {...DOT} className="fill-cobalt dark:fill-butter" />
      <g fill="none" stroke="var(--foreground)" strokeWidth="44" strokeLinecap="round" strokeLinejoin="round">
        <path d={ORBIT} />
        <path d={ORBIT} transform={TURN} />
      </g>
    </svg>
  );
}
