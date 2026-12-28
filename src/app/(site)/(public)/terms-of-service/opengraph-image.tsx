import { OG_SIZE, ogCard } from "@/lib/og";

export const alt = "SkillMatch Terms of Service";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ lines: ["TERMS OF", "SERVICE."], tone: "ink", footer: "The rules for using SkillMatch." });
}
