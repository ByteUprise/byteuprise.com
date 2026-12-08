import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
  async redirects() {
    return [
      { source: "/InternshipDomain/ai", destination: "/InternshipDomain", permanent: false },
      { source: "/InternshipDomain/cybersecurity", destination: "/InternshipDomain", permanent: false },
      { source: "/InternshipDomain/datascience", destination: "/InternshipDomain", permanent: false },
      { source: "/InternshipDomain/machinelearning", destination: "/InternshipDomain", permanent: false },
      { source: "/InternshipDomain/uiux-design", destination: "/InternshipDomain", permanent: false },
      { source: "/Plans", destination: "/internshipplans", permanent: false },
      { source: "/Plans/BasicPlan", destination: "/internshipplans/basic-plan", permanent: false },
      { source: "/Plans/EssentialPlan", destination: "/internshipplans/essential-plan", permanent: false },
      { source: "/Plans/GrowthPlan", destination: "/internshipplans/growth-plan", permanent: false },
      { source: "/Plans/MasteryPlan", destination: "/internshipplans/mastery-plan", permanent: false },
      { source: "/WebDevelopmentPackages/StarterWebPackage", destination: "/WebDevelopmentPackages", permanent: false },
      { source: "/WebDevelopmentPackages/BusinessWebPackage", destination: "/WebDevelopmentPackages", permanent: false },
      { source: "/WebDevelopmentPackages/EnterpriseWebPackage", destination: "/WebDevelopmentPackages", permanent: false },
      { source: "/WhoWeAre/Team", destination: "/WhoWeAre/OurTeam", permanent: false },
      { source: "/team", destination: "/WhoWeAre/OurTeam", permanent: false },
      { source: "/internships/all", destination: "/InternshipDomain", permanent: false },
      { source: "/learn/:path*", destination: "https://learn.byteuprise.org", permanent: false },
    ];
  },
};

export default nextConfig;
