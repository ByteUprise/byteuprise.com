import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Culture",
  description: "The ByteUprise culture: learning, building and growing together.",
  alternates: { canonical: "/WhoWeAre/OurCulture" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
