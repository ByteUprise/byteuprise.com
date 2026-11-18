import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/footer";
import EmpowerCoders from "@/components/EmpowerCoders";
import Benefits from "@/components/services/ExperienceKeyBenefits";
import Faq from "@/components/Internship/faq";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import {
  AI_PACKAGES,
  CONTACT,
  DEV_PACKAGES,
  INTERNSHIP_DURATIONS,
  PROCESS_STEPS,
} from "@/lib/site";

// DRAFT rebuild (17 Nov 2026) — homepage per the ChatGPT rebuild plan.
// Removed vs the old homepage: placement-logo marquee, invented graduate
// testimonials, "10,000+ interns" claim, price-plan cards, placeholder news.
// No prices, no GBJBuzz, no unverified claims anywhere on this page.
// Step 2 (18 Nov 2026): SEO metadata + Organization/WebSite JSON-LD,
// duration cards link to the detail-page anchors, one real photo (Pexels
// stock, labelled as such — not ByteUprise interns).
export const metadata: Metadata = {
  title: {
    absolute: "ByteUprise | Free Internships, AI & Web Development",
  },
  description:
    "ByteUprise offers a free AI Full Stack Internship for Indian students and AI, website and software development for Indian businesses. Based in Pune, India.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "ByteUprise | Free Internships, AI & Web Development",
    description:
      "Free AI Full Stack Internships, AI solutions and website & software development for Indian students and businesses.",
    url: "/",
  },
};
const SERVICE_CARDS = [
  {
    name: "AI Solutions",
    description:
      "Chatbots, automation and custom AI for small businesses — scoped after a discussion, never priced on the page.",
    url: "/ai-solutions",
  },
  {
    name: "Web Development",
    description:
      "Responsive, fast websites and web apps built with modern frameworks.",
    url: "/web-software-development",
  },
  {
    name: "Mobile Apps",
    description: "Android and iOS apps, from idea to store listing.",
    url: "/services",
  },
  {
    name: "Custom Software",
    description:
      "Software built around a specific business process, not a generic template.",
    url: "/web-software-development",
  },
  {
    name: "UI/UX Design",
    description:
      "Clear, usable interfaces designed around the people who will use them.",
    url: "/services",
  },
  {
    name: "Digital Marketing & SEO",
    description:
      "Search visibility and campaigns that bring enquiries, not just traffic.",
    url: "/services",
  },
];

const TECH_STACK = [
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "MongoDB",
  "MySQL",
  "HTML5",
  "JavaScript",
  "TypeScript",
  "Git & GitHub",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            organizationJsonLd(),
            websiteJsonLd(),
          ]),
        }}
      />
      <Header />
      <Hero />

      {/* Two journeys — students and businesses, separated */}
      <section className="border-y border-gray-800 px-5 py-14 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-4 md:grid-cols-2">
          <Link
            href="/internships"
            className="rounded-2xl border border-gray-700 bg-zinc-950 p-6 transition-all hover:-translate-y-1 hover:border-[#8C52FF] md:p-8"
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-[#A78BFA]">
              For students
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold md:text-4xl">
              Learn by building, for free
            </h2>
            <p className="mt-3 text-gray-400">
              The free AI Full Stack Internship — 1 Month, 45 Days, 3 Months
              or 6 Months, 100% online, with tasks, feedback and a
              certificate on completion. No fee at any step.
            </p>
            <span className="mt-4 inline-block text-sm font-semibold text-[#A78BFA]">
              Explore Free Internships →
            </span>
          </Link>
          <Link
            href="/ai-solutions"
            className="rounded-2xl border border-gray-700 bg-zinc-950 p-6 transition-all hover:-translate-y-1 hover:border-[#8C52FF] md:p-8"
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-[#A78BFA]">
              For businesses
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold md:text-4xl">
              Websites, software and AI that work
            </h2>
            <p className="mt-3 text-gray-400">
              Business websites, online stores, custom software and practical
              AI — scoped after a discussion, built properly, supported after
              launch.
            </p>
            <span className="mt-4 inline-block text-sm font-semibold text-[#A78BFA]">
              Discuss Your Project →
            </span>
          </Link>
        </div>
      </section>

      {/* Internship section */}
      <section className="bg-gradient-to-br from-black via-black to-[#2a1650] px-5 py-14 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1200px] text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A78BFA]">
            Internships
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
            Free AI Full Stack Internship
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-300">
            Learn AI and full stack development by building real projects, with
            tasks, feedback, and a certificate on completion. No fee at any
            step. 100% online.
          </p>
          <figure className="mx-auto mt-8 max-w-3xl">
            <Image
              src="https://images.pexels.com/photos/16070143/pexels-photo-16070143.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Four students working together on a laptop in a classroom"
              width={1200}
              height={800}
              sizes="(max-width: 768px) 100vw, 768px"
              className="w-full rounded-2xl border border-gray-700"
            />
            <figcaption className="mt-2 text-sm text-gray-500">
              Students learning by building — stock photo, not ByteUprise
              interns.
            </figcaption>
          </figure>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INTERNSHIP_DURATIONS.map((d) => (
              <Link
                key={d.id}
                href={`/internships/ai-full-stack#duration-${d.id}`}
                className="rounded-2xl border border-[#8357DA]/50 bg-black/60 p-6 text-left transition-all hover:-translate-y-1 hover:border-[#8C52FF]"
              >
                <p className="font-display text-2xl font-bold text-white">{d.label}</p>
                <p className="mt-2 text-sm text-gray-300">{d.scope}</p>
                <p className="mt-4 text-sm font-semibold text-[#A78BFA]">
                  → {d.outcome}
                </p>
                <p className="mt-2 text-xs font-semibold text-gray-400">
                  Explore the {d.label} internship
                </p>
              </Link>
            ))}
          </div>
          <Link
            href="/internships"
            className="mt-10 inline-block rounded-full bg-[#8C52FF] px-8 py-3 font-semibold text-white hover:bg-[#6D28D9]"
          >
            Explore Free Internships
          </Link>
        </div>
      </section>

      {/* Sample project brief — what interns actually build (illustrative) */}
      <section className="px-5 py-14 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A78BFA]">
            Genuine work
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
            A sample project brief
          </h2>
          <p className="mt-4 max-w-3xl text-gray-300">
            This is an illustrative brief of the kind interns work on — not a
            client project. The exact project list for each batch is announced
            with the batch.
          </p>
          <div className="mt-8 rounded-2xl border border-gray-700 bg-zinc-950 p-6 md:p-8">
            <p className="font-display text-xl font-semibold">
              Sample brief — 45 Days: a website for a local coaching institute
            </p>
            <ul className="mt-4 space-y-2 text-gray-300">
              <li className="flex gap-2">
                <span className="text-[#8C52FF]">✓</span>
                A responsive website with course pages, a contact form and a
                WhatsApp enquiry button.
              </li>
              <li className="flex gap-2">
                <span className="text-[#8C52FF]">✓</span>
                A small backend that stores enquiries and shows them in a
                simple admin list.
              </li>
              <li className="flex gap-2">
                <span className="text-[#8C52FF]">✓</span>
                An AI assistant that answers common questions from the
                institute&apos;s own FAQ content.
              </li>
              <li className="flex gap-2">
                <span className="text-[#8C52FF]">✓</span>
                Submitted for review, with mentor feedback and an evaluated
                final version.
              </li>
            </ul>
            <Link
              href="/internships/ai-full-stack#duration-45-days"
              className="mt-6 inline-block font-semibold text-[#A78BFA] hover:text-white"
            >
              Explore the 45 Days internship →
            </Link>
          </div>
        </div>
      </section>

      {/* AI packages preview */}
      <section className="bg-zinc-950 px-5 py-14 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-[#A78BFA]">
            AI Solutions
          </p>
          <h2 className="mt-2 text-center font-display text-3xl font-bold md:text-4xl">
            AI packages, scoped to your business
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-gray-400">
            Every business needs a different AI implementation. These are
            starting scopes — the final scope and timeline are confirmed after
            we discuss your project.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {AI_PACKAGES.map((pkg) => (
              <div
                key={pkg.slug}
                className="rounded-2xl border border-gray-700 bg-black p-6"
              >
                <h3 className="font-display text-xl font-semibold">{pkg.name}</h3>
                <p className="mt-2 text-sm text-gray-400">{pkg.bestFor}</p>
                <ul className="mt-4 space-y-2 text-sm text-gray-300">
                  {pkg.includes.slice(0, 3).map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-[#8C52FF]">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/ai-solutions"
              className="inline-block rounded-full bg-[#8C52FF] px-6 py-3 font-semibold text-white hover:bg-[#6D28D9]"
            >
              See all AI packages
            </Link>
          </div>
        </div>
      </section>

      {/* Development packages preview */}
      <section className="px-5 py-14 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-[#A78BFA]">
            Development Packages
          </p>
          <h2 className="mt-2 text-center font-display text-3xl font-bold md:text-4xl">
            Websites and software, built properly
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {DEV_PACKAGES.map((pkg) => (
              <div
                key={pkg.slug}
                className="rounded-2xl border border-gray-700 bg-zinc-950 p-6"
              >
                <h3 className="font-display text-xl font-semibold">{pkg.name}</h3>
                <p className="mt-2 text-sm text-gray-400">{pkg.bestFor}</p>
                <p className="mt-4 text-sm text-gray-300">{pkg.focus}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/web-software-development"
              className="inline-block rounded-full border border-[#8357DA] px-6 py-3 font-semibold text-[#A78BFA] hover:bg-[#8357DA] hover:text-white"
            >
              See development packages
            </Link>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="px-5 py-14 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-[#A78BFA]">
            What we do
          </p>
          <h2 className="mt-2 text-center font-display text-3xl font-bold md:text-4xl">
            Services built for growing businesses
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_CARDS.map((service) => (
              <Link
                key={service.name}
                href={service.url}
                className="rounded-2xl border border-gray-700 bg-zinc-950 p-6 transition-all hover:-translate-y-1 hover:border-[#8C52FF]"
              >
                <h3 className="font-display text-xl font-semibold">{service.name}</h3>
                <p className="mt-2 text-gray-400">{service.description}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-[#A78BFA]">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="px-5 py-14 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="text-center font-display text-3xl font-bold md:text-4xl">
            Technologies you will work with
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-gray-400">
            The AI Full Stack Internship teaches the modern full stack — the
            same tools we use to build client websites and software.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-gray-700 bg-zinc-950 px-4 py-2 text-sm font-medium text-gray-200"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-gray-700 bg-zinc-950 p-8">
              <h3 className="font-display text-2xl font-bold">
                Hands-on learning. Real-world impact.
              </h3>
              <p className="mt-3 text-gray-400">
                Interns build dynamic websites using HTML, CSS, JavaScript and
                React — from business landing pages to full-stack web apps.
                It is all real, hands-on work.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-700 bg-gradient-to-bl from-purple-900 via-red-700 to-blue-900 p-8">
              <h3 className="font-display text-2xl font-bold">
                Let&apos;s Collaborate — Even Without an Internship!
              </h3>
              <p className="mt-3 text-gray-200">
                Startups, students, freelancers — we&apos;re open for
                collaboration!
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-block rounded-2xl bg-white/20 px-5 py-2 text-lg hover:bg-[#8C52FF]"
              >
                Start your project
              </Link>
            </div>
          </div>
        </div>
      </section>

      <EmpowerCoders />
      <Benefits />

      {/* Process */}
      <section className="px-5 py-14 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="text-center font-display text-3xl font-bold md:text-4xl">
            How we work
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-gray-700 bg-zinc-950 p-6"
              >
                <p className="flex h-12 w-12 items-center justify-center rounded-full bg-[#8C52FF] font-display text-xl font-bold">
                  {step.step}
                </p>
                <h3 className="mt-4 font-display text-lg font-semibold">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-gray-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq />
      {/* Contact preview */}
      <section className="border-t border-gray-800 px-5 py-14 text-center md:px-8 md:py-24">
        <h2 className="font-display text-3xl font-bold md:text-4xl">
          Have a project in mind?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-gray-400">
          Tell us what you need — a website, an AI feature, or a full system —
          and we will discuss scope and timeline with you.
        </p>
        <div className="mt-6 flex flex-col items-center gap-2 text-gray-200">
          <a
            href={`mailto:${CONTACT.emailGeneral}`}
            className="font-semibold text-[#A78BFA] hover:text-white"
          >
            {CONTACT.emailGeneral}
          </a>
          <p>
            {CONTACT.phones.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone}`}
                className="mx-2 hover:text-white"
              >
                {phone}
              </a>
            ))}
          </p>
        </div>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded-full bg-[#8C52FF] px-8 py-3 font-semibold text-white hover:bg-[#6D28D9]"
        >
          Discuss Your Project
        </Link>
      </section>

      <Footer />
    </main>
  );
}
