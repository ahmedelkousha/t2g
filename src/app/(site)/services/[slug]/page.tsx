import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "@/components/icons";
import PageIntro from "@/components/site/PageIntro";
import { getService, getServices } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug).catch(() => null);
  return { title: service?.title || "Service", description: service?.description };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();

  const others = (await getServices()).filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <>
      <PageIntro eyebrow={service.tagline || "SERVICE"} title={service.title} description={service.description} />
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:grid-cols-[1.4fr_1fr] md:px-10">
          <div>
            <p className="eyebrow mb-6">{"// WHAT'S INCLUDED"}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {service.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3 rounded-xl border border-white/10 bg-panel p-5">
                  <Check size={18} className="mt-0.5 shrink-0 text-brand" />
                  <span className="text-sm text-white/80">{feature}</span>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/contact" className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-black transition-colors hover:bg-brand-bright">
                Start a project <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
              <Link href="/services" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-brand hover:text-brand">
                <ArrowLeft size={16} /> All services
              </Link>
            </div>
          </div>
          <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-white/10 bg-panel">
            <div className="grid-lines absolute inset-0" />
            <div className="glow-orange absolute -right-20 -top-20 h-72 w-72 opacity-60" />
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand">T2G / {service.slug}</p>
              <p className="mt-3 display text-4xl text-white">{service.tagline}</p>
            </div>
          </div>
        </div>
      </section>
      {others.length > 0 && (
        <section className="border-t border-white/10 bg-black py-16">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <p className="eyebrow mb-8">{"// MORE SERVICES"}</p>
            <div className="flex flex-wrap gap-3">
              {others.map((item) => (
                <Link key={item._id || item.slug} href={`/services/${item.slug}`} className="rounded-full border border-white/15 px-5 py-3 text-sm text-white/70 transition-colors hover:border-brand hover:text-brand">
                  {item.title} ↗
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
