import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter_Tight, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import QueryClientProviderWrapper from "@/components/providers/QueryClientProviderWrapper";
import SessionProviderWrapper from "@/components/providers/SessionProviderWrapper";
import OnboardingReminder from "@/components/global/OnboardingReminder";
import PendingApprovalReminder from "@/components/global/PendingApprovalReminder";
import RejectedAccountReminder from "@/components/global/RejectedAccountReminder";
import ThemeProviderWrapper from "@/components/providers/ThemeProviderWrapper";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  preload: false,
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  display: "swap",
});

const siteUrl =
  process.env.NEXTAUTH_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SkillMatch — OJT matching for QCU students",
    template: "%s | SkillMatch",
  },
  description:
    "SkillMatch is the OJT and internship board for Quezon City University students. See how each opening fits your course and skills, apply, and track every stage.",
  keywords: [
    "QCU",
    "Quezon City University",
    "internship",
    "OJT",
    "job matching",
    "student jobs",
    "career opportunities",
  ],
  authors: [{ name: "SkillMatch Team" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "SkillMatch",
    title: "SkillMatch — OJT matching for QCU students",
    description:
      "OJT and internship openings for Quezon City University students, scored against your course and skills.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SkillMatch — OJT matching for QCU students",
    description:
      "OJT and internship openings for Quezon City University students, scored against your course and skills.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistMono.variable} ${interTight.variable} ${instrumentSerif.variable} antialiased overflow-y-scroll`}
      >
        <ThemeProviderWrapper>
        <SessionProviderWrapper>
          <QueryClientProviderWrapper>
            {children}
            <OnboardingReminder />
            <PendingApprovalReminder />
            <RejectedAccountReminder />
          </QueryClientProviderWrapper>
        </SessionProviderWrapper>
        <Toaster />
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}
