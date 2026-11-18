import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";
import { CONTACT } from "@/lib/site";

// DRAFT (17 Nov 2026): basic privacy policy for form data.
// DRAFT LEGAL TEXT — founder / legal review required before launch.
// Step 2 (18 Nov 2026): SEO metadata.
export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for byteuprise.org — what information the contact and internship application forms collect and how ByteUprise uses it. Draft legal text.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: "Privacy Policy | ByteUprise",
    description:
      "How ByteUprise handles information submitted through its forms.",
    url: "/privacy-policy",
  },
};
export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      <div className="px-4 pb-16 pt-28 md:px-[105px] md:pt-32">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A78BFA]">
            Legal
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-gray-500">
            Draft — last updated 17 November 2026. This is draft legal text
            and needs founder / legal review before launch.
          </p>

          <section className="mt-10 space-y-6 text-gray-300">
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                What information we collect
              </h2>
              <p className="mt-2">
                When you use the contact form, we collect the details you
                provide: name, email address, phone number (if given), subject
                and your message. When you apply for the internship, we collect
                the details on the application form: name, email address,
                phone, college, course and year, preferred duration, current
                skills, availability, an optional portfolio link, and your
                answer to why you want to join.
              </p>
              <p className="mt-2">
                We do not collect government ID numbers, passwords, or
                payment details through this website.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                How we use it
              </h2>
              <p className="mt-2">
                We use your details only to respond to your enquiry or
                application, and to contact you about the internship or
                project you asked about. We do not sell your details to anyone.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Cookies and analytics
              </h2>
              <p className="mt-2">
                This website does not use advertising cookies. If analytics
                are added later, this policy will be updated to describe them.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Your choices
              </h2>
              <p className="mt-2">
                You can ask us to correct or delete the details you sent us by
                writing to{" "}
                <a
                  href={`mailto:${CONTACT.emailGeneral}`}
                  className="font-semibold text-[#A78BFA]"
                >
                  {CONTACT.emailGeneral}
                </a>
                .
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Contact
              </h2>
              <p className="mt-2">
                ByteUprise, {CONTACT.addressPune}, {CONTACT.city}. Email:{" "}
                {CONTACT.emailGeneral}.
              </p>
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
