import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import IntercomComponent from "@/components/Intercom";
import { SITE_URL } from "@/lib/seo";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ByteUprise | Free Internships, AI & Web Development",
    template: "%s | ByteUprise",
  },
  description:
    "ByteUprise is a Pune-based startup offering AI solutions, website and software development, and a free AI Full Stack Internship for Indian students.",
  openGraph: {
    type: "website",
    siteName: "ByteUprise",
    locale: "en_IN",
    url: SITE_URL,
    title: "ByteUprise | Free Internships, AI & Web Development",
    description:
      "Free AI Full Stack Internships, AI solutions and website & software development for Indian students and businesses.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "ByteUprise — Free Internships, AI & Web Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ByteUprise | Free Internships, AI & Web Development",
    description:
      "Free AI Full Stack Internships, AI solutions and website & software development for Indian students and businesses.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: ["/favicon.ico?v=4"],
    apple: ["/apple-touch-icon.png?v=4"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} font-sans antialiased`}
      >
        <IntercomComponent />
        {children}
      </body>
    </html>
  );
}
