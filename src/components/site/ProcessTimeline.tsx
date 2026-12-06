"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import Reveal from "@/components/site/Reveal";
import { gsap, reducedMotion, useGSAP } from "@/components/motion/gsap";

const steps = [
  {
    number: "01",
    label: "DISCOVER",
    title: "Find the real problem.",
    text: "We dig into goals, users and constraints before a single pixel is drawn. Clarity first, code second.",
    points: ["Stakeholder interviews", "Technical audit", "Success metrics"],
    img: "/illustrations/01-discover.svg"
  },
  {
    number: "02",
    label: "DESIGN",
    title: "Make it feel inevitable.",
    text: "Flows, prototypes and a living design system that turns a rough idea into an interface people trust.",
    points: ["UX architecture", "High-fidelity UI", "Motion language"],
    img: "/illustrations/02-design.svg"
  },
  {
    number: "03",
    label: "BUILD",
    title: "Ship in focused sprints.",
    text: "Small batches, constant reviews and automated checks. You see progress every week, not every quarter.",
    points: ["Next.js engineering", "MongoDB data modelling", "QA & accessibility"],
    img: "/illustrations/03-build.svg"
  },
  {
    number: "04",
    label: "SCALE",
    title: "Keep getting better.",
    text: "We measure real usage, remove friction and harden the platform so growth never becomes a bottleneck.",
    points: ["Performance tuning", "Observability", "Iterative releases"],
    img: "/illustrations/04-scale.svg"
  },
];

export default function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      const progress = progressRef.current;
      if (!section || !track || !progress || reducedMotion()) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.to(track, { x: () => -distance(), ease: "none", duration: 1 }, 0).to(
          progress,
          { scaleX: 1, ease: "none", duration: 1 },
          0,
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <div className="relative">
      <section ref={sectionRef} className="relative overflow-hidden border-y border-white/10 bg-[#070708] py-20 md:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_90%,rgba(250,122,69,0.12),transparent_45%)]" />
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow mb-6">{"// HOW WE WORK"}</p>
              <h2 className="display text-[clamp(3rem,5.5vw,5rem)] text-white">
                FROM IDEA TO <span className="text-brand text-outline">IMPACT.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted md:text-base">
              Four deliberate phases. No theatre, no mystery — just a clear path from kickoff to launch.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="relative mt-12 overflow-x-auto pb-4 md:overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div ref={trackRef} className="flex w-max snap-x gap-5 px-5 md:gap-6 md:px-10">
          {steps.map((step, index) => (
            <article
              key={step.number}
              className="group relative flex h-[430px] w-[84vw] max-w-[560px] shrink-0 snap-center flex-col overflow-hidden rounded-3xl border border-white/10 bg-panel p-7 transition-colors hover:border-brand/40 md:w-[min(44vw,560px)] md:p-9"
            >
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand/10 blur-3xl opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative flex items-start justify-between">
                <span className="font-mono text-sm tracking-[0.3em] text-brand">{step.number}</span>
                <span className="font-mono text-[10px] tracking-[0.25em] text-muted">{step.label}</span>
              </div>
              <div className="relative mt-6 h-32 overflow-hidden rounded-xl">
                <Image
                  src={step.img}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/30 to-transparent" />
              </div>
              <h3 className="relative mt-7 text-2xl font-bold tracking-tight text-white md:text-3xl">{step.title}</h3>
              <p className="relative mt-3 flex-1 text-sm leading-relaxed text-muted">{step.text}</p>
              <ul className="relative mt-4 flex flex-wrap gap-2">
                {step.points.map((point) => (
                  <li key={point} className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] text-white/50">
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <Link
            href="/contact"
            className="group flex h-[430px] w-[84vw] max-w-[420px] shrink-0 snap-center flex-col items-start justify-between rounded-3xl border border-brand/40 bg-brand p-9 text-black"
          >
            <span className="font-mono text-xs font-bold tracking-[0.25em]">YOUR PROJECT</span>
            <span className="display text-5xl leading-[0.95]">LET&apos;S START.</span>
            <span className="inline-flex items-center gap-2 text-sm font-bold">
              Book a call <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={18} />
            </span>
          </Link>
        </div>
      </div>

      <div className="relative mx-auto mt-6 hidden max-w-[1400px] px-5 md:block md:px-10">
        <div className="h-px w-full bg-white/10">
          <div ref={progressRef} className="h-px w-full origin-left scale-x-0 bg-brand" />
        </div>
      </div>
      </section>
    </div>
  );
}
