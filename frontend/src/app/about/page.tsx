import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";
import { CONTACT } from "@/lib/site";

// DRAFT rebuild (17 Nov 2026): About page.
// No team photos (none verified), no invented team members, no numbers,
// no placement or scale claims. Only what is verifiable: what ByteUprise
// does, where it is based, and how it works.
// Step 2 (18 Nov 2026): SEO metadata.
export const metadata: Metadata = {
  title: "About ByteUprise | Technology & Learning in India",
  description:
    "About ByteUprise: a Pune startup building websites, software and AI for Indian businesses — and running a free AI Full Stack Internship for Indian students.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About ByteUprise | Technology & Learning in India",
    description:
      "A Pune startup in web development, software and AI — and free hands-on internships for students.",
    url: "/about",
  },
};
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      <div className="px-4 pb-16 pt-28 md:px-[105px] md:pt-32">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A78BFA]">
            About
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-6xl">
            About ByteUprise
          </h1>

          <section className="mt-10">
            <h2 className="font-display text-2xl font-bold">Who we are</h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-300">
              ByteUprise is a startup from Pune, India, working in web
              development, UI/UX design, software development and AI solutions.
              We build websites, web applications and AI features for startups
              and small businesses — and we run internships and hands-on
              training to help students build practical, real-world skills.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-gray-300">
              We believe learning should be accessible, engaging, and truly
              transformative. That is why the AI Full Stack Internship is free:
              students who cannot pay for expensive courses should still be
              able to learn by building.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="font-display text-2xl font-bold">What we do</h2>
            <ul className="mt-4 space-y-3 text-lg text-gray-300">
              <li className="flex gap-3">
                <span className="text-[#8C52FF]">✓</span>
                <span>
                  <strong className="text-white">AI Solutions</strong> —
                  website assistants, business automation and custom AI.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#8C52FF]">✓</span>
                <span>
                  <strong className="text-white">
                    Web &amp; software development
                  </strong>{" "}
                  — business websites, e-commerce stores and custom systems.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#8C52FF]">✓</span>
                <span>
                  <strong className="text-white">Services</strong> — UI/UX,
                  mobile apps, digital marketing and SEO, DevOps and cloud,
                  APIs, cybersecurity, data analytics, ML/AI, blockchain and
                  IT support.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#8C52FF]">✓</span>
                <span>
                  <strong className="text-white">Internships</strong> — the
                  free AI Full Stack Internship, 1 Month to 6 Months, 100%
                  online.
                </span>
              </li>
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="font-display text-2xl font-bold">How we work</h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-300">
              Every engagement starts with a discussion. We agree the scope,
              timeline and what is included before any building starts, build
              in the open, test on real devices, and stay available for
              support after launch.
            </p>
          </section>

          <section className="mt-12 rounded-3xl border border-gray-700 bg-zinc-950 p-8">
            <h2 className="font-display text-2xl font-bold">Based in Pune</h2>
            <p className="mt-4 whitespace-pre-line text-gray-300">
              {CONTACT.addressPune}
              {"\n"}
              {CONTACT.city}
            </p>
            <p className="mt-4 text-gray-300">
              <a
                href={`mailto:${CONTACT.emailGeneral}`}
                className="font-semibold text-[#A78BFA]"
              >
                {CONTACT.emailGeneral}
              </a>{" "}
              ·{" "}
              <a href={`tel:${CONTACT.phones[0]}`} className="font-semibold text-[#A78BFA]">
                {CONTACT.phones[0]}
              </a>
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block rounded-full bg-[#8C52FF] px-6 py-3 font-semibold text-white hover:bg-[#6D28D9]"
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
