import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and conditions for using ByteUprise services and programs.",
  alternates: { canonical: "/TermsCondition" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
