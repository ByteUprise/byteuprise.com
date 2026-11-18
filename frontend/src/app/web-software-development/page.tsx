import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";
import { DEV_PACKAGES, PROCESS_STEPS } from "@/lib/site";
import { serviceJsonLd } from "@/lib/seo";

// DRAFT rebuild (17 Nov 2026): Web & Software Development page.
// Three packages as starting scopes — no prices, no price-based comparison,
// no "most popular" labels. Each package lists deliverables, technology,
// revisions, testing, launch and after-launch support.
// Step 2 (18 Nov 2026): SEO metadata + Service JSON-LD; each package now
// states the problem it solves and delivery/handover; buttons link to the
// contact form with the package preselected (?package= slug); the
// "Get a Project Estimate" button was removed (it hinted at pricing);
// office-team stock photo added (labelled, not the ByteUprise team).
export const metadata: Metadata = {
  title: "Website & Software Development in India",
  description:
    "Business websites, e-commerce stores and custom web software for Indian businesses — responsive, tested on real devices and supported after launch. Scope confirmed after discussion.",
  alternates: { canonical: "/web-software-development" },
  openGraph: {
    title: "Website & Software Development in India | ByteUprise",
    description:
      "Business websites, e-commerce and custom software, built around your business and supported after launch.",
    url: "/web-software-development",
  },
};
const TECH_BY_PACKAGE: Record<string, string[]> = {
  "business-website": ["Next.js", "React", "Tailwind CSS", "SEO basics"],
  "ecommerce-website": [
    "Next.js",
    "React",
    "Payment gateway",
    "Order management",
  ],
  "custom-web-software": [
    "Next.js / React",
    "Node.js",
    "Database (MongoDB / MySQL)",
    "APIs",
  ],
};

export default function WebSoftwareDevelopmentPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceJsonLd(
              "Website & Software Development",
              "Business websites, e-commerce stores and custom web software for Indian businesses.",
              DEV_PACKAGES.map((pkg) => ({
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
            Services · Development
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-6xl">
            Web &amp; Software Development
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-gray-300">
            Websites and software built around your business — responsive,
            tested on real devices, and supported after launch. These packages
            are starting scopes; the final scope and timeline are confirmed
            after we discuss your project.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {DEV_PACKAGES.map((pkg) => (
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
                  Technology used
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TECH_BY_PACKAGE[pkg.slug].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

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

                <p className="mt-6 text-sm text-gray-400">
                  <strong className="text-white">Delivery focus:</strong>{" "}
                  {pkg.focus}
                </p>
                <p className="mt-2 text-sm text-gray-400">
                  Includes revisions, testing, launch support and support
                  after launch. The number of revisions and the support period
                  are agreed in the project scope.
                </p>

                <p className="mt-6 text-sm font-semibold text-[#A78BFA]">
                  Delivery and handover
                </p>
                <p className="mt-1 text-sm text-gray-400">{pkg.handover}</p>

                <div className="mt-8 flex flex-wrap gap-3">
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
            <figure className="mt-8 max-w-3xl">
              <Image
                src="https://images.pexels.com/photos/16323438/pexels-photo-16323438.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="A team of professionals working together on laptops around a table in a modern office"
                width={1200}
                height={800}
                sizes="(max-width: 768px) 100vw, 768px"
                className="w-full rounded-2xl border border-gray-700"
              />
              <figcaption className="mt-2 text-sm text-gray-500">
                A development team collaborating — stock photo, not the
                ByteUprise team.
              </figcaption>
            </figure>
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
          </section>

          <section className="mt-16 rounded-2xl border border-[#8357DA]/50 bg-zinc-950 p-8">
            <h2 className="font-display text-2xl font-bold">
              What you provide, what we handle
            </h2>
            <p className="mt-3 max-w-3xl text-gray-300">
              You provide the content — text, photos, logo, product details
              and business policies — and access to the accounts integrations
              need (for example payment gateway, WhatsApp or maps, all set up
              in accounts you own). We handle structure, design, building,
              testing on real devices, launch and handover. Review stages are
              agreed in the scope: you approve the design and the content
              before anything goes live, and support after launch covers fixes
              and small updates for the agreed period.
            </p>
          </section>

          <section className="mt-16 rounded-2xl border border-[#8357DA]/50 bg-zinc-950 p-8">
            <h2 className="font-display text-2xl font-bold">
              Not sure which package fits?
            </h2>
            <p className="mt-3 max-w-2xl text-gray-300">
              Tell us what you need — a business website, an online store, or
              a system built around your process — and we will recommend the
              right starting scope. Other services (UI/UX, mobile apps, digital
              marketing and SEO, DevOps, cloud, APIs, cybersecurity, data
              analytics, ML/AI, blockchain and IT support) are listed on the{" "}
              <Link href="/services" className="font-semibold text-[#A78BFA]">
                Services overview
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
