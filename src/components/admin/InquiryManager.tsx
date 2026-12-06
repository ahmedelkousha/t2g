"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronDown, LoaderCircle, Trash } from "@/components/icons";
import type { Inquiry, InquiryStatus } from "@/lib/types";

const statuses: InquiryStatus[] = ["new", "contacted", "won", "archived"];

export default function InquiryManager() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/inquiries", { cache: "no-store" });
      const result = (await response.json()) as { data?: Inquiry[]; error?: string };
      if (!response.ok) throw new Error(result.error || "Could not load inquiries");
      setInquiries(result.data || []);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load inquiries");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void Promise.resolve().then(load); }, [load]);

  async function changeStatus(id: string | undefined, status: InquiryStatus) {
    if (!id) return;
    try {
      const response = await fetch(`/api/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error("Could not update status");
      setMessage("Status updated.");
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not update status");
    }
  }

  async function remove(id: string | undefined) {
    if (!id || !window.confirm("Delete this inquiry?")) return;
    try {
      const response = await fetch(`/api/inquiries/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Could not delete inquiry");
      setMessage("Inquiry deleted.");
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not delete inquiry");
    }
  }

  return (
    <div>
      <div className="mb-7">
        <h1 className="display text-3xl text-white md:text-4xl">INQUIRIES</h1>
        <p className="mt-2 text-sm text-muted">{inquiries.filter((item) => item.status === "new").length} new · {inquiries.length} total messages.</p>
      </div>
      {message && <p className="mb-5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">{message}</p>}
      {error && <p className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}

      <div className="space-y-3">
        {loading ? (
          <div className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-panel py-20 text-muted"><LoaderCircle size={18} className="animate-spin" /> Loading…</div>
        ) : inquiries.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-panel py-20 text-center text-muted">No inquiries yet. New messages from the contact form will appear here.</div>
        ) : inquiries.map((item) => (
          <div key={item._id || item.email} className="overflow-hidden rounded-xl border border-white/10 bg-panel">
            <div className="flex flex-wrap items-center justify-between gap-4 p-5">
              <button type="button" onClick={() => setOpen(open === item._id ? null : item._id || null)} className="flex min-w-0 flex-1 items-center gap-4 text-left">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/15 text-sm font-bold text-brand">
                  {item.name.slice(0, 2).toUpperCase()}
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-white">{item.name} <span className="font-normal text-muted">· {item.email}</span></span>
                  <span className="mt-1 block truncate text-xs text-muted">{item.company || "No company"} · {item.service || "No service selected"} · {item.budget || "No budget"}</span>
                </span>
                <ChevronDown size={16} className={`shrink-0 text-muted transition-transform ${open === item._id ? "rotate-180" : ""}`} />
              </button>
              <div className="flex items-center gap-2">
                <select
                  value={item.status}
                  onChange={(event) => changeStatus(item._id, event.target.value as InquiryStatus)}
                  className="rounded-full border border-white/15 bg-black px-3 py-2 text-xs capitalize text-white/80 outline-none focus:border-brand"
                >
                  {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
                </select>
                <button type="button" onClick={() => remove(item._id)} aria-label="Delete inquiry" className="rounded-lg border border-white/15 p-2 text-white/50 hover:border-red-400 hover:text-red-400"><Trash size={15} /></button>
              </div>
            </div>
            {open === item._id && (
              <div className="border-t border-white/10 px-5 py-5">
                <p className="eyebrow mb-3">Message</p>
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-white/70">{item.message}</p>
                <p className="mt-5 font-mono text-[10px] text-muted">
                  RECEIVED {item.createdAt ? new Date(item.createdAt).toLocaleString() : "—"}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
