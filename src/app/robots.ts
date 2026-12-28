import type { MetadataRoute } from "next";

const base =
  process.env.NEXTAUTH_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin", "/applicant/", "/company/dashboard", "/onboarding", "/settings"] },
    sitemap: new URL("/sitemap.xml", base).toString(),
  };
}
