import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Code, Camera, Globe, Mail, MapPin, Phone, MessageCircle } from "@/components/icons";
import type { SiteSettings } from "@/lib/types";
import TextDecode from "../wensity/TextDecode";

const links = [
  { label: "Who us?", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Footer({ settings }: { settings: SiteSettings }) {
  const year = new Date().getFullYear();
  const socials = [
    { href: settings.socials.linkedin, icon: Globe, label: "LinkedIn" },
    { href: settings.socials.x, icon: MessageCircle, label: "X" },
    { href: settings.socials.instagram, icon: Camera, label: "Instagram" },
    { href: settings.socials.github, icon: Code, label: "GitHub" },
  ].filter((item) => item.href);

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black">
      <div className="glow-orange pointer-events-none absolute -bottom-64 left-1/2 h-[500px] w-[900px] -translate-x-1/2 opacity-40" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Image src="/logo.png" alt="" width={80} height={65} className="rounded-xl" />
              
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              Software, design and growth engineering for businesses ready to move faster.
            </p>
            <div className="mt-6 flex gap-2.5">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-brand hover:text-brand"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow mb-5">Navigate</p>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/65 transition-colors hover:text-brand">
                     <TextDecode
                                    as="span"
                                    text={link.label}
                                    characters="alphanumeric"
                                    duration={0.5}
                                  />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">Say hello</p>
            <ul className="space-y-4 text-sm text-white/65">
              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-brand" />
                <a href={`mailto:${settings.email}`} className="hover:text-white">
                   <TextDecode
                                  as="span"
                                  text={settings.email}
                                  characters="alphanumeric"
                                  duration={0.5}
                                />
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-brand" />
                <a href={`tel:${settings.phone}`}> <TextDecode
                                as="span"
                                text={settings.phone}
                                characters="alphanumeric"
                                duration={0.5}
                              /></a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand" />
                <span>{settings.location}</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-panel p-6">
            <p className="eyebrow mb-3">Have a project?</p>
            <p className="text-lg font-semibold leading-snug text-white">Let&apos;s build something that grows.</p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-brand-bright"
            >
              Get in touch <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} {settings.company} Team. All rights reserved.</span>
          <span className="font-mono tracking-widest">DESIGNED TO GROW · BUILT TO LAST</span>
        </div>
      </div>
    </footer>
  );
}
