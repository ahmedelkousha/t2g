import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, HeartHandshake, Rocket, Target } from "@/components/icons";
import PageIntro from "@/components/site/PageIntro";
import Reveal from "@/components/site/Reveal";
import { getSettings, getServices } from "@/lib/content";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Who We Are",
  description: "Meet Turn2Grow — a software partner for companies that refuse to blend in.",
};

const values = [
  { icon: Target, title: "Outcome first", text: "We measure our work by what it changes for your business, not by the features we ship." },
  { icon: Compass, title: "Clarity over noise", text: "Simple architecture, honest timelines and no jargon. You always know what's happening." },
  { icon: Rocket, title: "Built to move", text: "Short cycles, real environments and constant feedback keep momentum on your side." },
  { icon: HeartHandshake, title: "Partners, not vendors", text: "We care about the product after launch. Your growth is the brief, every single week." },
];

const process = [
  { step: "01", title: "Discover", text: "We map your goal, users and constraints — then agree on what success looks like." },
  { step: "02", title: "Design", text: "Flows, interfaces and architecture come together before a single line of production code." },
  { step: "03", title: "Build", text: "Two-week cycles, visible progress and a working environment you can touch at any time." },
  { step: "04", title: "Grow", text: "We measure, iterate and scale what works — long after the first release." },
];

export default async function AboutPage() {
  const [settings, services] = await Promise.all([getSettings(), getServices()]);

  return (
    <>
      <PageIntro
        eyebrow="WHO US?"
        title={<>WE DON&apos;T BUILD AVERAGE. <span className="text-brand">WE BUILD WHAT GROWS.</span></>}
        description={settings.aboutText}
      />

      <section className="py-20 md:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:grid-cols-2 md:px-10">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-panel">
              <div className="grid-lines absolute inset-0" />
              <div className="glow-orange absolute -left-20 -top-20 h-80 w-80 opacity-50" />
              <div className="absolute bottom-8 left-8 right-8 rounded-xl border border-white/10 bg-black/60 p-6 backdrop-blur-md">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand">Our operating system</p>
                <p className="mt-3 text-2xl font-bold tracking-tight text-white">Think sharp. Ship fast. Keep growing.</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="flex h-full flex-col justify-center">
              <p className="eyebrow mb-6">{"// OUR STORY"}</p>
              <h2 className="display text-3xl text-white md:text-5xl">SMALL TEAM. SERIOUS IMPACT.</h2>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-white/60">
                <p>
                  Turn2Grow started with a simple frustration: too many digital projects looked impressive in a
                  presentation and struggled the moment real customers showed up.
                </p>
                <p>
                  So we built a different kind of studio — one where strategy, design and engineering sit at the
                  same table. We work with founders and teams who want a product that loads fast, feels effortless
                  and keeps getting better.
                </p>
                <p>
                  The result is software that earns trust, ranks well and scales without drama.
                </p>
              </div>
              <Link href="/contact" className="group mt-9 inline-flex w-fit items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-black transition-colors hover:bg-brand-bright">
                Work with us <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-white/10 bg-black py-20 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <Reveal><p className="eyebrow mb-6">{"// HOW WE WORK"}</p><h2 className="display text-3xl text-white md:text-5xl">THE PROCESS THAT KEEPS YOU MOVING.</h2></Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item, index) => (
              <Reveal key={item.step} delay={index * 80}>
                <div className="h-full rounded-2xl border border-white/10 bg-panel p-7">
                  <span className="font-mono text-4xl text-brand">{item.step}</span>
                  <h3 className="mt-7 text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <Reveal><p className="eyebrow mb-6">{"// WHAT WE BELIEVE"}</p><h2 className="display text-3xl text-white md:text-5xl">THE PRINCIPLES WE BUILD ON.</h2></Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {values.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 80}>
                  <div className="flex h-full gap-5 rounded-2xl border border-white/10 bg-panel p-7">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand"><Icon size={20} /></span>
                    <div>
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {services.length > 0 && (
        <section className="border-t border-white/10 bg-black py-20 md:py-28">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <Reveal><p className="eyebrow mb-6">{"// CAPABILITIES"}</p></Reveal>
            <div className="mt-4 flex flex-wrap gap-3">
              {services.map((service) => (
                <Link key={service._id || service.slug} href={`/services/${service.slug}`} className="rounded-full border border-white/15 px-5 py-3 text-sm text-white/70 transition-colors hover:border-brand hover:text-brand">
                  {service.title} ↗
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
