import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Business Services",
  description: "Software and AI services for businesses by ByteUprise, Nagpur, Maharashtra.",
  alternates: { canonical: "/HomeServices" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
