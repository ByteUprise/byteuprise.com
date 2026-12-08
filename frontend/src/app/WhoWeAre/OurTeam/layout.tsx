import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the ByteUprise team, led by Pratik Jaypurkar, Founder & CEO.",
  alternates: { canonical: "/WhoWeAre/OurTeam" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
