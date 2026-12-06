"use client";

import { useRef } from "react";
import { gsap, reducedMotion, useGSAP } from "./gsap";

const format = (value: number) =>
  Number.isInteger(value) ? value.toLocaleString("en-US") : value.toFixed(1);

/** Animates the numeric portion of strings such as "99%", "2X" or "250+". */
export default function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const node = ref.current;
      if (!node) return;

      const match = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
      if (!match) return;
      const [, prefix, number, suffix] = match;
      const target = Number(number);

      if (reducedMotion()) {
        node.textContent = `${prefix}${format(target)}${suffix}`;
        return;
      }

      const counter = { current: 0 };
      gsap.to(counter, {
        current: target,
        duration: 2.1,
        ease: "power2.out",
        snap: { current: Number.isInteger(target) ? 1 : 0.1 },
        onUpdate: () => {
          node.textContent = `${prefix}${format(counter.current)}${suffix}`;
        },
        scrollTrigger: { trigger: node, start: "top 85%", once: true },
      });
    },
    { scope: ref, dependencies: [value] },
  );

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
