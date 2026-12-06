import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { findById, remove, update } from "@/lib/db";
import type { CollectionName } from "@/lib/types";

const allowed: CollectionName[] = ["projects", "posts", "services"];

type Ctx = { params: Promise<{ collection: string; id: string }> };

async function resolve(ctx: Ctx) {
  const { collection, id } = await ctx.params;
  if (!allowed.includes(collection as CollectionName)) return null;
  return { name: collection as CollectionName, id };
}

export async function GET(_request: Request, ctx: Ctx) {
  const target = await resolve(ctx);
  if (!target) return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  const doc = await findById(target.name, target.id);
  if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ data: doc });
}

export async function PUT(request: Request, ctx: Ctx) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const target = await resolve(ctx);
  if (!target) return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  const doc = await update(target.name, target.id, body as never);
  if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ data: doc });
}

export async function DELETE(_request: Request, ctx: Ctx) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const target = await resolve(ctx);
  if (!target) return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  const deleted = await remove(target.name, target.id);
  if (!deleted) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
