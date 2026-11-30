import { OG_SIZE, ogCard } from "@/lib/og";

export const alt = "SkillMatch FAQs";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ lines: ["ASKED", "OFTEN."], tone: "bone", footer: "Sign-up, match scores, applications and company approval." });
}
