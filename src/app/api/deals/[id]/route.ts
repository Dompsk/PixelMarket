/* eslint-disable @typescript-eslint/no-explicit-any */

import { NextResponse } from "next/server";
import { store } from "@/lib/store";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deal = store.getDeal(id) as Record<string, any>;
  if (!deal) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json(deal);
}
