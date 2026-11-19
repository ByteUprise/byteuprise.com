"use client";
import { useState } from "react";
import { INTERNSHIP_DURATIONS } from "@/lib/site";

// DRAFT (17 Nov 2026): application form for the Free AI Full Stack Internship.
// Fields per the programme-page draft. No government ID numbers, no passwords,
// no payment details. There is NO backend wired up yet — submitting shows a
// confirmation message and the data is NOT sent anywhere. Before launch, wire
// this to the chosen backend (see DEV-REPORT).
// Screenshot feedback (18 Nov 2026): every field now has a visible label
// (placeholders alone are not enough on mobile).
const inputClass =
  "w-full rounded-xl border border-gray-700 bg-zinc-950 px-4 py-3 text-white placeholder-gray-500 focus:border-[#8C52FF] focus:outline-none";
const labelClass = "mb-1 block text-sm font-semibold text-gray-200";

export default function ApplicationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    courseYear: "",
    duration: "1-month",
    skills: "",
    availability: "",
    portfolio: "",
    why: "",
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
      <div
        id="apply"
        className="rounded-2xl border border-[#8C52FF] bg-[#8C52FF]/10 p-8 text-center"
      >
        <h3 className="font-display text-2xl font-bold text-white">
          Thank you, {form.name || "applicant"}!
        </h3>
        <p className="mt-4 text-gray-300">
          Application received. Your application for the {INTERNSHIP_DURATIONS.find((d) => d.id === form.duration)?.label}{" "}
          AI Full Stack Internship has been noted. We will review it and
          contact you at {form.email} about selection and onboarding.
          Applying does not guarantee selection.
        </p>
        <p className="mt-4 text-sm text-gray-500">
          DRAFT NOTE: this form has no backend connected yet — in this draft
          build the application is not sent anywhere. Connect a backend or
          form service before launch (see DEV-REPORT).
        </p>
      </div>
    );
  }

  return (
    <form
      id="apply"
      onSubmit={onSubmit}
      className="grid grid-cols-1 gap-4 rounded-2xl border border-gray-700 bg-zinc-950 p-6 md:grid-cols-2 md:p-8"
    >
      <div className="md:col-span-2">
        <h3 className="font-display text-2xl font-bold text-white">
          Apply for the Free AI Full Stack Internship
        </h3>
        <p className="mt-2 text-gray-400">
          No fee at any step. We only use your details to contact you about
          this internship.
        </p>
      </div>
      <label className="block">
        <span className={labelClass}>Full name *</span>
        <input
          name="name"
          required
          value={form.name}
          onChange={update}
          placeholder="Your full name"
          autoComplete="name"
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
      <label className="block">
        <span className={labelClass}>College / institution</span>
        <input
          name="college"
          value={form.college}
          onChange={update}
          placeholder="Your college or institution"
          autoComplete="organization"
          className={inputClass}
        />
      </label>
      <label className="block">
        <span className={labelClass}>Course and year</span>
        <input
          name="courseYear"
          value={form.courseYear}
          onChange={update}
          placeholder="e.g. B.Tech CSE, 2nd year"
          className={inputClass}
        />
      </label>
      <label className="block">
        <span className={labelClass}>Preferred duration *</span>
        <select
          name="duration"
          required
          value={form.duration}
          onChange={update}
          className={inputClass}
        >
          {INTERNSHIP_DURATIONS.map((d) => (
            <option key={d.id} value={d.id}>
              {d.label} — {d.outcome}
            </option>
          ))}
        </select>
      </label>
      <label className="block md:col-span-2">
        <span className={labelClass}>Current skills</span>
        <textarea
          name="skills"
          rows={3}
          value={form.skills}
          onChange={update}
          placeholder="e.g. HTML, CSS, JavaScript, Python"
          className={inputClass}
        />
      </label>
      <label className="block">
        <span className={labelClass}>Availability</span>
        <input
          name="availability"
          value={form.availability}
          onChange={update}
          placeholder="e.g. 2 hours a day, weekdays"
          className={inputClass}
        />
      </label>
      <label className="block">
        <span className={labelClass}>Portfolio link (optional)</span>
        <input
          name="portfolio"
          type="url"
          value={form.portfolio}
          onChange={update}
          placeholder="https://…"
          inputMode="url"
          className={inputClass}
        />
      </label>
      <label className="block md:col-span-2">
        <span className={labelClass}>
          Why do you want to join the AI Full Stack Internship?
        </span>
        <textarea
          name="why"
          rows={3}
          value={form.why}
          onChange={update}
          placeholder="A few lines about what you want to learn and build."
          className={inputClass}
        />
      </label>
      <label className="flex items-start gap-3 text-sm text-gray-400 md:col-span-2">
        <input type="checkbox" required className="mt-1 accent-[#8C52FF]" />
        I agree to be contacted about this internship only.
      </label>
      <button
        type="submit"
        className="rounded-full bg-[#8C52FF] px-6 py-3 font-semibold text-white transition-all hover:bg-[#6D28D9] md:col-span-2"
      >
        Submit application — free
      </button>
    </form>
  );
}
