"use client";

import * as Tabs from "@radix-ui/react-tabs";
import * as Tooltip from "@radix-ui/react-tooltip";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { FiCode, FiCloud, FiLayers, FiSearch } from "react-icons/fi";
import type { Service } from "@/lib/types";
import Parallax from "@/components/motion/Parallax";
import Reveal from "@/components/site/Reveal";

const artwork = [
  "/illustrations/capability-web.svg",
  "/illustrations/capability-seo.svg",
  "/illustrations/capability-platform.svg",
  "/illustrations/capability-cloud.svg",
];

const icons = [FiCode, FiSearch, FiLayers, FiCloud];

export default function CapabilityShowcase({ services }: { services: Service[] }) {
  if (!services.length) return null;

  return (
    <Tooltip.Provider delayDuration={120}>
      <section className="noise relative overflow-hidden border-y border-white/10 bg-panel/40 py-24 md:py-36">
        <div className="grid-lines absolute inset-0 opacity-30" />
        <div className="pointer-events-none absolute -left-64 top-1/3 h-[620px] w-[620px] rounded-full bg-brand/10 blur-[120px]" />
        <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
          <Reveal>
            <p className="eyebrow mb-6">{"// CAPABILITIES"}</p>
            <h2 className="display max-w-[1000px] text-[clamp(3rem,5.5vw,5rem)] text-white">
              ONE STUDIO. <span className="text-outline">EVERY LAYER.</span>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted md:text-base">
              Strategy, design and engineering under one roof — so your product moves fast without falling apart.
            </p>
          </Reveal>

          <Tabs.Root
            defaultValue="0"
            className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.6fr)] lg:gap-14"
          >
            {/* Mobile: horizontal scrollable chips. Desktop: vertical list */}
            <div className="min-w-0">
              <Tabs.List
                aria-label="Our capabilities"
                className="
                  flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 pb-1
                  [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
                 md:px-10
                  lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0
                "
              >
                {services.slice(0, 4).map((service, index) => {
                  const Icon = icons[index % icons.length];
                  return (
                    <Tabs.Trigger
                      key={service.slug}
                      value={String(index)}
                      className="
                        group flex shrink-0 snap-start items-center gap-2.5 whitespace-nowrap
                        rounded-full border border-white/10 bg-white/[0.03] outline-0 py-1 pl-2 pr-4 text-left
                        transition-all
                        data-[state=active]:border-brand/50 data-[state=active]:bg-brand/[0.1]
                        lg:gap-4 lg:whitespace-normal lg:rounded-xl lg:border-transparent lg:bg-transparent lg:px-4 lg:py-4
                        lg:hover:border-white/10 lg:hover:bg-white/[0.03]
                        lg:data-[state=active]:border-brand/40 lg:data-[state=active]:bg-brand/[0.07]
                      "
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/45 transition-colors group-data-[state=active]:border-brand/40 group-data-[state=active]:bg-brand group-data-[state=active]:text-black lg:h-11 lg:w-11 lg:rounded-lg">
                        <Icon className="h-4 w-4 lg:h-5 lg:w-5" />
                      </span>
                      <span className="min-w-0">
                        {/* tagline only on desktop */}
                        <span className="hidden font-mono text-[10px] tracking-[0.2em] text-muted lg:block">
                          0{index + 1} · {service.tagline}
                        </span>
                        <span className="block text-xs font-bold tracking-tight text-white/70 transition-colors group-data-[state=active]:text-white lg:mt-1 lg:text-sm">
                          {service.title}
                        </span>
                      </span>
                      <FiArrowUpRight
                        className="ml-auto hidden shrink-0 text-brand opacity-0 transition-opacity group-data-[state=active]:opacity-100 lg:block"
                        size={17}
                      />
                    </Tabs.Trigger>
                  );
                })}
                <Link
                  href="/services"
                  className="mt-3 hidden items-center gap-2 px-4 text-sm font-semibold text-brand lg:inline-flex"
                >
                  View all services <FiArrowUpRight size={16} />
                </Link>
              </Tabs.List>

              {/* Mobile-only "view all" link, placed outside the scroller */}
              <Link
                href="/services"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand lg:hidden"
              >
                View all services <FiArrowUpRight size={16} />
              </Link>
            </div>

            {services.slice(0, 4).map((service, index) => (
              <Tabs.Content
                key={service.slug}
                value={String(index)}
                className="relative min-h-[420px] overflow-hidden rounded-3xl border border-white/10 bg-[#09090b] outline-none data-[state=inactive]:hidden lg:min-h-[480px]"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(250,122,69,0.18),transparent_55%)]" />
                <Parallax speed={7} className="absolute inset-x-0 top-0 h-full w-full">
                  <Image
                    src={artwork[index % artwork.length]}
                    alt={`${service.title} illustration`}
                    fill
                    className="object-contain pt-[40%] sm:pt-[20%] md:pt-0 md:pl-[52%] opacity-90"
                  />
                </Parallax>
                <div className="relative flex h-full min-h-[420px] max-w-120 flex-col justify-start p-6 md:justify-center md:p-10 lg:min-h-[480px]">
                  <span className="font-mono text-[11px] tracking-[0.25em] text-brand">
                    CAPABILITY 0{index + 1} / 0{Math.min(services.length, 4)}
                  </span>
                  <h3 className="display mt-4 max-w-[620px] text-2xl text-white md:text-2xl">{service.title}</h3>
                  <p className="mt-4 max-w-[560px] text-xs leading-relaxed text-white/60 md:text-sm">
                    {service.description}
                  </p>
                </div>
              </Tabs.Content>
            ))}
          </Tabs.Root>
        </div>
      </section>
    </Tooltip.Provider>
  );
}