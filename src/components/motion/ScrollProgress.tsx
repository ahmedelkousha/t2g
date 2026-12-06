"use client";

import { useRef } from "react";
import { gsap, reducedMotion, useGSAP } from "./gsap";

/** Hairline progress indicator pinned to the top of the viewport. */
export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const bar = barRef.current;
    if (!bar || reducedMotion()) return;

    gsap.fromTo(
      bar,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          start: 0,
          end: "max",
          scrub: 0.3,
          invalidateOnRefresh: true,
        },
      },
    );
  });

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[2px] bg-white/5">
      <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-brand-deep via-brand to-brand-bright" />
    </div>
  );
}
