import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Cloud, Code, Layers, Search, Sparkles } from "@/components/icons";
import type { Post, Project, Service } from "@/lib/types";
import { formatDate } from "@/lib/utils";

const iconMap = {
  code: Code,
  search: Search,
  layers: Layers,
  cloud: Cloud,
  sparkles: Sparkles,
};

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-panel transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/50"
    >
      <div className="relative aspect-[16/11] overflow-hidden bg-black">
        <Image
          src={project.image || `/art/project-${index + 1}.svg`}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/50 px-3 py-1 font-mono text-[10px] tracking-widest text-white backdrop-blur-md">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[11px] text-white/80 backdrop-blur-md">
          {project.category}
        </span>
        <span className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white opacity-80 transition-opacity group-hover:opacity-100">
          View case study <ArrowUpRight size={14} className="text-brand" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold tracking-tight text-white transition-colors group-hover:text-brand">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] text-white/50">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export function PostCard({ post, compact = false }: { post: Post; compact?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-panel transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/50"
    >
      <div className={`relative overflow-hidden bg-black ${compact ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
        <Image
          src={post.image || "/art/blog-1.svg"}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-brand px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-black">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 font-mono text-[11px] text-muted">
          <Clock size={13} /> {post.readTime} · {formatDate(post.createdAt)}
        </div>
        <h3 className={`mt-3 font-bold leading-snug tracking-tight text-white transition-colors group-hover:text-brand ${compact ? "text-lg" : "text-xl"}`}>
          {post.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/70">
          Read article <ArrowUpRight size={14} className="text-brand transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </span>
      </div>
    </Link>
  );
}

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = iconMap[service.icon as keyof typeof iconMap] || Code;
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-panel p-6 transition-all duration-300 hover:border-brand/50 md:p-8">
      <div className="mb-7 flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-black">
          <Icon size={22} />
        </span>
        <span className="text-outline text-5xl font-extrabold leading-none">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <p className="eyebrow mb-3">{service.tagline}</p>
      <h3 className="text-xl font-bold tracking-tight text-white md:text-2xl">{service.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>
      <ul className="mt-6 space-y-2">
        {service.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}
