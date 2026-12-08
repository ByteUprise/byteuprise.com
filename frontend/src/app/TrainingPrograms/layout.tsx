import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Training Programs",
  description: "Training programs in full stack development, web development, data science and AI at ByteUprise.",
  alternates: { canonical: "/TrainingPrograms" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
