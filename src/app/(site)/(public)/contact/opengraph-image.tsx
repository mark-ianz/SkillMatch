import { OG_SIZE, ogCard } from "@/lib/og";

export const alt = "Contact SkillMatch";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ lines: ["WRITE", "TO US."], tone: "signal", footer: "Questions about accounts, companies or applications." });
}
