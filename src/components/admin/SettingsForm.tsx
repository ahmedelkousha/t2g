"use client";

import { useEffect, useState, type FormEvent } from "react";
import { LoaderCircle, Save } from "@/components/icons";
import type { SiteSettings } from "@/lib/types";
import { seedSettings } from "@/lib/seed";

type FormState = {
  company: string; shortName: string; email: string; phone: string; location: string;
  heroTitle: string; heroText: string; aboutTitle: string; aboutText: string;
  stats: { value: string; label: string }[];
  socials: SiteSettings["socials"];
};

const simpleFields: { name: keyof Omit<FormState, "stats" | "socials">; label: string; wide?: boolean }[] = [
  { name: "company", label: "Company name" },
  { name: "shortName", label: "Short name / badge" },
  { name: "email", label: "Contact email" },
  { name: "phone", label: "Phone" },
  { name: "location", label: "Location" },
  { name: "heroTitle", label: "Hero headline", wide: true },
  { name: "heroText", label: "Hero description", wide: true },
  { name: "aboutTitle", label: "About headline", wide: true },
  { name: "aboutText", label: "About description", wide: true },
];

export default function SettingsForm() {
  const [form, setForm] = useState<FormState>(seedSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/settings", { cache: "no-store" })
      .then(async (response) => {
        const result = (await response.json()) as { data?: SiteSettings };
        if (result.data) {
          setForm({
            company: result.data.company || "",
            shortName: result.data.shortName || "",
            email: result.data.email || "",
            phone: result.data.phone || "",
            location: result.data.location || "",
            heroTitle: result.data.heroTitle || "",
            heroText: result.data.heroText || "",
            aboutTitle: result.data.aboutTitle || "",
            aboutText: result.data.aboutText || "",
            stats: result.data.stats?.length ? result.data.stats : seedSettings.stats,
            socials: { ...seedSettings.socials, ...result.data.socials },
          });
        }
      })
      .catch(() => setError("Could not load settings"))
      .finally(() => setLoading(false));
  }, []);

  async function save(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || "Could not save settings");
      setMessage("Settings saved. Refresh the website to see changes.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save settings");
    } finally {
      setSaving(false);
    }
  }

  const setSimple = (name: keyof Omit<FormState, "stats" | "socials">, value: string) =>
    setForm((current) => ({ ...current, [name]: value }));

  return (
    <div>
      <div className="mb-7">
        <h1 className="display text-3xl text-white md:text-4xl">SITE SETTINGS</h1>
        <p className="mt-2 text-sm text-muted">Edit the text, numbers and links that appear across the website.</p>
      </div>
      {message && <p className="mb-5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">{message}</p>}
      {error && <p className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}
      {loading ? (
        <div className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-panel py-20 text-muted"><LoaderCircle size={18} className="animate-spin" /> Loading…</div>
      ) : (
        <form onSubmit={save} className="space-y-6">
          <section className="rounded-2xl border border-white/10 bg-panel p-6">
            <p className="eyebrow mb-6">{"// BRAND & CONTACT"}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {simpleFields.map((field) => (
                <label key={field.name} className={`block ${field.wide ? "sm:col-span-2" : ""}`}>
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-muted">{field.label}</span>
                  {field.name === "heroText" || field.name === "aboutText" ? (
                    <textarea rows={3} value={form[field.name]} onChange={(event) => setSimple(field.name, event.target.value)} className="field resize-y" />
                  ) : (
                    <input value={form[field.name]} onChange={(event) => setSimple(field.name, event.target.value)} className="field" />
                  )}
                </label>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-panel p-6">
            <p className="eyebrow mb-6">{"// HOMEPAGE STATS"}</p>
            <div className="grid gap-4 sm:grid-cols-3">
              {form.stats.map((stat, index) => (
                <div key={index} className="space-y-3 rounded-xl border border-white/10 bg-black/40 p-4">
                  <label className="block">
                    <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-muted">Value</span>
                    <input value={stat.value} onChange={(event) => setForm((current) => ({ ...current, stats: current.stats.map((item, i) => i === index ? { ...item, value: event.target.value } : item) }))} className="field" />
                  </label>
                  <label className="block">
                    <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-muted">Label</span>
                    <input value={stat.label} onChange={(event) => setForm((current) => ({ ...current, stats: current.stats.map((item, i) => i === index ? { ...item, label: event.target.value } : item) }))} className="field" />
                  </label>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-panel p-6">
            <p className="eyebrow mb-6">{"// SOCIAL LINKS"}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {(Object.keys(form.socials) as (keyof SiteSettings["socials"])[]).map((key) => (
                <label key={key} className="block">
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-muted">{key}</span>
                  <input
                    value={form.socials[key]}
                    onChange={(event) => setForm((current) => ({ ...current, socials: { ...current.socials, [key]: event.target.value } }))}
                    className="field"
                    placeholder="https://"
                  />
                </label>
              ))}
            </div>
          </section>

          <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-black transition-colors hover:bg-brand-bright disabled:opacity-60">
            {saving ? <LoaderCircle size={17} className="animate-spin" /> : <><Save size={17} /> Save settings</>}
          </button>
        </form>
      )}
    </div>
  );
}
