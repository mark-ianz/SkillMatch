import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CampusZine from "./prototype";

export const metadata: Metadata = {
  title: "Direction C — Campus Zine",
  robots: { index: false, follow: false },
};

export default function LabCPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <CampusZine />;
}
