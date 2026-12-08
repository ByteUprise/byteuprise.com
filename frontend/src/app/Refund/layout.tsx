import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Refund policy for ByteUprise programs and services.",
  alternates: { canonical: "/Refund" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
