import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "@/components/icons";
import PageIntro from "@/components/site/PageIntro";
import { getProject, getProjects } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug).catch(() => null);
  return { title: project?.title || "Project", description: project?.summary };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const more = (await getProjects()).filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <>
      <PageIntro
        eyebrow={project.category}
        title={project.title}
        description={project.summary}
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-[10px] tracking-widest text-white/60">
              {tag}
            </span>
          ))}
        </div>
      </PageIntro>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-panel">
            <Image src={project.image || "/art/project-1.svg"} alt={project.title} fill sizes="100vw" className="object-cover" loading="eager" />
          </div>
          <div className="mx-auto mt-14 grid max-w-5xl gap-10 md:grid-cols-[1fr_280px]">
            <div>
              <p className="eyebrow mb-5">{"// THE BRIEF"}</p>
              <p className="text-lg leading-relaxed text-white/75 md:text-xl">{project.description}</p>
            </div>
            <div className="space-y-5 rounded-2xl border border-white/10 bg-panel p-6">
              <div><p className="font-mono text-[10px] uppercase tracking-widest text-muted">Category</p><p className="mt-1 font-semibold text-white">{project.category}</p></div>
              <div><p className="font-mono text-[10px] uppercase tracking-widest text-muted">Year</p><p className="mt-1 font-semibold text-white">{project.year}</p></div>
              <div><p className="font-mono text-[10px] uppercase tracking-widest text-muted">Stack</p><p className="mt-1 text-sm text-white/80">{project.tags.join(", ")}</p></div>
              {project.link && project.link !== "#" && (
                <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-brand">
                  Visit live site <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </div>
          <div className="mx-auto mt-14 flex max-w-5xl flex-wrap gap-4">
            <Link href="/projects" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-brand hover:text-brand">
              <ArrowLeft size={16} /> All projects
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-black transition-colors hover:bg-brand-bright">
              Start a similar project <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {more.length > 0 && (
        <section className="border-t border-white/10 bg-black py-16">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <p className="eyebrow mb-8">{"// MORE WORK"}</p>
            <div className="flex flex-wrap gap-3">
              {more.map((item) => (
                <Link key={item._id || item.slug} href={`/projects/${item.slug}`} className="rounded-full border border-white/15 px-5 py-3 text-sm text-white/70 transition-colors hover:border-brand hover:text-brand">
                  {item.title} ↗
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
