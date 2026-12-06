'use client';

import { gsap, useGSAP } from '../motion/gsap';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { FiArrowUpRight, FiX } from 'react-icons/fi';
import { CgMenuRight } from 'react-icons/cg';
import { cn } from '@/lib/utils';
import TextDecode from '../wensity/TextDecode';
import Magnetic from '../motion/Magnetic';

const links = [
  { label: 'Home', href: '/' },
  { label: 'Who us?', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar({ shortName }: { shortName: string }) {
  const pathname = usePathname();
  const [menu, setMenu] = useState({ pathname, open: false });
  const open = menu.pathname === pathname ? menu.open : false;
  const setOpen = (value: boolean) => setMenu({ pathname, open: value });

  const panelRef = useRef<HTMLDivElement | null>(null);

  // Closed position, set once on mount (the panel is already visibility:hidden)
  useGSAP(
    () => {
      if (panelRef.current) gsap.set(panelRef.current, { xPercent: -100 });
    },
    { scope: panelRef }
  );

  // Slide in / out
  useGSAP(
    () => {
      const panel = panelRef.current;
      if (!panel) return;
      const items = panel.querySelectorAll('[data-menu-item]');
      gsap.killTweensOf([panel, items]);

      if (open) {
        gsap.set(panel, { visibility: 'visible' });
        gsap.to(panel, {
          xPercent: 0,
          duration: 0.55,
          ease: 'power3.out',
          force3D: true,
        });
        gsap.fromTo(
          items,
          { opacity: 0, x: -24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.45,
            ease: 'power3.out',
            stagger: 0.04,
            delay: 0.12,
          }
        );
      } else {
        gsap.to(panel, {
          xPercent: -100,
          duration: 0.4,
          ease: 'power3.inOut',
          force3D: true,
          onComplete: () => {
            gsap.set(panel, { visibility: 'hidden' });
          },
        });
      }
    },
    { scope: panelRef, dependencies: [open] }
  );

  // Lock page scroll + close on Escape
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu({ pathname, open: false });
    };
    window.addEventListener('keydown', onKey);

    return () => {
      root.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, pathname]);

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
        <nav
          className={cn(
            'flex w-full max-w-[900px] items-center justify-between rounded-3xl border border-slate-100/25 bg-transparent px-4 py-0.5 backdrop-blur-md transition-shadow duration-300 md:px-6 md:py-1.5',
            open && 'shadow-[0_10px_40px_rgba(0,0,0,0.5)]'
          )}
        >
          <Link
            href="/"
            aria-label="Turn2Grow home"
            className="flex w-16 items-center gap-2.5 md:w-20"
          >
            <Image
              src="/logo.png"
              alt="T2G logo"
              width={75}
              height={53}
              loading="eager"
            />
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative rounded-full px-3.5 py-2 text-[11.5px] font-medium uppercase tracking-widest transition-colors',
                  isActive(link.href)
                    ? 'text-brand text-[13px]'
                    : 'text-white/65 hover:text-white'
                )}
              >
                <TextDecode
                  as="span"
                  text={link.label}
                  characters="alphanumeric"
                  duration={0.5}
                />
              </Link>
            ))}
          </div>

          <div className="relative flex items-center gap-2">
            <Magnetic>
              <Link
                href="/contact"
                className="group hidden items-center gap-3 rounded-md bg-white px-1.5 py-0.5 text-[0.7rem] font-semibold text-black shadow-[0_0_30px_rgba(250,122,69,0.35)] transition-transform hover:-translate-y-0.5 sm:inline-flex md:px-2 md:py-1.5 md:text-[0.8rem]"
              >
                <TextDecode
                  as="span"
                  text="START A PROJECT"
                  characters="alphanumeric"
                  duration={0.5}
                />{' '}
                <span className="grid h-7 w-7 place-items-center rounded-full bg-brand text-black">
                  <FiArrowUpRight
                    size={16}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </Magnetic>

            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
              className="flex h-10 w-10 items-center justify-center text-white lg:hidden"
            >
              {open ? <FiX size={28} /> : <CgMenuRight size={30} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu: sibling of <header> so the nav's backdrop-filter
          can't affect its fixed positioning. Solid bg, no blur, for smooth animation. */}
      <div
        id="mobile-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        style={{ visibility: 'hidden' }}
        className="fixed inset-0 z-40 h-dvh w-full overflow-y-auto overscroll-contain bg-[#0a0a0c] px-5 pb-10 pt-28 will-change-transform lg:hidden"
      >
        <div className="flex flex-col">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-menu-item
              onClick={() => setOpen(false)}
              className={cn(
                'flex items-center justify-between border-b border-white/5 py-3 text-3xl font-medium uppercase last:border-0',
                isActive(link.href) ? 'text-brand' : 'text-white/80'
              )}
            >
              <span>{link.label}</span>
              <FiArrowUpRight size={16} className="opacity-40" />
            </Link>
          ))}
        </div>

        <Link
          href="/contact"
          data-menu-item
          onClick={() => setOpen(false)}
          className="group mt-5 inline-flex items-center gap-3 rounded-md bg-white px-1.5 py-1.5 text-[0.7rem] font-semibold text-black shadow-[0_0_30px_rgba(250,122,69,0.35)] sm:hidden"
        >
          <span>START A PROJECT</span>
          <span className="grid h-7 w-7 place-items-center rounded-full bg-brand text-black">
            <FiArrowUpRight size={16} />
          </span>
        </Link>
      </div>
    </>
  );
}