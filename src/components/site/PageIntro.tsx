import type { ReactNode } from "react";

export default function PageIntro({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 pt-15">
      <div className="grid-lines absolute inset-0 opacity-40" />
      <div className="glow-orange pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] opacity-25" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <p className="eyebrow mb-6">{`// ${eyebrow}`}</p>
        <h1 className="display max-w-[1100px] text-[clamp(2.5rem,7vw,7rem)] text-white">{title}</h1>
        {description && <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg">{description}</p>}
        {children}
      </div>
    </section>
  );
}
