import { GraduationCap, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import Keycap, { keycapStyles as styles, type KeyTone } from "./Keycap";
import { BRAND_MARKS, type BrandKey } from "./brand-marks";

/**
 * One block of a student's profile: the course, a skill with a real brand
 * mark, or a skill drawn with a lucide icon and its name.
 */
export type SkillBlockDef = {
  id: string;
  /** What gets scored: the course abbreviation, or the skill as the student lists it. */
  value: string;
  kind: "course" | "skill";
  /** Accessible name. */
  label: string;
  tone: KeyTone;
  face: { brand: BrandKey } | { icon: LucideIcon; name: string } | { course: string };
  wide?: boolean;
};

function BrandSvg({ brand }: { brand: BrandKey }) {
  const mark = BRAND_MARKS[brand];
  return (
    <span className={styles.label}>
      <svg viewBox={mark.viewBox} className={cn(styles.logo, brand === "mysql" && styles.logoWide)} aria-hidden focusable="false">
        {mark.parts.map((p) => (
          <path key={p.d.slice(0, 16)} d={p.d} fill={p.fill} />
        ))}
      </svg>
    </span>
  );
}

/** The keycap face for a block. Decorative: callers carry the accessible name. */
export function SkillFace({ block }: { block: SkillBlockDef }) {
  const f = block.face;
  if ("brand" in f) return <BrandSvg brand={f.brand} />;
  if ("course" in f) {
    return (
      <span className={styles.course}>
        <GraduationCap className={styles.courseCap} aria-hidden strokeWidth={2.2} />
        <span className={styles.courseAbbr}>{f.course}</span>
        <span className={styles.courseBonus}>+40</span>
      </span>
    );
  }
  const Icon = f.icon;
  return (
    <span className="grid justify-items-center gap-[calc(var(--k)*0.06)]">
      <Icon className={styles.wideIcon} aria-hidden strokeWidth={2.2} />
      <span className={styles.name}>{f.name}</span>
    </span>
  );
}

export default function SkillBlock({
  block,
  interactive = false,
  className,
}: {
  block: SkillBlockDef;
  interactive?: boolean;
  className?: string;
}) {
  return (
    <Keycap tone={block.tone} wide={block.wide} interactive={interactive} className={className}>
      <SkillFace block={block} />
    </Keycap>
  );
}
