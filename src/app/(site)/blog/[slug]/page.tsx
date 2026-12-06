import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "@/components/icons";
import PageIntro from "@/components/site/PageIntro";
import { PostCard } from "@/components/site/Cards";
import Markdown from "@/components/Markdown";
import { getPost, getPosts } from "@/lib/content";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug).catch(() => null);
  return { title: post?.title || "Article", description: post?.excerpt };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const more = (await getPosts()).filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <>
      <PageIntro eyebrow={post.category} title={post.title} description={post.excerpt}>
        <div className="mt-8 flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-widest text-muted">
          <span className="flex items-center gap-2"><Clock size={14} className="text-brand" /> {post.readTime}</span>
          <span>{formatDate(post.createdAt)}</span>
          <span className="rounded-full border border-brand/40 px-3 py-1 text-brand">{post.category}</span>
        </div>
      </PageIntro>

      <article className="py-16 md:py-24">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="relative aspect-[16/8] overflow-hidden rounded-2xl border border-white/10 bg-panel">
            <Image src={post.image || "/art/blog-1.svg"} alt={post.title} fill sizes="100vw" className="object-cover" loading="eager" />
          </div>
          <div className="mx-auto mt-14 max-w-3xl">
            <Markdown content={post.content} />
            <div className="mt-14 flex flex-wrap gap-4 border-t border-white/10 pt-8">
              <Link href="/blog" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-brand hover:text-brand">
                <ArrowLeft size={16} /> All articles
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-black transition-colors hover:bg-brand-bright">
                Let&apos;s talk <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="border-t border-white/10 bg-black py-16">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <p className="eyebrow mb-8">{"// KEEP READING"}</p>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {more.map((item) => <PostCard key={item._id || item.slug} post={item} compact />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
