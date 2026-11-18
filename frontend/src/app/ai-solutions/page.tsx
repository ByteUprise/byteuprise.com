import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";
import { AI_PACKAGES, PROCESS_STEPS } from "@/lib/site";
import { serviceJsonLd } from "@/lib/seo";

// DRAFT rebuild (17 Nov 2026): AI Solutions page.
// Three packages as starting scopes — no prices, no "starting from", no
// currency symbols, no price comparison. Every package has a
// "Discuss Your Project" button; final scope and timeline are confirmed
// after discussion.
// Step 2 (18 Nov 2026): SEO metadata + Service JSON-LD; each package now
// states the problem it solves and delivery/handover; buttons link to the
// contact form with the package preselected (?package= slug).
export const metadata: Metadata = {
  title: "AI Solutions for Small Businesses in India",
  description:
    "Practical AI for Indian small businesses: an AI website assistant that answers customers, business automation that removes repetitive work, and custom AI built around a specific problem. Scope confirmed after discussion — no prices on the page.",
  alternates: { canonical: "/ai-solutions" },
  openGraph: {
    title: "AI Solutions for Small Businesses in India | ByteUprise",
    description:
      "AI website assistants, business automation and custom AI for Indian small businesses — scoped after a discussion.",
    url: "/ai-solutions",
  },
};
export default function AISolutionsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceJsonLd(
              "AI Solutions",
              "Practical AI for small businesses and startups: website assistants, business automation and custom AI.",
              AI_PACKAGES.map((pkg) => ({
                name: pkg.name,
                description: `${pkg.bestFor} ${pkg.problem}`,
              }))
            )
          ),
        }}
      />
      <Header />
      <div className="px-5 pb-16 pt-28 md:px-8 md:pt-32">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A78BFA]">
            Services · AI Solutions
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-6xl">
            AI Solutions
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-gray-300">
            Customers expect instant answers, and repetitive work eats your
            team&apos;s day. ByteUprise builds practical AI for small
            businesses and startups: chatbots that answer customers,
            automation that removes repetitive work, and custom AI built
            around a specific problem. Every business needs a different
            implementation, so these packages are starting scopes, not fixed
            products — the final scope is confirmed after we discuss your
            project.
          </p>

          {/* How an AI Website Assistant works — an understandable workflow */}
          <section className="mt-12 rounded-2xl border border-gray-700 bg-zinc-950 p-6 md:p-8">
            <h2 className="font-display text-2xl font-bold">
              How an AI Website Assistant works
            </h2>
            <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  step: "1",
                  title: "A customer asks",
                  text: "A visitor asks a question on your website, at any hour.",
                },
                {
                  step: "2",
                  title: "The assistant answers",
                  text: "It answers from the FAQs and content you approved — nothing invented.",
                },
                {
                  step: "3",
                  title: "It hands over",
                  text: "Enquiries and leads go to your WhatsApp or email for follow-up.",
                },
                {
                  step: "4",
                  title: "You stay in control",
                  text: "You review conversations and update answers whenever you want.",
                },
              ].map((s) => (
                <li key={s.step}>
                  <p className="flex h-10 w-10 items-center justify-center rounded-full bg-[#8C52FF] font-display text-lg font-bold">
                    {s.step}
                  </p>
                  <p className="mt-3 font-display font-semibold">{s.title}</p>
                  <p className="mt-1 text-sm text-gray-400">{s.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {AI_PACKAGES.map((pkg) => (
              <article
                key={pkg.slug}
                className="flex flex-col rounded-2xl border border-gray-700 bg-zinc-950 p-8"
              >
                <h2 className="font-display text-2xl font-bold">{pkg.name}</h2>
                <p className="mt-3 text-sm font-semibold text-[#A78BFA]">
                  Best for
                </p>
                <p className="mt-1 text-gray-300">{pkg.bestFor}</p>

                <p className="mt-6 text-sm font-semibold text-[#A78BFA]">
                  The problem it solves
                </p>
                <p className="mt-1 text-gray-300">{pkg.problem}</p>

                <p className="mt-6 text-sm font-semibold text-[#A78BFA]">
                  What is included
                </p>
                <ul className="mt-2 space-y-2 text-gray-300">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-[#8C52FF]">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-sm font-semibold text-[#A78BFA]">
                  Client provides
                </p>
                <ul className="mt-2 space-y-2 text-gray-300">
                  {pkg.clientProvides.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-[#8C52FF]">•</span>
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-sm font-semibold text-[#A78BFA]">
                  How success is measured
                </p>
                <p className="mt-1 text-gray-300">{pkg.success}</p>

                <p className="mt-6 text-sm font-semibold text-[#A78BFA]">
                  What it does not include
                </p>
                <p className="mt-1 text-sm text-gray-400">{pkg.notIncluded}</p>

                <p className="mt-6 text-sm font-semibold text-[#A78BFA]">
                  Delivery and handover
                </p>
                <p className="mt-1 text-sm text-gray-400">{pkg.handover}</p>

                <div className="mt-8">
                  <Link
                    href={`/contact?package=${pkg.slug}`}
                    className="inline-block rounded-full bg-[#8C52FF] px-6 py-3 font-semibold text-white hover:bg-[#6D28D9]"
                  >
                    Discuss This Package
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <section className="mt-16">
            <h2 className="font-display text-3xl font-bold">How delivery works</h2>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
            <p className="mt-6 max-w-3xl text-gray-400">
              Typical delivery stages for an AI package: understand the
              problem, prepare data and content, build and test, deploy, and
              hand over with support. Your involvement is needed at the start
              (problem, data, access) and at review points — we handle the
              building. Every assistant is tested against your approved FAQs
              before launch, and a human reviews handover cases: the assistant
              answers only from content you approved.
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
