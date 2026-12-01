import { OG_SIZE, ogCard } from "@/lib/og";

export const alt = "About SkillMatch, a QCU student project.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ lines: ["BUILT FOR", "ONE SCHOOL."], tone: "cobalt", footer: "A student project at Quezon City University." });
}
