import React from "react";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";
import Link from "next/link";

export default function Testimonials() {
  return (
    <main className="min-h-screen bg-white text-gray-900 w-full overflow-x-hidden">
      <Header />
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Intern Stories</h1>
        <p className="text-lg text-gray-700 mb-10">
          ByteUprise interns learn by building real projects with mentor
          guidance across AI, web development, data and design domains.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/internshipplans" className="px-6 py-3 rounded-full bg-[#8357DA] text-white font-semibold">
            View Internship Programs
          </Link>
          <Link href="https://learn.byteuprise.org" className="px-6 py-3 rounded-full border border-[#8357DA] text-[#6D28D9] font-semibold">
            Explore Courses
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
