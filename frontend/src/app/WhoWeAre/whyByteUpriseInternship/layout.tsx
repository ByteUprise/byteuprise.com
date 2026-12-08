import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Why ByteUprise Internship",
  description: "Why choose a ByteUprise internship: real projects, mentor guidance and career growth.",
  alternates: { canonical: "/WhoWeAre/whyByteUpriseInternship" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
