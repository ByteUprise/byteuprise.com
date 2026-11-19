"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AI_PACKAGES, DEV_PACKAGES } from "@/lib/site";

// DRAFT (17 Nov 2026): contact form. There is NO backend wired up yet —
// submitting shows a confirmation message and the data is NOT sent anywhere.
// Before launch, wire this to the chosen backend (see DEV-REPORT).
// Step 2 (18 Nov 2026): ?package=<slug> links from the package pages
// preselect the package (subject + prefilled message). The parameter is a
// UI convenience only — it is never listed in the sitemap or indexed.
// Screenshot feedback (18 Nov 2026): every field now has a visible label
// (placeholders alone are not enough on mobile).
const PACKAGE_BY_SLUG: Record<string, { subject: string; name: string }> =
  Object.fromEntries(
    [...AI_PACKAGES, ...DEV_PACKAGES].map((pkg) => [
      pkg.slug,
      {
        subject: pkg.slug.startsWith("ai-") || pkg.slug === "custom-ai-solution"
          ? "AI solutions enquiry"
          : "Project enquiry",
        name: pkg.name,
      },
    ])
  );

const inputClass =
  "w-full rounded-xl border border-gray-700 bg-zinc-950 px-4 py-3 text-white placeholder-gray-500 focus:border-[#8C52FF] focus:outline-none";
const labelClass = "mb-1 block text-sm font-semibold text-gray-200";

export default function ContactForm() {
  const searchParams = useSearchParams();
  const preselected = PACKAGE_BY_SLUG[searchParams.get("package") ?? ""] ?? null;
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: preselected ? preselected.subject : "Project enquiry",
    message: preselected
      ? `I'd like to discuss the ${preselected.name} package.`
      : "",
  });

  const update = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#8C52FF] bg-[#8C52FF]/10 p-8 text-center">
        <h3 className="font-display text-2xl font-bold text-white">
          Thank you, {form.firstName}!
        </h3>
        <p className="mt-4 text-gray-300">
          Your message has been noted. We will reply to {form.email} as soon
          as we can. For anything urgent, write to contact@byteuprise.org or
          call 7387943653.
        </p>
        <p className="mt-4 text-sm text-gray-500">
          DRAFT NOTE: this form has no backend connected yet — in this draft
          build the message is not sent anywhere. Connect a backend or form
          service before launch (see DEV-REPORT).
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="grid grid-cols-1 gap-4 rounded-2xl border border-gray-700 bg-zinc-950 p-6 md:grid-cols-2 md:p-8"
    >
      {preselected && (
        <p className="rounded-xl border border-[#8C52FF]/50 bg-[#8C52FF]/10 px-4 py-3 text-sm font-semibold text-[#A78BFA] md:col-span-2">
          Discussing: {preselected.name}
        </p>
      )}
      <label className="block">
        <span className={labelClass}>First name *</span>
        <input
          name="firstName"
          required
          value={form.firstName}
          onChange={update}
          placeholder="First name"
          autoComplete="given-name"
          className={inputClass}
        />
      </label>
      <label className="block">
        <span className={labelClass}>Last name *</span>
        <input
          name="lastName"
          required
          value={form.lastName}
          onChange={update}
          placeholder="Last name"
          autoComplete="family-name"
          className={inputClass}
        />
      </label>
      <label className="block">
        <span className={labelClass}>Email address *</span>
        <input
          name="email"
          type="email"
          required
          value={form.email}
          onChange={update}
          placeholder="you@example.com"
          autoComplete="email"
          inputMode="email"
          className={inputClass}
        />
      </label>
      <label className="block">
        <span className={labelClass}>Phone (optional)</span>
        <input
          name="phone"
          type="tel"
          value={form.phone}
          onChange={update}
          placeholder="10-digit mobile number"
          autoComplete="tel"
          inputMode="tel"
          className={inputClass}
        />
      </label>
      <label className="block md:col-span-2">
        <span className={labelClass}>Enquiry type</span>
        <select
          name="subject"
          value={form.subject}
          onChange={update}
          className={inputClass}
        >
          <option>Project enquiry</option>
          <option>Internship enquiry</option>
          <option>AI solutions enquiry</option>
          <option>Other</option>
        </select>
      </label>
      <label className="block md:col-span-2">
        <span className={labelClass}>Your message *</span>
        <textarea
          name="message"
          rows={5}
          required
          value={form.message}
          onChange={update}
          placeholder="How can we help you?"
          className={inputClass}
        />
      </label>
      <button
        type="submit"
        className="rounded-full bg-[#8C52FF] px-6 py-3 font-semibold text-white transition-all hover:bg-[#6D28D9] md:col-span-2"
      >
        Send message
      </button>
    </form>
  );
}
