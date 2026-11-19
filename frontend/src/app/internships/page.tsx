import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";
import Faq from "@/components/Internship/faq";
import { INTERNSHIP_BATCH, INTERNSHIP_DURATIONS } from "@/lib/site";

// DRAFT rebuild (17 Nov 2026): Internships overview.
// One programme only — the Free AI Full Stack Internship. No prices,
// no stipend or placement promises, no "10,000+" claim, no GBJBuzz.
// Step 2 (18 Nov 2026): SEO metadata, campus photo (Pexels stock, labelled).
export const metadata: Metadata = {
  title: "Free AI Full Stack Internships in India",
  description:
    "The free AI Full Stack Internship from ByteUprise: learn frontend, backend, databases, APIs and AI by building real projects. 1 Month, 45 Days, 3 Months and 6 Months, 100% online, certificate on completion.",
  alternates: { canonical: "/internships" },
  openGraph: {
    title: "Free AI Full Stack Internships in India | ByteUprise",
    description:
      "Learn AI and full stack development by building real projects — free, 100% online, with a certificate on completion.",
    url: "/internships",
  },
};
export default function InternshipsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      <div className="px-5 pb-16 pt-28 md:px-8 md:pt-32">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A78BFA]">
            Internships
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-6xl">
            Free AI Full Stack Internship
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-gray-300">
            Learn AI and full stack development by building real projects, with
            tasks, feedback, and a certificate on completion. No fee at any
            step.
          </p>

          <figure className="mt-8 max-w-3xl">
            <Image
              src="https://images.pexels.com/photos/4622108/pexels-photo-4622108.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Three students in blazers studying together with a laptop and books on a campus lawn"
              width={1200}
              height={800}
              sizes="(max-width: 768px) 100vw, 768px"
              className="w-full rounded-2xl border border-gray-700"
            />
            <figcaption className="mt-2 text-sm text-gray-500">
              Students studying together on campus — stock photo, not
              ByteUprise interns.
            </figcaption>
          </figure>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-[#8357DA] px-4 py-2 text-sm font-semibold">
              {INTERNSHIP_BATCH.mode}
            </span>
            <span className="rounded-full border border-[#8357DA] px-4 py-2 text-sm font-semibold">
              1 Month · 45 Days · 3 Months · 6 Months
            </span>
            <span className="rounded-full border border-[#8357DA] px-4 py-2 text-sm font-semibold">
              Certificate on completion
            </span>
          </div>

          <section className="mt-16">
            <h2 className="font-display text-3xl font-bold">
              What does “AI Full Stack” mean?
            </h2>
            <p className="mt-4 max-w-3xl text-gray-300">
              It means building complete web applications — frontend, backend,
              databases and APIs — and adding AI to them: using AI APIs,
              building AI features, and shipping working products, not just
              watching tutorials.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {["Frontend", "Backend", "Databases", "APIs", "AI Integration"].map(
                (area) => (
                  <div
                    key={area}
                    className="rounded-2xl border border-gray-700 bg-zinc-950 p-5 text-center font-display font-semibold"
                  >
                    {area}
                  </div>
                )
              )}
            </div>
          </section>

          <section className="mt-16">
            <h2 className="font-display text-3xl font-bold">
              Choose your duration
            </h2>
            <p className="mt-4 max-w-3xl text-gray-300">
              All four durations are free. Longer durations go deeper — more
              backend, more AI, testing, deployment and a capstone project.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {INTERNSHIP_DURATIONS.map((d) => (
                <Link
                  key={d.id}
                  href={`/internships/ai-full-stack#duration-${d.id}`}
                  className="flex flex-col rounded-2xl border border-gray-700 bg-zinc-950 p-6 transition-all hover:-translate-y-1 hover:border-[#8C52FF]"
                >
                  <p className="font-display text-2xl font-bold">{d.label}</p>
                  <p className="mt-2 text-sm font-semibold text-[#A78BFA]">
                    Who it suits
                  </p>
                  <p className="mt-1 flex-1 text-sm text-gray-300">{d.whoSuits}</p>
                  <p className="mt-4 text-sm font-semibold text-[#A78BFA]">
                    What you learn
                  </p>
                  <p className="mt-1 text-sm text-gray-300">{d.scope}</p>
                  <p className="mt-4 text-sm font-semibold text-[#A78BFA]">
                    Example project
                  </p>
                  <p className="mt-1 text-sm text-gray-300">
                    Sample outcome: {d.outcome}
                  </p>
                  <p className="mt-4 text-sm text-gray-400">
                    Prerequisites: {d.prerequisites}
                  </p>
                  <p className="mt-2 text-sm text-gray-400">
                    Commitment: weekly schedule shared with selected interns.
                  </p>
                  <p className="mt-4 text-sm font-semibold text-[#A78BFA]">
                    View Programme →
                  </p>
                </Link>
              ))}
            </div>
            <div className="mt-8">
              <Link
                href="/internships/ai-full-stack"
                className="inline-block rounded-full bg-[#8C52FF] px-8 py-3 font-semibold text-white hover:bg-[#6D28D9]"
              >
                See full programme details
              </Link>
            </div>
          </section>

          <section className="mt-16">
            <h2 className="font-display text-3xl font-bold">Who can apply</h2>
            <p className="mt-4 max-w-3xl text-gray-300">
              Students, freshers and aspiring developers. Basic familiarity
              with HTML, CSS and JavaScript helps, but is not a barrier to
              applying — what matters is the willingness to learn and to
              complete the work.
            </p>
          </section>

          <section className="mt-16">
            <h2 className="font-display text-3xl font-bold">
              How it works
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  step: "1",
                  title: "Apply",
                  description:
                    "Fill in the application form with your details and preferred duration.",
                },
                {
                  step: "2",
                  title: "Review",
                  description:
                    "Our team reviews applications and confirms the selected interns.",
                },
                {
                  step: "3",
                  title: "Selection & onboarding",
                  description:
                    "Selected interns receive an offer letter and onboarding details.",
                },
                {
                  step: "4",
                  title: "Start",
                  description:
                    "The batch starts with structured tasks, mentoring and regular reviews.",
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl border border-gray-700 bg-zinc-950 p-6"
                >
                  <p className="flex h-12 w-12 items-center justify-center rounded-full bg-[#8C52FF] font-display text-xl font-bold">
                    {s.step}
                  </p>
                  <h3 className="mt-4 font-display text-lg font-semibold">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-400">{s.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-16 rounded-2xl border border-[#8357DA]/50 bg-zinc-950 p-8">
            <h2 className="font-display text-2xl font-bold">
              What participants receive
            </h2>
            <ul className="mt-4 space-y-2 text-gray-300">
              <li className="flex gap-2">
                <span className="text-[#8C52FF]">✓</span>
                Structured tasks and project work, with feedback and evaluation
                on submissions
              </li>
              <li className="flex gap-2">
                <span className="text-[#8C52FF]">✓</span>
                Certificate on successful completion, logged by certificate ID
                (CIN) in the ByteUprise Master Register
              </li>
              <li className="flex gap-2">
                <span className="text-[#8C52FF]">✓</span>
                Offer letter before the batch starts
              </li>
              <li className="flex gap-2">
                <span className="text-[#8C52FF]">✓</span>
                Experience letter after completion and evaluation
              </li>
            </ul>
            <p className="mt-6 text-sm text-gray-500">
              The internship does not promise a stipend, a job or a placement.
              Certificate verification is by CIN and Master Register record.
            </p>
          </section>
        </div>
      </div>
      <Faq />
      <Footer />
    </main>
  );
}
