import type { NextConfig } from "next";

// Redirects (Step 2, 18 Nov 2026): every old public URL maps to its new
// canonical page with a 301 — the old pricing link (/internshipplans and the
// four plan names) must not stay live anywhere. Mock dashboards and
// SignIn/Signup are intentionally NOT redirected: there was no live portal
// behind them, so they 404 rather than point somewhere misleading.
// NOTE: the old /Services and /Service pages are NOT redirected — Next.js
// matches redirect sources case-insensitively, so those rules self-redirect
// the new lowercase /services page into a loop (caught in smoke test, 18 Nov).
// Old capitalised /Services and /Service URLs will 404; the canonical page
// is /services. The :path+ wildcards below need at least one segment —
// :path* (zero or more) also matched the bare /services route.
const nextConfig: NextConfig = {
  images: {
    // Pexels CDN is the only remote image host used. Photos are served
    // through next/image (WebP/AVIF + responsive sizes). Self-hosting was
    // blocked: the GitHub connector only pushes UTF-8 text, so binary JPEGs
    // cannot be committed from here (see DEV-REPORT) — the Pexels CDN URLs
    // below are stable, licensed-free links; swap to local files when a
    // binary upload path (git clone with auth / GitHub web UI) is available.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
        pathname: "/photos/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/internshipplans", destination: "/internships", permanent: true },
      { source: "/internshipplans/:path*", destination: "/internships/ai-full-stack", permanent: true },
      { source: "/WebDevelopmentPackages", destination: "/web-software-development", permanent: true },
      { source: "/WebDevelopmentPackages/:path*", destination: "/web-software-development", permanent: true },
      { source: "/TrainingPrograms", destination: "/internships", permanent: true },
      { source: "/TrainingPrograms/:path*", destination: "/internships", permanent: true },
      { source: "/InternshipDomain", destination: "/internships", permanent: true },
      { source: "/InternshipDomain/:path*", destination: "/internships", permanent: true },
      { source: "/WhoWeAre", destination: "/about", permanent: true },
      { source: "/WhoWeAre/:path*", destination: "/about", permanent: true },
      { source: "/Services/:path+", destination: "/services", permanent: true },
      { source: "/Service/:path+", destination: "/services", permanent: true },
      { source: "/Careers", destination: "/internships", permanent: true },
      { source: "/Careers/:path*", destination: "/internships", permanent: true },
      { source: "/HomeServices", destination: "/services", permanent: true },
      { source: "/OurInsights", destination: "/", permanent: true },
      { source: "/OurInsights/:path*", destination: "/", permanent: true },
      { source: "/WebDevRoadmap", destination: "/internships", permanent: true },
      { source: "/WebDevRoadmap/:path*", destination: "/internships", permanent: true },
      { source: "/Refund", destination: "/terms-of-service", permanent: true },
      { source: "/TermsCondition", destination: "/terms-of-service", permanent: true },
    ];
  },
};

export default nextConfig;
