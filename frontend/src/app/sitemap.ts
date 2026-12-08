import type { MetadataRoute } from "next";

const routes = [
  "",
  "/internshipplans",
  "/InternshipDomain",
  "/TrainingPrograms",
  "/Services",
  "/HomeServices",
  "/WebDevelopmentPackages",
  "/WebDevRoadmap",
  "/WhoWeAre",
  "/WhoWeAre/OurTeam",
  "/WhoWeAre/aboutByteUprise",
  "/WhoWeAre/OurCulture",
  "/WhoWeAre/whyByteUpriseInternship",
  "/Careers",
  "/OurInsights",
  "/letsConnect",
  "/TermsCondition",
  "/Refund",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `https://byteuprise.org${route}`,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
