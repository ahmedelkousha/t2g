import type { MetadataRoute } from "next";
import { getPosts, getProjects, getServices } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  const [projects, posts, services] = await Promise.all([getProjects(), getPosts(), getServices()]);
  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    ...["about", "services", "projects", "blog", "contact"].map((route) => ({
      url: `${base}/${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...projects.map((item) => ({
      url: `${base}/projects/${item.slug}`,
      lastModified: new Date(item.updatedAt || item.createdAt || Date.now()),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...posts.map((item) => ({
      url: `${base}/blog/${item.slug}`,
      lastModified: new Date(item.updatedAt || item.createdAt || Date.now()),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...services.map((item) => ({
      url: `${base}/services/${item.slug}`,
      lastModified: new Date(item.updatedAt || item.createdAt || Date.now()),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
