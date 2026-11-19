import type { NextConfig } from "next";

// Redirects (Step 2, 18 Nov 2026; extended 18 Nov 2026 after Pratik's
// no-deletion instruction): every old public URL maps to its new
// canonical page with a 301 — the old pricing link (/internshipplans and the
// four plan names) must not stay live anywhere. No old file is deleted:
// redirects run before the filesystem is checked, so the old pages stay in
// the repo but are never served. Mock dashboards and SignIn/Signup ARE
// redirected now (added 18 Nov): there is no live portal behind them, so
// they point at the closest public page instead of rendering fake invoices.
// NOTE: the old /Services and /Service BARE pages are NOT redirected here —
// Next.js matches redirect sources case-insensitively, so those rules
// self-redirect the new lowercase /services page into a loop (caught in
// smoke test, 18 Nov). The bare capitalised URLs are handled by
// src/middleware.ts with an exact-case pathname check instead; the
// :path+ wildcards below need at least one segment — :path* (zero or more)
// also matched the bare /services route.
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
      // Dashboards + auth (added 18 Nov 2026, no-deletion plan): no live
      // portal exists, so each points at the closest public page.
      // UserDashboard / Dashboard were intern-facing -> internships;
      // ClientDashboard was client-facing -> services; admin has no public
      // equivalent -> contact; SignIn -> contact; Signup was how
      // applicants registered -> the internship application page.
      { source: "/UserDashboard", destination: "/internships", permanent: true },
      { source: "/UserDashboard/:path*", destination: "/internships", permanent: true },
      { source: "/Dashboard", destination: "/internships", permanent: true },
      { source: "/Dashboard/:path*", destination: "/internships", permanent: true },
      { source: "/ClientDashboard", destination: "/services", permanent: true },
      { source: "/ClientDashboard/:path*", destination: "/services", permanent: true },
      { source: "/adminDashboard", destination: "/contact", permanent: true },
      { source: "/adminDashboard/:path*", destination: "/contact", permanent: true },
      { source: "/SignIn", destination: "/contact", permanent: true },
      { source: "/SignIn/:path*", destination: "/contact", permanent: true },
      { source: "/Signup", destination: "/internships/ai-full-stack", permanent: true },
      { source: "/Signup/:path*", destination: "/internships/ai-full-stack", permanent: true },
    ];
  },
};

export default nextConfig;
