import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";
import { ALL_SERVICES } from "@/lib/site";

// DRAFT rebuild (17 Nov 2026): Services overview — all 13 services on one
// page, each with a short honest description and a "Discuss Your Project"
// link. Separate detail pages exist only for AI Solutions and Web & Software
// Development; the rest stay on this overview until there is enough specific
// content to justify individual pages. No prices, no invented case studies.
// Step 2 (18 Nov 2026): SEO metadata; services without a detail page link
// straight to the contact form (their URL in site.ts is now /contact).
export const metadata: Metadata = {
  title: "Technology Services for Indian Businesses",
  description:
    "All 13 ByteUprise services for Indian businesses: web development, UI/UX, mobile apps, e-commerce, custom software, digital marketing and SEO, DevOps, APIs, cybersecurity, data analytics, ML/AI, blockchain and IT support.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Technology Services for Indian Businesses | ByteUprise",
    description:
      "Websites, AI, mobile apps, custom software and more — every engagement starts with a discussion.",
    url: "/services",
  },
};
export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      <div className="px-4 pb-16 pt-28 md:px-[105px] md:pt-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A78BFA]">
            Services
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-6xl">
            Services overview
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-gray-300">
            Everything ByteUprise offers for businesses — from a first website
            to custom software and AI. Every engagement starts with a
            discussion: we agree scope and timeline before building anything.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_SERVICES.map((service) => (
              <div
                key={service.name}
                className="flex flex-col rounded-3xl border border-gray-700 bg-zinc-950 p-6"
              >
                <h2 className="font-display text-xl font-semibold">
                  {service.name}
                </h2>
                <p className="mt-2 flex-1 text-gray-400">
                  {service.description}
                </p>
                <Link
                  href={service.url}
                  className="mt-4 inline-block w-fit rounded-full border border-[#8357DA] px-4 py-2 text-sm font-semibold text-[#A78BFA] hover:bg-[#8357DA] hover:text-white"
                >
                  {service.url === "/contact"
                    ? "Discuss Your Project →"
                    : "Learn more →"}
                </Link>
              </div>
            ))}
          </div>

          <section className="mt-16 rounded-3xl border border-[#8357DA]/50 bg-zinc-950 p-8 text-center">
            <h2 className="font-display text-2xl font-bold">
              Not sure where to start?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-gray-300">
              Tell us what you need and we will point you to the right
              package — or tell you honestly if it is not something we do.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block rounded-full bg-[#8C52FF] px-8 py-3 font-semibold text-white hover:bg-[#6D28D9]"
            >
              Discuss Your Project
            </Link>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
