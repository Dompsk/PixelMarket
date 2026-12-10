/* eslint-disable @typescript-eslint/no-explicit-any */

import { NextResponse } from "next/server";
import { store } from "@/lib/store";
import { canTransition } from "@/lib/deal";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deal = store.getDeal(id) as Record<string, any>;
  if (!deal) return NextResponse.json({ error: "not found" }, { status: 404 });
  if (!canTransition(deal.status, "COMPLETED")) return NextResponse.json({ error: "invalid transition" }, { status: 400 });
  deal.status = "COMPLETED";
  deal.buyerCompletedAt = new Date().toISOString();
  deal.closedAt = new Date().toISOString();
  deal.updatedAt = new Date().toISOString();
  return NextResponse.json(deal);
}
