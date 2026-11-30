import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./tactile.module.css";

export type KeyTone = "cobalt" | "tomato" | "butter" | "mint" | "ink" | "paper";

const TONES: Record<KeyTone, { top: string; side: string; text: string }> = {
  cobalt: { top: "#2B3CFF", side: "#1A24A8", text: "#F4F1EA" },
  tomato: { top: "#FF4D2E", side: "#B8301A", text: "#141B2D" },
  butter: { top: "#FFD23F", side: "#C49A12", text: "#141B2D" },
  mint: { top: "#3DDC97", side: "#1F9A64", text: "#141B2D" },
  ink: { top: "#232B44", side: "#0B0F1C", text: "#F4F1EA" },
  paper: { top: "#F4F1EA", side: "#C9C2B3", text: "#141B2D" },
};

/**
 * A chunky keycap built from two flat layers: a solid side (the extrusion) and
 * the top face, which travels down on press. No images, no gradients; the
 * highlight is an inset edge. Press feedback is transform-only.
 */
export default function Keycap({
  tone,
  children,
  size = "md",
  className,
  style,
  as = "div",
  ...rest
}: {
  tone: KeyTone;
  children?: ReactNode;
  size?: "sm" | "md" | "lg" | "wide";
  className?: string;
  style?: CSSProperties;
  as?: "div" | "span" | "li";
} & Record<`data-${string}`, string | boolean | undefined>) {
  const t = TONES[tone];
  const Comp = as;
  return (
    <Comp
      className={cn(styles.key, styles[`key_${size}`], className)}
      style={{ ...style, ["--key-top" as string]: t.top, ["--key-side" as string]: t.side, ["--key-text" as string]: t.text }}
      {...rest}
    >
      <span aria-hidden className={styles.keyShadow} />
      <span aria-hidden className={styles.keySide} />
      <span className={styles.keyTop}>{children}</span>
    </Comp>
  );
}
