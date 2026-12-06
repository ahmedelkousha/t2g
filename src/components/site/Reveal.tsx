"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { gsap, reducedMotion, useGSAP } from "@/components/motion/gsap";

/**
 * Scroll-triggered entrance with a soft blur/unmask. Uses GSAP instead of a
 * plain IntersectionObserver so timings can be choreographed across sections.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  x = 0,
  y = 30,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  x?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const node = ref.current;
      if (!node) return;

      if (reducedMotion()) {
        gsap.set(node, { autoAlpha: 1, x: 0, y: 0, filter: "none" });
        return;
      }

      gsap.fromTo(
        node,
        { autoAlpha: 0, x, y, filter: "blur(8px)" },
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          filter: "blur(0px)",
          duration: 0.95,
          delay: delay / 1000,
          ease: "power3.out",
          scrollTrigger: {
            trigger: node,
            start: "top 88%",
            once: true,
          },
        },
      );
    },
    { scope: ref, dependencies: [delay, x, y] },
  );

  return (
    <div ref={ref} className={cn("reveal", className)}>
      {children}
    </div>
  );
}
