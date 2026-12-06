import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { findById, remove, update } from "@/lib/db";
import type { InquiryStatus } from "@/lib/types";

const statuses: InquiryStatus[] = ["new", "contacted", "won", "archived"];

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const body = (await request.json().catch(() => ({}))) as { status?: InquiryStatus };
  if (!body.status || !statuses.includes(body.status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }
  const doc = await update("inquiries", id, { status: body.status });
  if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ data: doc });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const existing = await findById("inquiries", id);
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });
  await remove("inquiries", id);
  return NextResponse.json({ ok: true });
}
