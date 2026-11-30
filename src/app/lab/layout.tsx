import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Archivo, Bricolage_Grotesque } from "next/font/google";
import type { ReactNode } from "react";

/** Round-3 design prototypes. Dev only: 404 in production, never indexed, linked nowhere. */
export const metadata: Metadata = {
  title: "Lab",
  robots: { index: false, follow: false, nocache: true },
};

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-bricolage",
  display: "swap",
});

export default function LabLayout({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV === "production") notFound();
  return <div className={`${archivo.variable} ${bricolage.variable}`}>{children}</div>;
}
