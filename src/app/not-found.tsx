import Link from "next/link";
import { ArrowLeft } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 text-center">
      <div className="grid-lines absolute inset-0 opacity-40" />
      <div className="glow-orange pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 opacity-30" />
      <div className="relative">
        <p className="eyebrow mb-6">{"// 404 — PAGE NOT FOUND"}</p>
        <h1 className="display text-[clamp(4rem,18vw,14rem)] text-white">LOST?</h1>
        <p className="mx-auto mt-6 max-w-md text-base text-muted">
          That page doesn&apos;t exist — but the good stuff is one click away.
        </p>
        <Link href="/" className="mt-9 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-black transition-colors hover:bg-brand-bright">
          <ArrowLeft size={16} /> Back to home
        </Link>
      </div>
    </div>
  );
}
