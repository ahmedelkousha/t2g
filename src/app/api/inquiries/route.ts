import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { create, list } from "@/lib/db";
import type { Inquiry } from "@/lib/types";

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Partial<Inquiry> | null;
  if (!body) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const message = String(body.message || "").trim();
  if (!name || name.length < 2) return NextResponse.json({ error: "Please enter your name" }, { status: 400 });
  if (!isEmail(email)) return NextResponse.json({ error: "Please enter a valid email" }, { status: 400 });
  if (message.length < 10) return NextResponse.json({ error: "Tell us a little more about your project" }, { status: 400 });

  const inquiry = await create("inquiries", {
    name,
    email,
    message,
    company: String(body.company || "").trim(),
    service: String(body.service || "").trim(),
    budget: String(body.budget || "").trim(),
    status: "new",
  });

  return NextResponse.json({ ok: true, data: inquiry }, { status: 201 });
}

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ data: await list("inquiries") });
}
