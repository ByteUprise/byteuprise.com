import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";
import { CONTACT } from "@/lib/site";

// DRAFT (17 Nov 2026): basic terms of service.
// DRAFT LEGAL TEXT — founder / legal review required before launch.
// Step 2 (18 Nov 2026): SEO metadata.
export const metadata: Metadata = {
  title: "Website Terms & Conditions",
  description:
    "Terms & Conditions for using byteuprise.org and applying for the free AI Full Stack Internship. Draft legal text.",
  alternates: { canonical: "/terms-of-service" },
  openGraph: {
    title: "Website Terms & Conditions | ByteUprise",
    description:
      "Terms for using byteuprise.org and applying for the free AI Full Stack Internship.",
    url: "/terms-of-service",
  },
};
export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      <div className="px-4 pb-16 pt-28 md:px-[105px] md:pt-32">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A78BFA]">
            Legal
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-4 text-sm text-gray-500">
            Draft — last updated 17 November 2026. This is draft legal text
            and needs founder / legal review before launch.
          </p>

          <section className="mt-10 space-y-6 text-gray-300">
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Services
              </h2>
              <p className="mt-2">
                ByteUprise provides website and software development, AI
                solutions and related services. The scope, deliverables and
                timeline for any project are agreed with the client before
                work starts — nothing on this website is a fixed-price offer,
                and no price is shown anywhere on the site.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Internships
              </h2>
              <p className="mt-2">
                The AI Full Stack Internship is free — there is no fee at any
                step. Internship durations are 1 Month, 45 Days, 3 Months and
                6 Months. Certificates are issued on successful completion and
                evaluation, and are logged by certificate ID in the ByteUprise
                Master Register.
              </p>
              <p className="mt-2">
                The internship does not promise a stipend, a job, or a
                placement. Project lists, batch dates and mentoring
                arrangements are confirmed with each batch.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Refunds and cancellation
              </h2>
              <p className="mt-2">
                The internship is free, so there is nothing to refund. For
                paid services, refund and cancellation terms are agreed in
                writing for each project before work starts.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Acceptable use
              </h2>
              <p className="mt-2">
                Do not use the forms on this website to send unlawful,
                misleading or harmful content, or to impersonate another
                person. We may decline an application or enquiry that does not
                meet the stated criteria.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Contact
              </h2>
              <p className="mt-2">
                ByteUprise, {CONTACT.addressPune}, {CONTACT.city}. Email:{" "}
                {CONTACT.emailGeneral}. Phone: {CONTACT.phones.join(", ")}.
              </p>
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
