"use client";

import { useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        const json = await res.json().catch(() => ({}));
        setErrorMessage(
          (json as { error?: string }).error ??
            "Something went wrong. Please try again."
        );
        setStatus("error");
      }
    } catch {
      setErrorMessage(
        "Network error. Please check your connection and try again."
      );
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot — bots fill this, humans do not */}
      <div aria-hidden="true" className="hidden" style={{ display: "none" }}>
        <label htmlFor="website">Website (leave blank)</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-chrome mb-1.5"
          >
            Full Name{" "}
            <span className="text-violet" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="w-full bg-obsidian-elevated border border-white/10 rounded px-4 py-3 text-sm text-chrome placeholder:text-chrome-dim/50 focus:outline-none focus:ring-2 focus:ring-violet focus:border-transparent transition"
            placeholder="Jane Smith"
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-chrome mb-1.5"
          >
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="w-full bg-obsidian-elevated border border-white/10 rounded px-4 py-3 text-sm text-chrome placeholder:text-chrome-dim/50 focus:outline-none focus:ring-2 focus:ring-violet focus:border-transparent transition"
            placeholder="(555) 000-0000"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-chrome mb-1.5"
        >
          Email Address{" "}
          <span className="text-violet" aria-hidden="true">
            *
          </span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="w-full bg-obsidian-elevated border border-white/10 rounded px-4 py-3 text-sm text-chrome placeholder:text-chrome-dim/50 focus:outline-none focus:ring-2 focus:ring-violet focus:border-transparent transition"
          placeholder="you@yourshop.com"
        />
      </div>

      <div>
        <label
          htmlFor="company"
          className="block text-sm font-medium text-chrome mb-1.5"
        >
          Shop / Company Name
        </label>
        <input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          className="w-full bg-obsidian-elevated border border-white/10 rounded px-4 py-3 text-sm text-chrome placeholder:text-chrome-dim/50 focus:outline-none focus:ring-2 focus:ring-violet focus:border-transparent transition"
          placeholder="Your Shop Name"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-chrome mb-1.5"
        >
          Message{" "}
          <span className="text-violet" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full bg-obsidian-elevated border border-white/10 rounded px-4 py-3 text-sm text-chrome placeholder:text-chrome-dim/50 focus:outline-none focus:ring-2 focus:ring-violet focus:border-transparent transition resize-y"
          placeholder="Tell us about your shop — what products you are interested in, current volume, or any questions about the dealer program..."
        />
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="text-sm text-red-400 bg-red-950/40 border border-red-800/40 rounded px-4 py-3"
        >
          {errorMessage}
        </p>
      )}

      {status === "success" ? (
        <div
          role="status"
          className="text-sm text-violet bg-violet/10 border border-violet/20 rounded px-4 py-4 text-center"
        >
          <p className="font-display font-bold text-base mb-1 text-chrome">
            Message Sent
          </p>
          <p className="text-chrome-dim">
            Thank you for reaching out. We will be in touch shortly.
          </p>
        </div>
      ) : (
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full btn-violet text-center disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "loading" ? "Sending…" : "Send Message"}
        </button>
      )}
    </form>
  );
}

// Default export for backwards compatibility with any imports using default
export default ContactForm;
