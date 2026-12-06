import { create, findBySlug, findOne, list } from "./db";
import { seedPosts, seedProjects, seedServices, seedSettings } from "./seed";
import type { Post, Project, Service, SiteSettings } from "./types";

let seedPromise: Promise<void> | null = null;

/** Populates a fresh MongoDB database with starter content on first read. */
function seedIfEmpty(): Promise<void> {
  if (!seedPromise) {
    seedPromise = (async () => {
      const collections = [
        ["projects", seedProjects],
        ["posts", seedPosts],
        ["services", seedServices],
      ] as const;
      await Promise.all(
        collections.map(async ([name, docs]) => {
          if ((await list(name)).length === 0) {
            await Promise.all(docs.map((doc) => create(name, doc as never)));
          }
        }),
      );
    })().catch((error) => {
      seedPromise = null;
      throw error;
    });
  }
  return seedPromise;
}

export async function getSettings(): Promise<SiteSettings> {
  const existing = await findOne("settings");
  if (existing) return existing;
  return create("settings", seedSettings);
}

export async function getProjects(featuredOnly = false): Promise<Project[]> {
  await seedIfEmpty();
  const projects = await list("projects");
  return featuredOnly ? projects.filter((project) => project.featured) : projects;
}

export async function getProject(slug: string): Promise<Project | null> {
  await seedIfEmpty();
  return findBySlug("projects", slug);
}

export async function getPosts(publishedOnly = true): Promise<Post[]> {
  await seedIfEmpty();
  const posts = await list("posts");
  return publishedOnly ? posts.filter((post) => post.published) : posts;
}

export async function getPost(slug: string): Promise<Post | null> {
  await seedIfEmpty();
  return findBySlug("posts", slug);
}

export async function getServices(): Promise<Service[]> {
  await seedIfEmpty();
  return list("services");
}

export async function getService(slug: string): Promise<Service | null> {
  await seedIfEmpty();
  return findBySlug("services", slug);
}
