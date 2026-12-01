import type { CSSProperties, ReactNode } from "react";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./keycap.module.css";

export type KeyTone = "bone" | "signal" | "butter" | "cobalt" | "ink";

/** A's palette as keycaps: face, extrusion and the ink/bone that sits on the face (AA on each). */
export const KEY_TONES: Record<KeyTone, { top: string; side: string; text: string }> = {
  bone: { top: "#EFEBE3", side: "#B9B09E", text: "#0C0C0E" },
  signal: { top: "#FF4F1A", side: "#B33410", text: "#0C0C0E" },
  butter: { top: "#FFD23F", side: "#BF9415", text: "#0C0C0E" },
  cobalt: { top: "#3D3BFF", side: "#2321A8", text: "#EFEBE3" },
  ink: { top: "#232327", side: "#000000", text: "#EFEBE3" },
};

/**
 * A chunky 3D keycap (from the tactile prototype, recoloured to A). Size it
 * with the `--key` custom property (default 76px). Set `interactive` to give
 * it press physics: the face travels down on :active, lifts on hover.
 * An ancestor's data-state="hit" presses it in and shows a signal check;
 * "miss" shows a minus tag. Wide keys span two grid columns (--key-gap).
 */
export default function Keycap({
  tone,
  wide = false,
  interactive = false,
  className,
  style,
  children,
}: {
  tone: KeyTone;
  wide?: boolean;
  interactive?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const t = KEY_TONES[tone];
  return (
    <span
      className={cn(styles.key, wide && styles.wide, interactive && styles.interactive, className)}
      style={{ ...style, ["--key-top" as string]: t.top, ["--key-side" as string]: t.side, ["--key-text" as string]: t.text }}
    >
      <span aria-hidden className={styles.shadow} />
      <span aria-hidden className={styles.side} />
      <span className={styles.top}>{children}</span>
      {/* state tags, shown by an ancestor's data-state="hit|miss" */}
      <span aria-hidden className={cn(styles.badge, styles.badgeHit)}>
        <Check strokeWidth={3.5} />
      </span>
      <span aria-hidden className={cn(styles.badge, styles.badgeMiss)}>
        <Minus strokeWidth={3.5} />
      </span>
    </span>
  );
}

export { styles as keycapStyles };
