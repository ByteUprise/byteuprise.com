import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "AI, web, mobile, cloud and software development services by ByteUprise, Nagpur, Maharashtra.",
  alternates: { canonical: "/Services" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
