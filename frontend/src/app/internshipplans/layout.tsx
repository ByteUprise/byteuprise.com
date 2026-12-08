import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Internship Programs",
  description: "Free AI Full Stack and domain internship programs at ByteUprise, Nagpur, Maharashtra.",
  alternates: { canonical: "/internshipplans" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
