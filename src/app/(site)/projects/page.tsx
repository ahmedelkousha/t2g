import type { Metadata } from "next";
import PageIntro from "@/components/site/PageIntro";
import { ProjectCard } from "@/components/site/Cards";
import Reveal from "@/components/site/Reveal";
import { getProjects } from "@/lib/content";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Projects",
  description: "Selected work from Turn2Grow — platforms built to perform, scale and grow.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <PageIntro
        eyebrow="PROJECTS"
        title={<>WORK THAT <span className="text-brand">EARNS ITS PLACE.</span></>}
        description="A selection of products, platforms and experiences we've built for teams that wanted more than a template."
      />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="mb-10 flex items-center justify-between border-b border-white/10 pb-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">All projects</span>
            <span className="font-mono text-[11px] text-brand">{String(projects.length).padStart(2, "0")} TOTAL</span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project._id || project.slug} delay={(index % 3) * 80}>
                <ProjectCard project={project} index={index} />
              </Reveal>
            ))}
          </div>
          {projects.length === 0 && <p className="py-20 text-center text-muted">No projects yet — check back soon.</p>}
        </div>
      </section>
    </>
  );
}
