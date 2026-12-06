"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, LoaderCircle } from "@/components/icons";

export default function LoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!response.ok) {
        const result = (await response.json()) as { error?: string };
        throw new Error(result.error || "Login failed");
      }
      router.push("/admin");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-5">
      <div className="grid-lines absolute inset-0 opacity-40" />
      <div className="glow-orange pointer-events-none absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 opacity-30" />
      <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-panel p-8">
        <div className="flex items-center gap-3">
          <Image src="/logo.svg" alt="" width={44} height={44} className="rounded-xl" />
          <div>
            <p className="text-lg font-extrabold tracking-tight text-white">
              Turn<span className="text-brand">2</span>Grow
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">Content studio</p>
          </div>
        </div>
        <h1 className="display mt-10 text-3xl text-white">ADMIN LOGIN</h1>
        <p className="mt-3 text-sm text-muted">Enter the admin password to manage site content.</p>
        <form onSubmit={submit} className="mt-8">
          <label className="block">
            <span className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-muted">Password</span>
            <input
              type="password"
              required
              autoFocus
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="field"
              placeholder="Admin password"
            />
          </label>
          {error && <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-3.5 text-sm font-bold text-black transition-colors hover:bg-brand-bright disabled:opacity-60"
          >
            {loading ? <LoaderCircle size={17} className="animate-spin" /> : <>Sign in <ArrowRight size={17} /></>}
          </button>
        </form>
      </div>
    </div>
  );
}
