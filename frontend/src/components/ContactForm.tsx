"use client";
import { useState } from "react";

// DRAFT (17 Nov 2026): contact form. There is NO backend wired up yet —
// submitting shows a confirmation message and the data is NOT sent anywhere.
// Before launch, wire this to the chosen backend (see DEV-REPORT).
const inputClass =
  "w-full rounded-xl border border-gray-700 bg-zinc-950 px-4 py-3 text-white placeholder-gray-500 focus:border-[#8C52FF] focus:outline-none";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "Project enquiry",
    message: "",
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
      <div className="rounded-3xl border border-[#8C52FF] bg-[#8C52FF]/10 p-8 text-center">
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
      className="grid grid-cols-1 gap-4 rounded-3xl border border-gray-700 bg-zinc-950 p-6 md:grid-cols-2 md:p-8"
    >
      <input
        name="firstName"
        required
        value={form.firstName}
        onChange={update}
        placeholder="First name *"
        className={inputClass}
      />
      <input
        name="lastName"
        required
        value={form.lastName}
        onChange={update}
        placeholder="Last name *"
        className={inputClass}
      />
      <input
        name="email"
        type="email"
        required
        value={form.email}
        onChange={update}
        placeholder="Email address *"
        className={inputClass}
      />
      <input
        name="phone"
        type="tel"
        value={form.phone}
        onChange={update}
        placeholder="Phone (optional)"
        className={inputClass}
      />
      <select
        name="subject"
        value={form.subject}
        onChange={update}
        className={`${inputClass} md:col-span-2`}
        aria-label="Subject"
      >
        <option>Project enquiry</option>
        <option>Internship enquiry</option>
        <option>AI solutions enquiry</option>
        <option>Other</option>
      </select>
      <textarea
        name="message"
        rows={5}
        required
        value={form.message}
        onChange={update}
        placeholder="How can we help you? *"
        className={`${inputClass} md:col-span-2`}
      />
      <button
        type="submit"
        className="rounded-full bg-[#8C52FF] px-6 py-3 font-semibold text-white transition-all hover:bg-[#6D28D9] md:col-span-2"
      >
        Send message
      </button>
    </form>
  );
}
