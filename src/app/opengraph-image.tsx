import { OG_SIZE, ogCard } from "@/lib/og";

export const alt = "SkillMatch: your skills, matched. The OJT board for QCU students.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard({ lines: ["YOUR SKILLS,", "MATCHED."], footer: "The OJT board for Quezon City University students." });
}
