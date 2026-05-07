"use client";

import { useState } from "react";

// =====================================================================
// CONTACT FORM SETUP — read this if the form isn't sending email yet:
// =====================================================================
// This form uses Web3Forms (https://web3forms.com) — a free service that
// forwards form submissions to an email inbox. No backend or signup needed.
//
// To activate it (takes ~30 seconds):
//   1. Go to https://web3forms.com
//   2. Enter "hantoheart@gmail.com" in the "Get Access Key" box
//   3. Check that inbox and copy the access key from the welcome email
//   4. Replace the placeholder string below with your real access key
//   5. Commit + push — Vercel will redeploy automatically
//
// Until then, submissions will fail with an "invalid access key" error.
// =====================================================================
const WEB3FORMS_ACCESS_KEY = "639ad88b-bb20-443b-88c3-45d97db3c4b6";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", "New message from Han to Heart website");
    formData.append("from_name", "Han to Heart Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setStatus("success");
        event.target.reset();
      } else {
        setStatus("error");
        setErrorMessage(
          data.message ||
            "Something went wrong. Please email hantoheart@gmail.com directly."
        );
      }
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        "Something went wrong. Please email hantoheart@gmail.com directly."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl bg-cream p-10 shadow-sm ring-1 ring-sand/60">
        <p className="font-serif text-3xl text-ink">Thank you.</p>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Your message is on its way. I&apos;ll be in touch soon.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-cream p-8 shadow-sm ring-1 ring-sand/60 md:p-10"
    >
      {/* Honeypot field — hidden from real users, catches bots */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Name" name="name" type="text" required />
        <Field label="Email" name="email" type="email" required />
      </div>

      <div className="mt-6">
        <Field label="Phone (optional)" name="phone" type="tel" />
      </div>

      <div className="mt-6">
        <label className="block text-xs font-medium uppercase tracking-[0.25em] text-muted">
          Message
        </label>
        <textarea
          name="message"
          required
          rows={6}
          placeholder="Tell me a little about what you're looking for…"
          className="mt-2 w-full rounded-2xl border border-sand bg-white px-4 py-3 text-base text-ink placeholder:text-muted/50 focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/30"
        />
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        {status === "error" && (
          <p className="text-sm text-coral">{errorMessage}</p>
        )}
      </div>
    </form>
  );
}

function Field({ label, name, type, required }) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-xs font-medium uppercase tracking-[0.25em] text-muted"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-2xl border border-sand bg-white px-4 py-3 text-base text-ink placeholder:text-muted/50 focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/30"
      />
    </div>
  );
}
