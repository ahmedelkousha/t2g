'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { FiArrowDown, FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import Magnetic from './Magnetic';
import { gsap, reducedMotion, useGSAP } from './gsap';
import styles from './HeroExperience.module.css';
import AnimatedTextRoller from '../AnimatedText';
import TextDecode from '../wensity/TextDecode';

export default function HeroExperience({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const dotFieldRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  // const titleRef = useRef<HTMLDivElement>(null);
  // const descriptionRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || reducedMotion()) return;

      
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        // .fromTo(
        //   backgroundRef.current,
        //   { autoAlpha: 0, filter: "blur(20px)" },
        //   { autoAlpha: 1, filter: "blur(0px)", duration: 0.7 },
        // )

        .fromTo(
          actionsRef.current,
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.65 },
          '-=0.55'
        );

      const mm = gsap.matchMedia();

      mm.add('(min-width: 400px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=150%',
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          dotFieldRef.current,
          { scale: 1.3, opacity: 0.28, duration: 1.3, ease: 'none' },
          0
        )
          // .to(backgroundRef.current, { scale: 1.15, opacity: 0.12, duration: 1.3, ease: "none" }, 0)
          .to(
            contentRef.current,
            { y: -80, autoAlpha: 0, filter: 'blur(14px)', duration: 0.55 },
            0
          )
          .fromTo(
            statementRef.current,
            { autoAlpha: 0, scale: 0.88, y: 70 },
            { autoAlpha: 1, scale: 1, y: 0, duration: 0.6, ease: 'power3.out' },
            0.3
          );
      });

      mm.add('(max-width: 1023px)', () => {
        gsap.to(dotFieldRef.current, {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <div className="relative">
      <section ref={sectionRef} className={styles.layout}>
        {/* <div ref={backgroundRef} className={styles.background} aria-hidden="true" /> */}
        <div className={styles.bg} aria-hidden="true" />
        <div ref={dotFieldRef} className={styles.dotField} aria-hidden="true" />

        {/* <div ref={topPosterRef} className={styles.topPoster} aria-hidden="true">
          <div className={styles.topPosterInner}>
            <span className={styles.topMark}>T2G</span>
            <div className={styles.bars}>
              {barHeights.map((height, index) => (
                <i key={index} style={{ height }} />
              ))}
            </div>
            <span className={styles.topLabel}>Growth engine</span>
          </div>
        </div>

        <aside ref={leftPosterRef} className={`${styles.sidePoster} ${styles.sidePosterLeft}`} aria-hidden="true">
          <div className={styles.posterInner}>
            <span className={styles.posterLabel}>Strategy / 01</span>
            <span className={styles.posterValue}>Find the signal.</span>
          </div>
        </aside> */}

        {/* <aside ref={rightPosterRef} className={`${styles.sidePoster} ${styles.sidePosterRight}`} aria-hidden="true">
          <div className={styles.posterInner}>
            <span className={styles.posterLabel}>Delivery / 02</span>
            <span className={styles.posterValue}>Ship what matters.</span>
          </div>
        </aside> */}

        {/* <div ref={boxesTopRef} className={`${styles.boxes} ${styles.boxesTop}`} aria-hidden="true">
          <div className={styles.boxRow}>
            {boxCount.map((box) => <span key={box} className={styles.box} />)}
          </div>
        </div> */}

        {/* <div ref={boxesBottomRef} className={`${styles.boxes} ${styles.boxesBottom}`} aria-hidden="true">
          <div className={styles.boxRow}>
            {boxCount.map((box) => <span key={box} className={styles.box} />)}
          </div>
        </div> */}

        <div
          className={`${styles.darkshadow} ${styles.darkshadowTop}`}
          aria-hidden="true"
        />
        <div className={styles.darkshadow} aria-hidden="true" />

        <div ref={contentRef} className={styles.container}>
          {/* <div className="hero-badge mb-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/50 px-4 py-2 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-brand" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/70">
              Turn2Grow · Digital Product Studio
            </span>
          </div> */}

          <h1 className={styles.title} style={{ perspective: '800px' }}>
            <AnimatedTextRoller />
          </h1>

          <p className={`${styles.description} hero-copy`}>{text}</p>

          <div
            ref={actionsRef}
            className={`${styles.btnsbox} hero-actions mt-6 flex-wrap`}
          >
            <Magnetic>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-md bg-white px-3 py-2 md:py-2 text-[0.65rem] md:text-sm font-semibold text-black shadow-[0_0_30px_rgba(250,122,69,0.35)] transition-transform hover:-translate-y-0.5"
              >
                <TextDecode
                  as="span"
                  text="GET IN TOUCH"
                  characters="alphanumeric"
                  duration={0.5}
                />{' '}
                <span className="grid h-7 w-7 place-items-center rounded-full bg-brand text-black">
                  <FiArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </Link>
            </Magnetic>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-md border border-white/75 px-3 py-3 md:py-3 text-[0.65rem]  md:text-sm font-semibold text-white transition-normal hover:scale-105 hover:text-brand duration-300"
            >
              <TextDecode
                as="span"
                text="EXPLORE OUR WORK"
                characters="alphanumeric"
                duration={0.5}
              />{' '}
              <FiArrowRight size={16} />
            </Link>
          </div>

          <div className="translate-y-34 flex items-center gap-2 font-mono text-[9px] md:text-[11px] uppercase tracking-[0.3em] text-muted">
            <FiArrowDown size={13} className="text-brand" /> Scroll to explore
          </div>
        </div>

        {/* <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 lg:block">
          <div className="h-32 w-px bg-white/10">
            <div  className="h-full w-full origin-top scale-y-0 bg-brand" />
          </div>
        </div> */}

        <div
          ref={statementRef}
          className="pointer-events-none absolute w-full inset-0 z-30 flex items-center justify-center px-5 text-center opacity-0"
        >
          <div>
            <img className="w-14 md:w-26" src="/logo.png" alt="" />
            <p className="display text-[clamp(2.6rem,8vw,8rem)] text-white">
              BUILT TO <span className="text-brand">GROW.</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
