import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Who We Are", template: "%s | ByteUprise" },
  description: "About ByteUprise, an AI-powered career growth and software company in Nagpur, Maharashtra.",
  alternates: { canonical: "/WhoWeAre" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
