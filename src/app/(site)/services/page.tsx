import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import PageIntro from "@/components/site/PageIntro";
import { ServiceCard } from "@/components/site/Cards";
import Reveal from "@/components/site/Reveal";
import { getServices } from "@/lib/content";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Services",
  description: "Web development, SEO, custom platforms and cloud engineering from Turn2Grow.",
};

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageIntro
        eyebrow="SERVICES"
        title={<>WHAT WE DO, <span className="text-brand">WE DO TO GROW.</span></>}
        description="From the first line of code to the last performance tweak, every service is built around one outcome: measurable growth for your business."
      />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="grid gap-5 sm:grid-cols-2">
            {services.map((service, index) => (
              <Reveal key={service._id || service.slug} delay={index * 80}>
                <ServiceCard service={service} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-white/10 bg-black py-20">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center md:px-10">
          <div>
            <p className="eyebrow mb-3">{"// NOT SURE WHERE TO START?"}</p>
            <h2 className="display text-3xl text-white md:text-4xl">LET&apos;S FIGURE IT OUT TOGETHER.</h2>
          </div>
          <Link href="/contact" className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-black transition-colors hover:bg-brand-bright">
            Start a project <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </section>
    </>
  );
}
