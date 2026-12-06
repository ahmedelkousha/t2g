"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";

export function ScrollText({ text }: { text: string }) {

  const section = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const words = text.split(" ");

  useEffect(() => {
    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => setReady(true));
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, []);

  useGSAP(
    () => {
      if (!ready) return;

      const el = section.current;
      if (!el) return;

      const wordEls = el.querySelectorAll<HTMLElement>(".scroll-word");
      const glow = el.querySelector<HTMLElement>(".scroll-text-glow");
      if (!wordEls.length || !glow) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          wordEls,
          { color: "rgba(255,255,255,0.18)" },
          {
            color: "#ffffff",
            stagger: 0.16,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 70%", end: "bottom 80%", scrub: 1 },
          },
        );

        gsap.to(glow, {
          yPercent: -18,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
        });
      });

      return () => mm.revert();
    },
    [ready],
  );

  return (
    <section ref={section} className="relative h-[190vh] bg-[#22130c]">
      <div className="sticky top-0 flex h-[100svh] min-h-[560px] items-center overflow-hidden">
        <div className="scroll-text-glow pointer-events-none absolute left-1/2 top-1/2 h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[150px]" />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 md:px-10">
          <p className="mt-10 text-balance font-sans text-[clamp(1.1rem,4.4vw,4rem)] font-medium leading-[1.25] tracking-[-0.045em]">
            {words.map((word, i) => (
              <span key={`${word}-${i}`} className="uppercase scroll-word mr-[0.28em] inline-block text-white/20">
                {word}
              </span>
            ))}
          </p>
          {/* <div className="mt-16 flex flex-wrap items-center gap-x-10 gap-y-4 text-xs uppercase tracking-[0.2em] text-muted/60">
            <span>Strategy</span>
            <span className="text-brand/60">✦</span>
            <span>Design</span>
            <span className="text-brand/60">✦</span>
            <span>Engineering</span>
            <span className="text-brand/60">✦</span>
            <span>Growth</span>
          </div> */}
        </div>
      </div>
    </section>
  );
}
