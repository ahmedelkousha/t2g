"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/** Full-screen preloader: CSS pulse from first paint, fades out once the page has loaded. */
export default function Preloader() {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  // Wait for the page to load (with a 4s fallback), then start leaving
  useEffect(() => {
    const leave = () => setLeaving(true);
    let timer: number;

    if (document.readyState === "complete") {
      timer = window.setTimeout(leave, 50);
    } else {
      window.addEventListener("load", leave, { once: true });
      timer = window.setTimeout(leave, 4000);
    }

    return () => {
      window.removeEventListener("load", leave);
      window.clearTimeout(timer);
    };
  }, []);

  // Lock scroll while visible, unlock when leaving, remove after the fade
  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = "hidden";

    if (!leaving) return () => { root.style.overflow = ""; };

    root.style.overflow = "";
    const timer = window.setTimeout(() => setGone(true), 600);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  if (gone) return null;

  return (
    <div
      role="status"
      aria-label="Loading Turn2Grow"
      className={`hidden fixed inset-0 z-[100] flex items-center justify-center bg-ink transition-opacity duration-500 ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="glow-orange pointer-events-none absolute h-[380px] w-[380px] opacity-35" />
      <div className="preloader-logo relative will-change-transform">
        <Image
          src="/logo.png"
          alt="Turn2Grow logo"
          width={140}
          height={93}
          priority
          className="h-auto w-[120px] md:w-[140px]"
        />
      </div>
    </div>
  );
}