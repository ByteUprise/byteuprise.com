import type { Metadata } from "next";
import { Suspense } from "react";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";
import ContactForm from "@/components/ContactForm";
import { CONTACT } from "@/lib/site";

// DRAFT rebuild (17 Nov 2026): Contact page — form plus verified details
// only. The form has no backend connected yet (see ContactForm / DEV-REPORT).
// Step 2 (18 Nov 2026): SEO metadata; package links (?package=slug) preselect
// the package in the form (Suspense boundary required for useSearchParams).
export const metadata: Metadata = {
  title: "Contact ByteUprise | Projects & Internship Enquiries",
  description:
    "Contact ByteUprise about a website, AI feature or full system — or about the free AI Full Stack Internship. Email contact@byteuprise.org / hr@byteuprise.org, or call 73879 43653.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact ByteUprise | Projects & Internship Enquiries",
    description:
      "Tell us what you need — a website, an AI feature, a full system, or the free internship.",
    url: "/contact",
  },
};
export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      <div className="px-4 pb-16 pt-28 md:px-[105px] md:pt-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A78BFA]">
            Contact
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-6xl">
            Discuss Your Project
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-gray-300">
            Tell us what you need — a website, an AI feature, a full system,
            or the free internship — and we will get back to you.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <Suspense>
                <ContactForm />
              </Suspense>
            </div>
            <div className="lg:col-span-2">
              <div className="rounded-3xl border border-gray-700 bg-zinc-950 p-8">
                <h2 className="font-display text-2xl font-bold">Reach us directly</h2>
                <div className="mt-6 space-y-5 text-gray-300">
                  <div>
                    <p className="text-sm font-semibold text-[#A78BFA]">
                      General enquiries
                    </p>
                    <a
                      href={`mailto:${CONTACT.emailGeneral}`}
                      className="hover:text-white"
                    >
                      {CONTACT.emailGeneral}
                    </a>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#A78BFA]">
                      Internship enquiries
                    </p>
                    <a
                      href={`mailto:${CONTACT.emailHr}`}
                      className="hover:text-white"
                    >
                      {CONTACT.emailHr}
                    </a>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#A78BFA]">Phone</p>
                    {CONTACT.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone}`}
                        className="mr-4 hover:text-white"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#A78BFA]">Office</p>
                    <p className="whitespace-pre-line">
                      {CONTACT.addressPune}
                      {"\n"}
                      {CONTACT.city}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#A78BFA]">Instagram</p>
                    <a
                      href={CONTACT.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white"
                    >
                      @byteuprise
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
