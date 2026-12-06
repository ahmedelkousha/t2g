"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { gsap, reducedMotion, useGSAP } from "./gsap";

/** Gentle scroll-linked vertical drift for artwork and background layers. */
export default function Parallax({
  children,
  className,
  speed = 12,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const node = ref.current;
      if (!node || reducedMotion()) return;

      gsap.fromTo(
        node,
        { yPercent: -speed },
        {
          yPercent: speed,
          ease: "none",
          scrollTrigger: {
            trigger: node.parentElement || node,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
    },
    { scope: ref, dependencies: [speed] },
  );

  return <div ref={ref} className={cn("will-change-transform", className)}>{children}</div>;
}
