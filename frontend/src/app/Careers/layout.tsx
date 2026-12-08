import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers",
  description: "Careers and internship opportunities at ByteUprise, Nagpur, Maharashtra.",
  alternates: { canonical: "/Careers" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
