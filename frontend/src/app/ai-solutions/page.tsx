import Link from "next/link";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";
import { AI_PACKAGES, PROCESS_STEPS } from "@/lib/site";

// DRAFT rebuild (17 Nov 2026): AI Solutions page.
// Three packages as starting scopes — no prices, no "starting from", no
// currency symbols, no price comparison. Every package has a
// "Discuss Your Project" button; final scope and timeline are confirmed
// after discussion.
export default function AISolutionsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      <div className="px-4 pb-16 pt-28 md:px-[105px] md:pt-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A78BFA]">
            Services · AI Solutions
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-6xl">
            AI Solutions
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-gray-300">
            Practical AI for small businesses and startups — chatbots that
            answer customers, automation that removes repetitive work, and
            custom AI built around a specific problem. Every business needs a
            different implementation, so these packages are starting scopes,
            not fixed products.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {AI_PACKAGES.map((pkg) => (
              <article
                key={pkg.slug}
                className="flex flex-col rounded-3xl border border-gray-700 bg-zinc-950 p-8"
              >
                <h2 className="font-display text-2xl font-bold">{pkg.name}</h2>
                <p className="mt-3 text-sm font-semibold text-[#A78BFA]">
                  Best for
                </p>
                <p className="mt-1 text-gray-300">{pkg.bestFor}</p>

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

                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="inline-block rounded-full bg-[#8C52FF] px-6 py-3 font-semibold text-white hover:bg-[#6D28D9]"
                  >
                    Discuss Your Project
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
                  className="rounded-3xl border border-gray-700 bg-zinc-950 p-6"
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
              building.
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
