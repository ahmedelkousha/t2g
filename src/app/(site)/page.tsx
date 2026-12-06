import Image from 'next/image';
import Link from 'next/link';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiLock,
  FiTrendingUp,
  FiZap,
} from 'react-icons/fi';
import { CgPerformance } from 'react-icons/cg';

import { getPosts, getProjects, getServices, getSettings } from '@/lib/content';
import { seedSettings } from '@/lib/seed';
import { PostCard, ProjectCard } from '@/components/site/Cards';
import Reveal from '@/components/site/Reveal';
import HeroExperience from '@/components/motion/HeroExperience';
import CountUp from '@/components/motion/CountUp';
import Parallax from '@/components/motion/Parallax';
import Magnetic from '@/components/motion/Magnetic';
import CapabilityShowcase from '@/components/site/CapabilityShowcase';
import ProcessTimeline from '@/components/site/ProcessTimeline';
import Faq from '@/components/site/Faq';
import { ScrollText } from '@/components/motion/ScrollText';
import TextDecode from '@/components/wensity/TextDecode';

export const dynamic = 'force-dynamic';

const principles = [
  {
    icon: CgPerformance,
    label: 'PERFORMANCE FIRST',
    title: 'Expect speed. We deliver it.',
    text: 'Beyond how it looks, we build for how it performs, converts, and supports your business.',
    metric: 'sub-100ms',
    metricLabel: 'RESPONSE TIME',
  },
  {
    icon: FiLock,
    label: 'SECURITY BY DESIGN',
    title: 'Expect protection. Built in.',
    text: 'Every decision has a reason, every feature a goal, and every layer is secured.',
    metric: 'AES-256',
    metricLabel: 'ENCRYPTION',
  },
  {
    icon: FiTrendingUp,
    label: 'CLARITY AT SCALE',
    title: 'Expect growth without clutter.',
    text: 'A streamlined process with no unnecessary complexity, delivering results you can measure.',
    metric: '10M+',
    metricLabel: 'CONCURRENT USERS',
  },
];

const growthPoints = [
  {
    title: 'Design that converts',
    text: 'Interfaces built around real user behaviour, not guesswork.',
  },
  {
    title: 'Engineering that lasts',
    text: 'Typed, tested and documented so change never becomes scary.',
  },
  {
    title: 'Growth built in',
    text: 'Analytics, SEO and performance treated as features from day one.',
  },
];

export default async function HomePage() {
  const [settingsResult, projectsResult, postsResult, servicesResult] =
    await Promise.allSettled([
      getSettings(),
      getProjects(),
      getPosts(),
      getServices(),
    ]);
  const settings =
    settingsResult.status === 'fulfilled' ? settingsResult.value : seedSettings;
  const projects =
    projectsResult.status === 'fulfilled' ? projectsResult.value : [];
  const posts = postsResult.status === 'fulfilled' ? postsResult.value : [];
  const services =
    servicesResult.status === 'fulfilled' ? servicesResult.value : [];

  return (
    <>
      {/* HERO — pinned, scrubbed scroll sequence */}
      <HeroExperience title={settings.heroTitle} text={settings.heroText} />

      {/* MARQUEE */}
      <div className="overflow-hidden border-b border-white/10 bg-brand py-3 text-black">
        <div className="animate-marquee flex w-max whitespace-nowrap font-mono text-xs font-bold uppercase tracking-[0.2em]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex">
              {[
                'Web Development',
                'Custom Platforms',
                'SEO & Performance',
                'Cloud & DevOps',
                'Design Systems',
                'Growth Engineering',
              ].map((item) => (
                <span key={item} className="flex items-center">
                  <span className="px-6">{item}</span>
                  <span className="text-black/40">✳</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <ScrollText text="We build reliable software focused on real business outcomes." />
      {/* WHY US */}
      <section className="relative overflow-hidden py-16 md:py-36">
        <div className="grid-lines absolute inset-0 opacity-40" />
        {/* <Parallax speed={9} className="pointer-events-none absolute -left-[20%] top-1/4 h-[700px] w-[700px] opacity-20">
    <Image src="/illustrations/hero-core.svg" alt="" fill className="object-contain" />
  </Parallax> */}
        <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
          <Reveal>
            <p className="eyebrow mb-6">{'// WHY US'}</p>
            <h2 className="display max-w-[1100px] text-wrap text-[clamp(3rem,5.5vw,5rem)] text-white">
              Built for businesses that{' '}
              <span className="text-outline">expect more.</span>
            </h2>
          </Reveal>

          {/* Mobile: horizontal swipe row. md+: 3-column grid */}
          <div
            className="
        -mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 py-2
        [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
        md:mx-0 md:mt-16 lg:grid lg:grid-cols-3 md:gap-5 lg:overflow-visible md:px-0 md:py-0
      "
          >
            {principles.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex w-[82%] shrink-0 snap-center sm:w-[60%] lg:w-auto"
                >
                  <Reveal delay={index * 100}>
                    <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-panel p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/60 md:p-9">
                      <div className="glow-orange pointer-events-none absolute -right-24 -top-24 h-64 w-64 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                      <div className="relative flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-brand md:h-12 md:w-12">
                          <Icon className="h-5 w-5 md:h-[22px] md:w-[22px]" />
                        </span>
                        <span className="font-mono text-3xl text-outline md:text-4xl">
                          0{index + 1}
                        </span>
                      </div>

                      <p className="eyebrow relative mt-6 md:mt-12">
                        {item.label}
                      </p>
                      <h3 className="relative mt-2 text-xl font-bold tracking-tight text-white md:mt-3 md:text-2xl">
                        {item.title}
                      </h3>
                      <p className="relative mt-2 text-sm leading-relaxed text-muted md:mt-3">
                        {item.text}
                      </p>

                      <div className="relative mt-6 flex items-end justify-between border-t border-white/10 pt-4 md:mt-9 md:pt-5">
                        <span className="font-mono text-[10px] tracking-widest text-muted">
                          {item.metricLabel}
                        </span>
                        <span className="text-xl font-extrabold tracking-tight text-brand">
                          {item.metric}
                        </span>
                      </div>
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      {/* CAPABILITIES — Radix tabs + custom illustrations */}
      <CapabilityShowcase services={services} />

      {/* GROWTH SHOWCASE — scroll parallax */}
      <section className="relative overflow-hidden py-24 md:py-36">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 md:px-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div>
              <p className="eyebrow mb-6">{'// BUILT TO COMPOUND'}</p>
              <h2 className="display text-[clamp(3rem,5.5vw,5rem)] text-white">
                SMALL GAINS.{' '}
                <span className="text-brand text-outline">BIG CURVES.</span>
              </h2>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-muted">
                Growth isn&apos;t one big launch. It&apos;s a hundred small
                improvements that ship, get measured and make the next one
                smarter.
              </p>
              <div className="mt-10 space-y-6">
                {growthPoints.map((point, index) => (
                  <div
                    key={point.title}
                    className="flex gap-5 border-t border-white/10 pt-5"
                  >
                    <span className="font-mono text-xs text-brand">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {point.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted">{point.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/about"
                className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-brand"
              >
                More about T2G <FiArrowRight size={17} />
              </Link>
            </div>
          </Reveal>
          <Parallax speed={12} className="relative aspect-[4/3] w-full">
            <Image
              src="/illustrations/scale.svg"
              alt="Illustration of compounding growth"
              fill
              className="object-contain"
            />
          </Parallax>
        </div>
      </section>

      {/* STATS — GSAP count-up */}
      <section className="relative overflow-hidden border-y border-white/10 bg-panel py-20">
        <div className="glow-orange pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[1100px] -translate-x-1/2 -translate-y-1/2 opacity-25" />
        <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
          <Reveal>
            <div className="mb-12 flex items-center gap-4">
              <FiZap size={20} className="text-brand" />
              <h2 className="display text-3xl text-white md:text-5xl">
                FAST ANYWHERE
              </h2>
            </div>
          </Reveal>
          <div className="grid gap-10 md:grid-cols-3">
            {(settings.stats.length ? settings.stats : seedSettings.stats).map(
              (stat, index) => (
                <Reveal key={stat.label} delay={index * 100}>
                  <div className="border-l border-brand/40 pl-6">
                    <div className="display text-[clamp(3.5rem,7vw,7rem)] text-white">
                      <CountUp value={stat.value} />
                    </div>
                    <p className="mt-3 text-sm text-muted">{stat.label}</p>
                  </div>
                </Reveal>
              )
            )}
          </div>
        </div>
      </section>

      {/* PROCESS — pinned horizontal scroll */}
      <ProcessTimeline />

      {/* WORKS */}
      <section className="py-24 md:py-36">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow mb-6">{'// OUR WORKS'}</p>
                <h2 className="display text-[clamp(3rem,5.5vw,5rem)] text-white">
                  WE BUILD WHAT YOU{' '}
                  <span className="text-brand text-outline">
                    ACTUALLY NEED.
                  </span>
                </h2>
              </div>
              <Link
                href="/projects"
                className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand"
              >
                See more projects{' '}
                <FiArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 6).map((project, index) => (
              <Reveal
                key={project._id || project.slug}
                delay={(index % 3) * 100}
              >
                <ProjectCard project={project} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section className="relative overflow-hidden border-t border-white/10 bg-black py-24 md:py-36">
        <div className="glow-orange pointer-events-none absolute -right-60 top-1/3 h-[700px] w-[700px] opacity-20" />
        <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow mb-6">{'// FROM THE BLOG'}</p>
                <h2 className="display text-[clamp(3rem,5.5vw,5rem)] text-white">
                  IDEAS WORTH SHARING.
                </h2>
              </div>
              <Link
                href="/blog"
                className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand"
              >
                Discover more blogs{' '}
                <FiArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 3).map((post, index) => (
              <Reveal key={post._id || post.slug} delay={index * 100}>
                <PostCard post={post} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ — Radix accordion */}
      <Faq />

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-white/10 py-24 md:py-36 bg-[#22130c]">
        <div className="grid-lines absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -bottom-[30%] left-1/2 h-[900px] w-[900px] -translate-x-1/2 opacity-25">
          {/* <Parallax speed={10} className="relative h-full w-full">
            <Image
              src="/illustrations/hero-core.svg"
              alt=""
              fill
              className="object-contain"
            />
          </Parallax> */}
        </div>
        <div className="glow-orange pointer-events-none absolute bottom-0 left-1/2 h-[600px] w-[900px] -translate-x-1/2 opacity-35" />
        <Reveal className="relative mx-auto max-w-[1400px] px-5 text-center md:px-10">
          <p className="eyebrow mb-8">{"// LET'S TALK"}</p>
          <h2 className="display mx-auto max-w-[1100px] text-[clamp(2.6rem,7vw,5rem)] text-white">
            LET&apos;S BUILD SOMETHING GREAT TOGETHER.
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-muted">
            Tell us what you&apos;re working on. We&apos;ll help you turn it
            into a product that grows.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Magnetic>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-md bg-brand px-3 py-2 md:py-2 text-[0.65rem] md:text-sm font-semibold text-black shadow-[0_0_30px_rgba(250,122,69,0.35)] transition-transform hover:-translate-y-0.5"
              >
                <TextDecode
                  as="span"
                  text="GET IN TOUCH"
                  characters="alphanumeric"
                  duration={0.5}
                />{' '}
                <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-black">
                  <FiArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </Link>
            </Magnetic>
            <Link
              href={`mailto:${settings.email}`}
              className="inline-flex items-center gap-2 rounded-md border border-white/75 px-3 py-3 md:py-3 text-[0.65rem]  md:text-sm font-semibold text-white transition-normal hover:scale-105 hover:text-brand duration-300"
            >
              <TextDecode
                as="span"
                text={settings.email}
                characters="alphanumeric"
                duration={0.5}
              />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
