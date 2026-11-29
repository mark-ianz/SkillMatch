import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Sansation, Inter_Tight, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import QueryClientProviderWrapper from "@/components/providers/QueryClientProviderWrapper";
import SessionProviderWrapper from "@/components/providers/SessionProviderWrapper";
import OnboardingReminder from "@/components/global/OnboardingReminder";
import PendingApprovalReminder from "@/components/global/PendingApprovalReminder";
import RejectedAccountReminder from "@/components/global/RejectedAccountReminder";
import ThemeProviderWrapper from "@/components/providers/ThemeProviderWrapper";

const geistSans = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  preload: false,
});

const sansation = Sansation({
  variable: "--font-sansation",
  subsets: ["latin"],
  weight: ["400", "700"],
  adjustFontFallback: false,
  fallback: ["system-ui", "arial"],
  display: "swap",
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

export const metadata: Metadata = {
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
  icons: {
    icon: [
      { url: "/logo/SkillMatch.png" },
      { url: "/logo/SkillMatch.png", sizes: "32x32", type: "image/png" },
      { url: "/logo/SkillMatch.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/logo/SkillMatch.png",
    apple: "/logo/SkillMatch.png",
    other: {
      rel: "icon",
      url: "/logo/SkillMatch.png",
    },
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "SkillMatch",
    title: "SkillMatch — OJT matching for QCU students",
    description:
      "OJT and internship openings for Quezon City University students, scored against your course and skills.",
    images: [
      {
        url: "/logo/SkillMatch.png",
        width: 1200,
        height: 630,
        alt: "SkillMatch Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SkillMatch — OJT matching for QCU students",
    description:
      "OJT and internship openings for Quezon City University students, scored against your course and skills.",
    images: ["/logo/SkillMatch.png"],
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
        className={`${geistSans.variable} ${geistMono.variable} ${sansation.variable} ${interTight.variable} ${instrumentSerif.variable} antialiased overflow-y-scroll`}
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
