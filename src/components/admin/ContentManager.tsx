"use client";

import { useCallback, useEffect, useState } from "react";
import { LoaderCircle, Pencil, Plus, Trash, X } from "@/components/icons";
import { slugify } from "@/lib/utils";

type Collection = "projects" | "posts" | "services";
type AdminDoc = Record<string, unknown> & { _id?: string };
type FieldType = "text" | "textarea" | "number" | "select" | "checkbox" | "tags";
type Field = { name: string; label: string; type: FieldType; options?: string[]; placeholder?: string; required?: boolean };
type FormState = Record<string, string | boolean>;

const fields: Record<Collection, Field[]> = {
  projects: [
    { name: "title", label: "Title", type: "text", required: true },
    { name: "slug", label: "Slug (auto if empty)", type: "text" },
    { name: "category", label: "Category", type: "text", placeholder: "SaaS Platform" },
    { name: "summary", label: "Short summary", type: "textarea", required: true },
    { name: "description", label: "Full description", type: "textarea" },
    { name: "image", label: "Cover image path", type: "text", placeholder: "/art/project-1.svg" },
    { name: "tags", label: "Tags (comma separated)", type: "tags" },
    { name: "link", label: "External link", type: "text", placeholder: "#" },
    { name: "year", label: "Year", type: "text", placeholder: "2026" },
    { name: "order", label: "Display order", type: "number" },
    { name: "featured", label: "Show on homepage", type: "checkbox" },
  ],
  posts: [
    { name: "title", label: "Title", type: "text", required: true },
    { name: "slug", label: "Slug (auto if empty)", type: "text" },
    { name: "category", label: "Category", type: "text", placeholder: "Engineering" },
    { name: "excerpt", label: "Excerpt", type: "textarea" },
    { name: "content", label: "Content (supports ## headings and - lists)", type: "textarea" },
    { name: "image", label: "Cover image path", type: "text", placeholder: "/art/blog-1.svg" },
    { name: "readTime", label: "Read time", type: "text", placeholder: "5 min read" },
    { name: "published", label: "Published", type: "checkbox" },
  ],
  services: [
    { name: "title", label: "Title", type: "text", required: true },
    { name: "slug", label: "Slug (auto if empty)", type: "text" },
    { name: "tagline", label: "Tagline", type: "text", placeholder: "BUILT TO PERFORM" },
    { name: "description", label: "Description", type: "textarea" },
    { name: "icon", label: "Icon", type: "select", options: ["code", "search", "layers", "cloud", "sparkles"] },
    { name: "features", label: "Features (comma separated)", type: "tags" },
    { name: "order", label: "Display order", type: "number" },
  ],
};

const defaults: Record<Collection, FormState> = {
  projects: { title: "", slug: "", category: "", summary: "", description: "", image: "/art/project-1.svg", tags: "", link: "#", year: "2026", order: "99", featured: true },
  posts: { title: "", slug: "", category: "Engineering", excerpt: "", content: "", image: "/art/blog-1.svg", readTime: "5 min read", published: true },
  services: { title: "", slug: "", tagline: "", description: "", icon: "code", features: "", order: "99" },
};

function toForm(doc: AdminDoc | null, collection: Collection): FormState {
  if (!doc) return { ...defaults[collection] };
  const form: FormState = { ...defaults[collection] };
  for (const field of fields[collection]) {
    const value = doc[field.name];
    if (value === undefined || value === null) continue;
    form[field.name] = Array.isArray(value)
      ? value.join(", ")
      : typeof value === "boolean"
        ? value
        : String(value);
  }
  return form;
}

function toPayload(form: FormState, collection: Collection): Record<string, unknown> {
  const payload: Record<string, unknown> = {};
  for (const field of fields[collection]) {
    const value = form[field.name];
    if (field.type === "checkbox") payload[field.name] = value === true;
    else if (field.type === "number") payload[field.name] = Number(value) || 0;
    else if (field.type === "tags") payload[field.name] = String(value || "").split(",").map((item) => item.trim()).filter(Boolean);
    else payload[field.name] = String(value || "").trim();
  }
  if (!payload.slug) payload.slug = slugify(String(payload.title || "item"));
  return payload;
}

export default function ContentManager({ collection, title }: { collection: Collection; title: string }) {
  const [docs, setDocs] = useState<AdminDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<AdminDoc | null | "new">(null);
  const [form, setForm] = useState<FormState>({ ...defaults[collection] });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/content/${collection}?all=1`, { cache: "no-store" });
      const result = (await response.json()) as { data?: AdminDoc[]; error?: string };
      if (!response.ok) throw new Error(result.error || "Could not load content");
      setDocs(result.data || []);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load content");
    } finally {
      setLoading(false);
    }
  }, [collection]);

  useEffect(() => { void Promise.resolve().then(load); }, [load]);

  function openEdit(doc: AdminDoc | null) {
    setEditing(doc || "new");
    setForm(toForm(doc, collection));
    setError("");
    setMessage("");
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const id = editing && editing !== "new" ? editing._id : null;
      const response = await fetch(id ? `/api/content/${collection}/${id}` : `/api/content/${collection}`, {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toPayload(form, collection)),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || "Could not save content");
      setEditing(null);
      setMessage(id ? "Changes saved." : "Item created.");
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save content");
    } finally {
      setSaving(false);
    }
  }

  async function remove(doc: AdminDoc) {
    if (!doc._id || !window.confirm(`Delete "${String(doc.title || "this item")}"? This cannot be undone.`)) return;
    setError("");
    try {
      const response = await fetch(`/api/content/${collection}/${doc._id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Could not delete item");
      setMessage("Item deleted.");
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not delete item");
    }
  }

  const updateField = (name: string, value: string | boolean) => setForm((current) => ({ ...current, [name]: value }));

  return (
    <div>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="display text-3xl text-white md:text-4xl">{title.toUpperCase()}</h1>
          <p className="mt-2 text-sm text-muted">{docs.length} items stored in your database.</p>
        </div>
        <button type="button" onClick={() => openEdit(null)} className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-bold text-black transition-colors hover:bg-brand-bright">
          <Plus size={16} /> Add new
        </button>
      </div>

      {message && <p className="mb-5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">{message}</p>}
      {error && <p className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}

      {editing && (
        <div className="mb-8 rounded-2xl border border-brand/30 bg-panel p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">{editing === "new" ? "New item" : "Edit item"}</h2>
            <button type="button" onClick={() => setEditing(null)} aria-label="Close editor" className="rounded-full p-2 text-muted hover:bg-white/10 hover:text-white"><X size={18} /></button>
          </div>
          <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
            {fields[collection].map((field) => (
              <label key={field.name} className={`block ${field.type === "textarea" ? "sm:col-span-2" : ""}`}>
                <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-muted">{field.label}</span>
                {field.type === "checkbox" ? (
                  <input
                    type="checkbox"
                    checked={form[field.name] === true}
                    onChange={(event) => updateField(field.name, event.target.checked)}
                    className="h-4 w-4 accent-[#fa7a45]"
                  />
                ) : field.type === "select" ? (
                  <select value={String(form[field.name] || "")} onChange={(event) => updateField(field.name, event.target.value)} className="field">
                    {field.options?.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                ) : field.type === "textarea" ? (
                  <textarea
                    required={field.required}
                    rows={field.name === "content" ? 10 : 3}
                    value={String(form[field.name] || "")}
                    onChange={(event) => updateField(field.name, event.target.value)}
                    placeholder={field.placeholder}
                    className="field resize-y"
                  />
                ) : (
                  <input
                    type={field.type === "number" ? "number" : "text"}
                    required={field.required}
                    value={String(form[field.name] ?? "")}
                    onChange={(event) => updateField(field.name, event.target.value)}
                    placeholder={field.placeholder}
                    className="field"
                  />
                )}
              </label>
            ))}
            <div className="flex items-center gap-3 sm:col-span-2">
              <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-black transition-colors hover:bg-brand-bright disabled:opacity-60">
                {saving && <LoaderCircle size={16} className="animate-spin" />} Save item
              </button>
              <button type="button" onClick={() => setEditing(null)} className="rounded-full border border-white/15 px-6 py-3 text-sm text-white/70 hover:text-white">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-panel">
        {loading ? (
          <div className="flex items-center justify-center gap-3 py-20 text-muted"><LoaderCircle size={18} className="animate-spin" /> Loading…</div>
        ) : (
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-white/10 font-mono text-[10px] uppercase tracking-widest text-muted">
              <tr>
                <th className="px-5 py-4">Title</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Updated</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {docs.map((doc) => (
                <tr key={doc._id || String(doc.slug)} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-white">{String(doc.title || "Untitled")}</p>
                    <p className="mt-0.5 font-mono text-[10px] text-muted">/{String(doc.slug || "")}</p>
                  </td>
                  <td className="px-5 py-4 text-white/60">{String(doc.category || doc.tagline || "—")}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-2.5 py-1 font-mono text-[10px] ${doc.published === false || doc.featured === false ? "border border-white/15 text-muted" : "border border-brand/30 text-brand"}`}>
                      {collection === "posts" ? (doc.published === false ? "Draft" : "Published") : collection === "projects" ? (doc.featured ? "Featured" : "Hidden") : `Order ${String(doc.order || 0)}`}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-xs text-muted">{doc.updatedAt ? new Date(String(doc.updatedAt)).toLocaleDateString() : "—"}</td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button type="button" onClick={() => openEdit(doc)} aria-label={`Edit ${String(doc.title)}`} className="rounded-lg border border-white/15 p-2 text-white/60 transition-colors hover:border-brand hover:text-brand"><Pencil size={15} /></button>
                      <button type="button" onClick={() => remove(doc)} aria-label={`Delete ${String(doc.title)}`} className="rounded-lg border border-white/15 p-2 text-white/60 transition-colors hover:border-red-400 hover:text-red-400"><Trash size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {docs.length === 0 && <tr><td colSpan={5} className="px-5 py-16 text-center text-muted">No items yet. Add your first one.</td></tr>}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
