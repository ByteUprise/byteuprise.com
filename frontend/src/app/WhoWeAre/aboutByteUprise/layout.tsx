import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About ByteUprise",
  description: "About ByteUprise: internships, learning, AI tools and software services from Nagpur, Maharashtra.",
  alternates: { canonical: "/WhoWeAre/aboutByteUprise" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
