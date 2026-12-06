import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/content";
import { update } from "@/lib/db";

export async function GET() {
  return NextResponse.json({ data: await getSettings() });
}

export async function PUT(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });

  const current = await getSettings();
  if (!current._id) return NextResponse.json({ error: "Settings unavailable" }, { status: 500 });
  const data = await update("settings", current._id, body as never);
  return NextResponse.json({ data });
}
