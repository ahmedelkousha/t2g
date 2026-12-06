"use client";

import * as Accordion from "@radix-ui/react-accordion";
import Link from "next/link";
import { FiArrowUpRight, FiPlus } from "react-icons/fi";
import Reveal from "@/components/site/Reveal";

const faqs = [
  {
    question: "What kinds of projects do you take on?",
    answer:
      "We build revenue-critical websites, SaaS platforms, dashboards and internal tools — usually in Next.js with MongoDB or another modern data layer. If it needs to be fast, secure and maintainable, it's our kind of problem.",
  },
  {
    question: "How quickly can we get started?",
    answer:
      "Most engagements kick off within two weeks of the first call. We start with a short discovery phase so the first sprint is spent building the right thing, not guessing.",
  },
  {
    question: "Do you work with existing teams?",
    answer:
      "Absolutely. We regularly plug into in-house product and marketing teams, join your stand-ups and work inside your repositories and processes.",
  },
  {
    question: "How do you keep performance high?",
    answer:
      "Core Web Vitals are part of the definition of done. We use edge rendering, disciplined asset budgets, database indexing and continuous monitoring before and after launch.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We stay close. Iterations, observability, security updates and growth experiments are all available as ongoing support — no abandoned handovers.",
  },
];

export default function Faq() {
  return (
    <section className="relative py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <div>
              <p className="eyebrow mb-6">{"// GOOD QUESTIONS"}</p>
              <h2 className="display text-[clamp(3rem,5.5vw,5rem)] text-white">
                BEFORE WE <span className="text-brand">BEGIN.</span>
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-muted md:text-base">
                Everything you might want to know about working with T2G. Still curious? We&apos;re one message away.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand"
              >
                Ask us anything <FiArrowUpRight size={17} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <Accordion.Root type="single" collapsible defaultValue="0" className="border-t border-white/10">
              {faqs.map((faq, index) => (
                <Accordion.Item
                  key={faq.question}
                  value={String(index)}
                  className="group border-b border-white/10"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center justify-between gap-6 py-6 text-left">
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-[11px] text-brand">0{index + 1}</span>
                        <span className="text-lg font-semibold tracking-tight text-white/85 transition-colors group-data-[state=open]:text-white md:text-xl">
                          {faq.question}
                        </span>
                      </span>
                      <FiPlus className="shrink-0 text-brand transition-transform duration-300 group-data-[state=open]:rotate-45" size={20} />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="accordion-content overflow-hidden">
                    <p className="max-w-2xl pb-7 pl-9 text-sm leading-relaxed text-muted md:text-base">{faq.answer}</p>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
