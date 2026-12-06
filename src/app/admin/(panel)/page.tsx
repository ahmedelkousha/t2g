import Link from "next/link";
import { ArrowUpRight, FolderKanban, Mail, Newspaper, Wrench } from "@/components/icons";
import { list, usingMongo } from "@/lib/db";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const [projects, posts, services, inquiries] = await Promise.all([
    list("projects"), list("posts"), list("services"), list("inquiries"),
  ]);
  const cards = [
    { label: "Projects", value: projects.length, href: "/admin/projects", icon: FolderKanban },
    { label: "Blog posts", value: posts.length, href: "/admin/posts", icon: Newspaper },
    { label: "Services", value: services.length, href: "/admin/services", icon: Wrench },
    { label: "Inquiries", value: inquiries.length, href: "/admin/inquiries", icon: Mail },
  ];
  const recent = inquiries.slice(0, 5);

  return (
    <div>
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display text-3xl text-white md:text-4xl">OVERVIEW</h1>
          <p className="mt-2 text-sm text-muted">Welcome back. Here&apos;s what&apos;s happening with your site.</p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-panel px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-muted">
          <span className={`h-2 w-2 rounded-full ${usingMongo ? "bg-emerald-400" : "bg-brand"}`} />
          {usingMongo ? "MongoDB connected" : "Local JSON store"}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.label} href={card.href} className="group rounded-2xl border border-white/10 bg-panel p-6 transition-colors hover:border-brand/50">
              <div className="flex items-start justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand"><Icon size={19} /></span>
                <ArrowUpRight size={16} className="text-muted transition-colors group-hover:text-brand" />
              </div>
              <p className="display mt-7 text-4xl text-white">{String(card.value).padStart(2, "0")}</p>
              <p className="mt-2 text-sm text-muted">{card.label}</p>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section className="rounded-2xl border border-white/10 bg-panel p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Recent inquiries</h2>
            <Link href="/admin/inquiries" className="text-xs font-semibold text-brand hover:underline">View all →</Link>
          </div>
          {recent.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted">No messages yet.</p>
          ) : (
            <div className="space-y-3">
              {recent.map((item) => (
                <div key={item._id || item.email} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/5 bg-black/30 p-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">{item.name} <span className="font-normal text-muted">· {item.email}</span></p>
                    <p className="mt-1 truncate text-xs text-muted">{item.service || "General inquiry"} · {formatDate(item.createdAt)}</p>
                  </div>
                  <span className="rounded-full border border-brand/30 px-2.5 py-1 font-mono text-[10px] uppercase text-brand">{item.status}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-white/10 bg-panel p-6">
          <h2 className="text-lg font-bold text-white">Quick actions</h2>
          <div className="mt-6 space-y-3">
            {[
              { href: "/admin/projects", label: "Add a project" },
              { href: "/admin/posts", label: "Write a blog post" },
              { href: "/admin/services", label: "Manage services" },
              { href: "/admin/settings", label: "Edit site settings" },
            ].map((action) => (
              <Link key={action.href} href={action.href} className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3.5 text-sm text-white/75 transition-colors hover:border-brand/50 hover:text-white">
                {action.label} <ArrowUpRight size={15} className="text-brand" />
              </Link>
            ))}
          </div>
          <p className="mt-8 text-xs leading-relaxed text-muted">
            {usingMongo
              ? "Content is stored in MongoDB. Changes appear on the website immediately."
              : "Add MONGODB_URI to your .env.local file to store content in MongoDB. Until then, edits are saved to .data/."}
          </p>
        </section>
      </div>
    </div>
  );
}
