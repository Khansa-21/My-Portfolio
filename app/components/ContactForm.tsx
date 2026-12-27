"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSubmitting(true);
    setStatus("Sending your message...");

    const formData = new FormData(form);
    const name = String(formData.get("name"));
    const email = String(formData.get("email"));
    const message = String(formData.get("message"));
    const website = String(formData.get("website") ?? "");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
        cache: "no-store",
      });
      const contentType = response.headers.get("content-type") ?? "";
      const result = contentType.includes("application/json")
        ? ((await response.json()) as { ok?: boolean; error?: string })
        : {};

      if (!response.ok || result.ok !== true) {
        setStatus(result.error || "Your message could not be sent.");
        return;
      }

      form.reset();
      setStatus("Message sent successfully. You should receive a reply within 24–48 hours.");
    } catch {
      setStatus("Your message could not be sent. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="p-7 sm:p-9">
      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#D9AE5A]">
        Write a message
      </p>

      <p className="mt-3 max-w-xl text-sm leading-6 text-[#C1B4B0]">
        Share a role, collaboration idea, or project brief. Your message will
        be sent directly to my inbox.
      </p>

      <form onSubmit={handleSubmit} aria-busy={isSubmitting}>
        <div className="absolute h-px w-px overflow-hidden" aria-hidden="true">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className="mt-9 grid gap-7 sm:grid-cols-2">
          <label className="block">
            <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-[#C1B4B0]">
              Your name
            </span>
            <input
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              required
              className="mt-3 w-full border-b border-[#D9AE5A]/25 bg-transparent px-0 py-3 text-sm text-[#F6EEDF] outline-none placeholder:text-[#C1B4B0]/60 focus:border-[#D9AE5A]"
            />
          </label>

          <label className="block">
            <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-[#C1B4B0]">
              Email address
            </span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              className="mt-3 w-full border-b border-[#D9AE5A]/25 bg-transparent px-0 py-3 text-sm text-[#F6EEDF] outline-none placeholder:text-[#C1B4B0]/60 focus:border-[#D9AE5A]"
            />
          </label>
        </div>

        <label className="mt-7 block">
          <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-[#C1B4B0]">
            Project scope or opportunity
          </span>
          <textarea
            name="message"
            rows={5}
            minLength={10}
            maxLength={5000}
            placeholder="Tell me what you are building or the role you have in mind..."
            required
            className="mt-3 w-full resize-y border-b border-[#D9AE5A]/25 bg-transparent px-0 py-3 text-sm leading-6 text-[#F6EEDF] outline-none placeholder:text-[#C1B4B0]/60 focus:border-[#D9AE5A]"
          />
        </label>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-full border border-[#D9AE5A]/70 px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#F0CE86] transition hover:bg-[#D9AE5A] hover:text-[#140A18] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Sending..." : "Send message ↗"}
          </button>

          <a
            href="https://wa.me/923075588497?text=Hi%20Khansa%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#D9AE5A]/30 px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#C1B4B0] transition hover:border-[#D9AE5A]/70 hover:text-[#F0CE86]"
          >
            <MessageCircle size={15} strokeWidth={1.8} />
            WhatsApp
          </a>

          <p aria-live="polite" role="status" className="text-xs text-[#C1B4B0]">
            {status || "Usually responds within 24–48 hours."}
          </p>
        </div>
      </form>
    </div>
  );
}
