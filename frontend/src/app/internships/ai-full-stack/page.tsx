import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";
import Faq from "@/components/Internship/faq";
import ApplicationForm from "@/components/ApplicationForm";
import { INTERNSHIP_BATCH, INTERNSHIP_DURATIONS } from "@/lib/site";
import { internshipProgramJsonLd } from "@/lib/seo";

// DRAFT rebuild (17 Nov 2026): Internship detail page.
// Batch date and last date are PROPOSED ONLY (not founder-confirmed) —
// flagged in code and in DEV-REPORT. Project names/stack are NOT invented:
// the page shows learning outcomes per duration and notes that the project
// list is announced with the batch. No stipend, no placement, no verify link.
// Step 2 (18 Nov 2026): single detail page kept (not split into four
// duration URLs — the curricula differ in depth, not enough to justify four
// near-duplicate pages); SEO metadata + EducationalOccupationalProgram
// JSON-LD; every duration section now answers prior knowledge, topics/tools,
// mode and commitment, project, review, completion and certificate.
export const metadata: Metadata = {
  title: "Free AI Full Stack Internship — 1 Month, 45 Days, 3 Months, 6 Months",
  description:
    "The free AI Full Stack Internship from ByteUprise: four durations, one programme. Learn frontend, backend, databases, APIs and AI by building real projects — 100% online, no fee at any step, certificate on completion.",
  alternates: { canonical: "/internships/ai-full-stack" },
  openGraph: {
    title: "Free AI Full Stack Internship | ByteUprise",
    description:
      "Four free durations — 1 Month, 45 Days, 3 Months, 6 Months. Build real full-stack projects with AI, 100% online.",
    url: "/internships/ai-full-stack",
  },
};

// Shared across durations: what is known, and what is shared after selection
// (weekly schedule is not fixed in any confirmed source — it is not invented).
const SHARED = {
  priorKnowledge:
    "Basic familiarity with HTML, CSS and JavaScript helps, but is not a barrier to applying.",
  commitment:
    "100% online. The weekly schedule and time commitment are shared with selected interns before the batch starts.",
  review:
    "Tasks are submitted for review; mentors give feedback on submissions and work is evaluated.",
  completion:
    "Completion requires meeting the criteria for the chosen duration — submitted tasks, evaluated project work and a final review.",
  certificate:
    "Certificate on successful completion and evaluation, logged by certificate ID (CIN) in the ByteUprise Master Register. Offer letter before the batch; experience letter after completion and evaluation.",
};

const CURRICULUM = [
  {
    id: "1-month",
    duration: "1 Month",
    modules: [
      "Foundations: how the web works, Git and GitHub",
      "Responsive frontend: HTML, CSS, JavaScript, Tailwind",
      "Introductory API use",
    ],
    outcome: "Portfolio-ready website",
    priorKnowledge: SHARED.priorKnowledge,
  },
  {
    id: "45-days",
    duration: "45 Days",
    modules: [
      "Everything in 1 Month",
      "Backend basics: Node.js and Express",
      "Database introduction: MongoDB",
      "AI API integration",
    ],
    outcome: "Small working full-stack application",
    priorKnowledge:
      "Comfort with the 1 Month topics is expected — each duration builds on the one before it. Basic familiarity with HTML, CSS and JavaScript helps, but is not a barrier to applying.",
  },
  {
    id: "3-months",
    duration: "3 Months",
    modules: [
      "Everything in 45 Days",
      "Full-stack workflows and authentication",
      "AI features in the application",
      "Testing and deployment",
    ],
    outcome: "Deployed capstone application",
    priorKnowledge:
      "Comfort with the 45 Days topics is expected — each duration builds on the one before it.",
  },
  {
    id: "6-months",
    duration: "6 Months",
    modules: [
      "Everything in 3 Months",
      "Larger project scope and live projects",
      "Collaboration and code reviews",
      "Documentation and iterative development",
    ],
    outcome: "Substantial application with documented contributions",
    priorKnowledge:
      "Comfort with the 3 Months topics is expected — each duration builds on the one before it.",
  },
];

export default function InternshipDetailPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(internshipProgramJsonLd()),
        }}
      />
      <Header />
      <div className="px-4 pb-16 pt-28 md:px-[105px] md:pt-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A78BFA]">
            Internships · AI Full Stack
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-6xl">
            Free AI Full Stack Internship
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-gray-300">
            AI Full Stack means building complete web applications — frontend,
            backend, databases and APIs — and adding AI to them: using AI
            APIs, building AI features, and shipping working products, not
            just watching tutorials. Learn it by building real projects, with
            tasks, feedback, and a certificate on completion. No fee at any
            step.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-gray-700 bg-zinc-950 p-5">
              <p className="text-sm text-gray-400">Batch starts (proposed)</p>
              <p className="mt-1 font-display text-lg font-semibold">
                {INTERNSHIP_BATCH.batchStartLabel}
              </p>
            </div>
            <div className="rounded-2xl border border-gray-700 bg-zinc-950 p-5">
              <p className="text-sm text-gray-400">Last date to apply (proposed)</p>
              <p className="mt-1 font-display text-lg font-semibold">
                {INTERNSHIP_BATCH.lastDateLabel}
              </p>
            </div>
            <div className="rounded-2xl border border-gray-700 bg-zinc-950 p-5">
              <p className="text-sm text-gray-400">Mode · Fee</p>
              <p className="mt-1 font-display text-lg font-semibold">
                {INTERNSHIP_BATCH.mode} · Free
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            Batch date and last date are proposed and will be confirmed before
            the announcement goes live.
          </p>

          <section className="mt-16">
            <h2 className="font-display text-3xl font-bold">
              Duration comparison
            </h2>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-gray-700 text-sm uppercase tracking-wide text-gray-400">
                    <th className="py-3 pr-4">Duration</th>
                    <th className="py-3 pr-4">What you learn</th>
                    <th className="py-3">What you ship</th>
                  </tr>
                </thead>
                <tbody>
                  {INTERNSHIP_DURATIONS.map((d) => (
                    <tr key={d.id} className="border-b border-gray-800 align-top">
                      <td className="py-4 pr-4 font-display font-semibold">
                        {d.label}
                      </td>
                      <td className="py-4 pr-4 text-gray-300">{d.scope}</td>
                      <td className="py-4 font-semibold text-[#A78BFA]">{d.outcome}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-16">
            <h2 className="font-display text-3xl font-bold">Curriculum</h2>
            <p className="mt-4 max-w-3xl text-gray-300">
              Each duration builds on the one before it. The exact project
              list for the batch is announced with the batch — the outcomes
              below are sample project outcomes, showing what each duration is
              designed to produce.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              {CURRICULUM.map((c) => (
                <div
                  key={c.duration}
                  id={`duration-${c.id}`}
                  className="scroll-mt-32 rounded-3xl border border-gray-700 bg-zinc-950 p-6"
                >
                  <h3 className="font-display text-xl font-semibold">
                    {c.duration}
                  </h3>
                  <p className="mt-3 text-sm font-semibold text-[#A78BFA]">
                    This internship is free. There is no payment step.
                  </p>
                  <p className="mt-1 text-sm text-gray-400">
                    Review the learning plan and participation requirements
                    below before applying.
                  </p>
                  <p className="mt-4 text-sm font-semibold text-[#A78BFA]">
                    Topics and tools
                  </p>
                  <ul className="mt-2 space-y-2 text-sm text-gray-300">
                    {c.modules.map((m) => (
                      <li key={m} className="flex gap-2">
                        <span className="text-[#8C52FF]">✓</span>
                        {m}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm font-semibold text-[#A78BFA]">
                    Sample project outcome: {c.outcome}
                  </p>
                  <p className="mt-4 text-sm text-gray-300">
                    <strong className="text-white">Prior knowledge:</strong>{" "}
                    {c.priorKnowledge}
                  </p>
                  <p className="mt-2 text-sm text-gray-300">
                    <strong className="text-white">Mode and commitment:</strong>{" "}
                    {SHARED.commitment}
                  </p>
                  <p className="mt-2 text-sm text-gray-300">
                    <strong className="text-white">Review process:</strong>{" "}
                    {SHARED.review}
                  </p>
                  <p className="mt-2 text-sm text-gray-300">
                    <strong className="text-white">Completion criteria:</strong>{" "}
                    {SHARED.completion}
                  </p>
                  <p className="mt-2 text-sm text-gray-300">
                    <strong className="text-white">Certificate:</strong>{" "}
                    {SHARED.certificate}
                  </p>
                  <p className="mt-4 text-sm text-gray-300">
                    <strong className="text-white">
                      Application review and onboarding:
                    </strong>{" "}
                    Applications are reviewed in the order received; selected
                    interns receive an offer letter and onboarding details
                    before the batch starts. Applying does not guarantee
                    selection.
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-gray-700 bg-zinc-950 p-8">
              <h2 className="font-display text-2xl font-bold">How it works</h2>
              <ul className="mt-4 space-y-3 text-gray-300">
                <li>
                  <strong className="text-white">Delivery:</strong> 100%
                  online — tasks, submissions and reviews happen remotely.
                </li>
                <li>
                  <strong className="text-white">Mentoring:</strong> guidance
                  and feedback on submissions, with regular reviews.
                </li>
                <li>
                  <strong className="text-white">Assessment:</strong>{" "}
                  submissions are evaluated; completion requires meeting the
                  criteria for the chosen duration.
                </li>
                <li>
                  <strong className="text-white">Portal:</strong> portal and
                  task-dashboard details are shared after selection.
                </li>
              </ul>
            </div>
            <div className="rounded-3xl border border-gray-700 bg-zinc-950 p-8">
              <h2 className="font-display text-2xl font-bold">
                What you receive
              </h2>
              <ul className="mt-4 space-y-3 text-gray-300">
                <li>Structured tasks and project work with feedback</li>
                <li>
                  Certificate on successful completion, logged by certificate
                  ID (CIN) in the ByteUprise Master Register
                </li>
                <li>Offer letter before the batch starts</li>
                <li>Experience letter after completion and evaluation</li>
              </ul>
              <p className="mt-4 text-sm text-gray-500">
                No stipend, no job or placement guarantee. Certificate
                verification is by CIN and Master Register record.
              </p>
            </div>
          </section>

          <section className="mt-16">
            <ApplicationForm />
            <p className="mt-4 text-center text-sm text-gray-500">
              Questions? Write to{" "}
              <a
                href="mailto:hr@byteuprise.org"
                className="font-semibold text-[#A78BFA]"
              >
                hr@byteuprise.org
              </a>{" "}
              or call 7387943653 / 7263020556.
            </p>
          </section>

          <p className="mt-12 text-center">
            <Link href="/internships" className="font-semibold text-[#A78BFA] hover:text-white">
              ← Back to Internships overview
            </Link>
          </p>
        </div>
      </div>
      <Faq />
      <Footer />
    </main>
  );
}
