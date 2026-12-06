"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CircleCheck, LoaderCircle } from "@/components/icons";

const budgets = ["Not sure yet", "$5k – $15k", "$15k – $50k", "$50k+"];

export default function ContactForm({ services = [] }: { services?: string[] }) {
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setError("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || "Something went wrong");
      setSuccess(true);
      form.reset();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong");
    } finally {
      setSending(false);
    }
  }

  if (success) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-brand/30 bg-panel p-10 text-center">
        <CircleCheck size={52} className="text-brand" />
        <h3 className="mt-6 display text-2xl text-white">MESSAGE RECEIVED</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
          Thanks for reaching out. We&apos;ll get back to you within one business day.
        </p>
        <button type="button" onClick={() => setSuccess(false)} className="mt-6 text-sm font-semibold text-brand underline underline-offset-4">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-white/10 bg-panel p-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-muted">Your name *</span>
          <input name="name" required minLength={2} placeholder="Jane Doe" className="field" />
        </label>
        <label className="block">
          <span className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-muted">Email *</span>
          <input name="email" type="email" required placeholder="jane@company.com" className="field" />
        </label>
        <label className="block">
          <span className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-muted">Company</span>
          <input name="company" placeholder="Company name" className="field" />
        </label>
        <label className="block">
          <span className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-muted">Service</span>
          <select name="service" className="field" defaultValue="">
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </select>
        </label>
      </div>

      <label className="mt-4 block">
        <span className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-muted">Budget</span>
        <select name="budget" className="field" defaultValue="">
          <option value="">Select a range</option>
          {budgets.map((budget) => (
            <option key={budget} value={budget}>
              {budget}
            </option>
          ))}
        </select>
      </label>

      <label className="mt-4 block">
        <span className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-muted">Tell us about your project *</span>
        <textarea name="message" required minLength={10} rows={5} placeholder="What are you building, and what does success look like?" className="field resize-none" />
      </label>

      {error && <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}

      <button
        type="submit"
        disabled={sending}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-black transition-all hover:bg-brand-bright disabled:opacity-60"
      >
        {sending ? <LoaderCircle size={17} className="animate-spin" /> : <>Send message <ArrowRight size={17} /></>}
      </button>
    </form>
  );
}
