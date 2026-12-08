import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact ByteUprise, Nagpur, Maharashtra for internships, courses and services.",
  alternates: { canonical: "/letsConnect" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
