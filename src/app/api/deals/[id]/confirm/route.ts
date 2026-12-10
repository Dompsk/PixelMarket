import { NextResponse } from "next/server";
import { store } from "@/lib/store";
import { canTransition } from "@/lib/deal";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deal = store.getDeal(id);
  if (!deal) return NextResponse.json({ error: "not found" }, { status: 404 });
  if (!canTransition(deal.status, "CONTACTING")) return NextResponse.json({ error: "invalid transition" }, { status: 400 });
  const now = new Date();
  const deadline = deal.confirmationDeadline ? new Date(deal.confirmationDeadline) : null;
  let penalty = 0;
  if (deadline && now.getTime() > deadline.getTime()) {
    const diffMin = (now.getTime() - deadline.getTime()) / 60000;
    if (diffMin <= 5) { penalty = -1; }
    else { /* forfeiture handled separately */ }
  }
  deal.status = "CONTACTING";
  deal.buyerConfirmedAt = now.toISOString();
  deal.updatedAt = now.toISOString();
  if (penalty) {
    store.addScoreEvent({ id: crypto.randomUUID(), userId: deal.buyerId, delta: penalty, reasonCode: "LATE_CONFIRMATION", relatedDealId: id, dedupeKey: `${id}:LATE_CONFIRMATION`, createdAt: now.toISOString() });
  }
  return NextResponse.json(deal);
}
