import type { Metadata } from "next";
import PageIntro from "@/components/site/PageIntro";
import { PostCard } from "@/components/site/Cards";
import Reveal from "@/components/site/Reveal";
import { getPosts } from "@/lib/content";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Blog",
  description: "Practical thinking on engineering, design, performance and growing a digital business.",
};

export default async function BlogPage() {
  const posts = await getPosts();
  const categories = [...new Set(posts.map((post) => post.category))];

  return (
    <>
      <PageIntro
        eyebrow="OUR BLOG"
        title={<>IDEAS THAT <span className="text-brand">MOVE YOU FORWARD.</span></>}
        description="Notes from the team on building software that performs, scales and actually helps businesses grow."
      />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="mb-10 flex flex-wrap items-center gap-2 border-b border-white/10 pb-6">
            <span className="mr-3 font-mono text-[11px] uppercase tracking-[0.25em] text-muted">Topics</span>
            {categories.map((category) => (
              <span key={category} className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-white/60">
                {category}
              </span>
            ))}
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <Reveal key={post._id || post.slug} delay={(index % 3) * 80}>
                <PostCard post={post} />
              </Reveal>
            ))}
          </div>
          {posts.length === 0 && <p className="py-20 text-center text-muted">No articles yet — check back soon.</p>}
        </div>
      </section>
    </>
  );
}
