import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import IntercomComponent from "@/components/Intercom";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://byteuprise.org"),
  title: { default: "ByteUprise", template: "%s | ByteUprise" },
  alternates: { canonical: "/" },
  description: "ByteUprise — internships, courses and AI/software services from Nagpur, Maharashtra.",
  icons:{
    icon:[{url:'/images/byteuprise-icon.svg',type:'image/svg+xml',sizes:'512x512'}],
    apple:[{url:'/images/byteuprise-icon.svg',sizes:'512x512'}],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('byteuprise-theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}" }} /></head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900`}
      >
        <IntercomComponent />
        {children}
      </body>
    </html>
  );
}
