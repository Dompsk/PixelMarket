import { NextResponse } from "next/server";
import { store } from "@/lib/store";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = store.getListing(id);
  if (!listing) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json(listing);
}
