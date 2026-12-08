import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Internship Domains",
  description: "Explore internship domains at ByteUprise: AI, web, Android, Java, Python, software development and more.",
  alternates: { canonical: "/InternshipDomain" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
