"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { ExternalLink, LayoutDashboard, LogOut, Mail, Newspaper, Settings, Wrench, FolderKanban } from "@/components/icons";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/posts", label: "Blog posts", icon: Newspaper },
  { href: "/admin/services", label: "Services", icon: Wrench },
  { href: "/admin/inquiries", label: "Inquiries", icon: Mail },
  { href: "/admin/settings", label: "Site settings", icon: Settings },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#08080a]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-white/10 bg-black px-4 py-6 lg:flex">
        <Link href="/admin" className="flex items-center gap-3 px-2">
          <Image src="/logo.svg" alt="" width={38} height={38} className="rounded-lg" />
          <div>
            <p className="text-sm font-extrabold tracking-tight text-white">
              Turn<span className="text-brand">2</span>Grow
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">Content studio</p>
          </div>
        </Link>
        <nav className="mt-10 flex-1 space-y-1">
          {items.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active ? "bg-brand/15 text-brand" : "text-white/60 hover:bg-white/5 hover:text-white",
                )}
              >
                <Icon size={17} /> {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="space-y-2 border-t border-white/10 pt-4">
          <Link href="/" target="_blank" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/60 transition-colors hover:text-white">
            <ExternalLink size={17} /> View website
          </Link>
          <button type="button" onClick={logout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-white/60 transition-colors hover:text-brand">
            <LogOut size={17} /> Sign out
          </button>
        </div>
      </aside>

      <div className="lg:pl-60">
        <header className="flex items-center justify-between border-b border-white/10 bg-black/70 px-5 py-4 backdrop-blur-md md:px-8">
          <div>
            <p className="eyebrow">{"// T2G CONTROL PANEL"}</p>
            <p className="mt-1 text-sm font-semibold text-white">{items.find((item) => item.href === pathname)?.label || "Overview"}</p>
          </div>
          <div className="flex flex-wrap justify-end gap-2 lg:hidden">
            {items.map((item) => (
              <Link key={item.href} href={item.href} className={cn("rounded-full border px-3 py-1.5 text-xs", pathname === item.href ? "border-brand text-brand" : "border-white/15 text-white/60")}>
                {item.label}
              </Link>
            ))}
            <button type="button" onClick={logout} className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/60">Sign out</button>
          </div>
        </header>
        <main className="mx-auto max-w-[1400px] px-5 py-8 md:px-8 md:py-10">{children}</main>
      </div>
    </div>
  );
}
