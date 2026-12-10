/* eslint-disable @typescript-eslint/no-explicit-any */

import { NextResponse } from "next/server";
import { store } from "@/lib/store";
import { canTransition } from "@/lib/deal";
import { CONFIG } from "@/lib/config";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deal = store.getDeal(id) as Record<string, any>;
  if (!deal) return NextResponse.json({ error: "not found" }, { status: 404 });
  const now = new Date();
  const deadline = deal.confirmationDeadline ? new Date(deal.confirmationDeadline) : null;
  let diffMin = 0;
  if (deadline) diffMin = (now.getTime() - deadline.getTime()) / 60000;

  if (diffMin > CONFIG.deal.lateGraceMinutes) {
    // forfeiture: ลงขายใหม่ + -10
    deal.status = "BUYER_FORFEITED";
    deal.closedAt = now.toISOString();
    deal.updatedAt = now.toISOString();
    const listing = store.getListing(deal.listingId);
    if (listing && CONFIG.deal.forfeitureReturnsListingToSeller) listing.status = "ACTIVE";
    store.addScoreEvent({ id: crypto.randomUUID(), userId: deal.buyerId, delta: CONFIG.deal.noConfirmPenalty, reasonCode: "BUYER_NO_CONFIRMATION", relatedDealId: id, dedupeKey: `${id}:BUYER_NO_CONFIRMATION`, createdAt: now.toISOString() });
    return NextResponse.json(deal);
  }

  if (!canTransition(deal.status, "CONTACTING")) return NextResponse.json({ error: "invalid transition" }, { status: 400 });

  deal.status = "CONTACTING";
  deal.buyerConfirmedAt = now.toISOString();
  deal.updatedAt = now.toISOString();
  if (diffMin > 0) {
    store.addScoreEvent({ id: crypto.randomUUID(), userId: deal.buyerId, delta: CONFIG.deal.latePenalty, reasonCode: "LATE_CONFIRMATION", relatedDealId: id, dedupeKey: `${id}:LATE_CONFIRMATION`, createdAt: now.toISOString() });
  }
  return NextResponse.json(deal);
}
