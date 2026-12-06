"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const greetings = [
  { text: "BUILD", color: "text-orange-400" },
  { text: "DESIGN", color: "text-orange-400" },
  { text: "LAUNCH", color: "text-orange-400" },
  { text: "SCALE", color: "text-orange-400" },
  { text: "GROW", color: "text-orange-400" },
  { text: "AUTOMATE", color: "text-orange-400" },
];

const AnimatedTextRoller = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % greetings.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center gap-1 flex-col-reverse md:gap-4">
      <p className="text-lg font-medium uppercase text-foreground sm:text-2xl md:text-3xl lg:text-4xl">
        your software with confidence.
      </p>

      {/* Height is in em, so it scales automatically with the font size */}
      <div className="h-[1.2em] overflow-hidden text-6xl font-bold leading-none sm:text-7xl md:text-8xl lg:text-9xl">
        <div
          className="transition-transform duration-700 ease-in-out motion-reduce:transition-none"
          style={{
            transform: `translateY(-${(index * 100) / greetings.length}%)`,
          }}
        >
          {greetings.map((g, i) => (
            <p
              key={i}
              className={cn(
                "flex h-[1.2em] items-center justify-center whitespace-nowrap md:justify-center",
                g.color,
              )}
            >
              {g.text}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnimatedTextRoller;