import type { MetadataRoute } from "next";

const base =
  process.env.NEXTAUTH_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

/** Public marketing and help pages only; app pages sit behind sign-in. */
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/company", "/about", "/faqs", "/contact", "/terms-of-service", "/privacy-policy"].map((path) => ({
    url: new URL(path, base).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path === "/company" ? 0.9 : 0.6,
  }));
}
