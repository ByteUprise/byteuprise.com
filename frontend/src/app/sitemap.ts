import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Sitemap: only canonical, indexable, working (200) pages. No query
// parameters, no redirect targets (/letsConnect), no trailing slashes.
const PAGES = [
  "/",
  "/internships",
  "/internships/ai-full-stack",
  "/ai-solutions",
  "/web-software-development",
  "/services",
  "/contact",
  "/about",
  "/privacy-policy",
  "/terms-of-service",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: new Date("2026-11-18"),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/internships" ? 0.9 : 0.8,
  }));
}
