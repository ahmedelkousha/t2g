import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getPosts, getProjects, getServices } from "@/lib/content";
import { create } from "@/lib/db";
import { slugify } from "@/lib/utils";
import type { CollectionName } from "@/lib/types";

const allowed: CollectionName[] = ["projects", "posts", "services"];

function parseCollection(value: string): CollectionName | null {
  return allowed.includes(value as CollectionName) ? (value as CollectionName) : null;
}

export async function GET(request: Request, { params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;
  const name = parseCollection(collection);
  if (!name) return NextResponse.json({ error: "Unknown collection" }, { status: 404 });

  const admin = await isAdmin();
  const showAll = admin && new URL(request.url).searchParams.get("all") === "1";
  const data =
    name === "projects"
      ? await getProjects()
      : name === "posts"
        ? await getPosts(!showAll)
        : await getServices();
  return NextResponse.json({ data });
}

export async function POST(request: Request, { params }: { params: Promise<{ collection: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { collection } = await params;
  const name = parseCollection(collection);
  if (!name) return NextResponse.json({ error: "Unknown collection" }, { status: 404 });

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });

  if (typeof body.title !== "string" || !body.title.trim()) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }
  if (name !== "services" && typeof body.slug !== "string" && typeof body.title === "string") {
    body.slug = slugify(body.title);
  }
  if ((name === "projects" || name === "posts") && !body.image) {
    body.image = `/art/${name === "projects" ? "project" : "blog"}-1.svg`;
  }
  if (name === "posts") {
    body.published = body.published !== false;
    body.readTime = (body.readTime as string) || "5 min read";
  }
  if (name === "projects") {
    body.order = Number(body.order) || 99;
    body.featured = Boolean(body.featured);
  }
  if (name === "services") {
    body.order = Number(body.order) || 99;
    body.slug = slugify(String(body.slug || body.title));
  }

  const doc = await create(name, body as never);
  return NextResponse.json({ data: doc }, { status: 201 });
}
