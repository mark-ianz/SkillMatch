import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create account",
  description:
    "Create a SkillMatch account. Students sign up with the email on their QCU record; companies register for admin approval.",
};

// The sign-up UI is rendered by the parent layout (AuthTabs).
export default function Signup() {
  return null;
}
