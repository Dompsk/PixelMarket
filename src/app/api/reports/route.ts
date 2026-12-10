import { NextResponse } from "next/server";
import { store } from "@/lib/store";

export async function GET() {
  return NextResponse.json({ items: store.reports });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const r = { id: crypto.randomUUID(), reporterId: body?.reporterId ?? "me", targetType: body?.targetType ?? "Listing", targetId: body?.targetId ?? "", reason: body?.reason ?? "", status: "OPEN", createdAt: new Date().toISOString() };
  store.reports.unshift(r);
  return NextResponse.json(r, { status: 201 });
}
