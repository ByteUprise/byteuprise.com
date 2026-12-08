import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web Development Roadmap",
  description: "A practical web development learning roadmap from ByteUprise.",
  alternates: { canonical: "/WebDevRoadmap" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
