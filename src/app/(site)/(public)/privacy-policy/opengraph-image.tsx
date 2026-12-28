import { OG_SIZE, ogCard } from "@/lib/og";

export const alt = "SkillMatch Privacy Policy";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ lines: ["PRIVACY", "POLICY."], tone: "ink", footer: "What SkillMatch collects and why." });
}
