import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web Development Packages",
  description: "Web development packages for startups and businesses by ByteUprise.",
  alternates: { canonical: "/WebDevelopmentPackages" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
