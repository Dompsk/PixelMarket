import { NextResponse } from "next/server";
import { store } from "@/lib/store";

export async function GET() {
  return NextResponse.json({ items: store.deals });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const deal = {
    id: crypto.randomUUID(),
    listingId: body?.listingId ?? "1",
    buyerId: "me",
    sellerId: body?.sellerId ?? "u1",
    source: body?.source ?? "FIXED",
    agreedPrice: body?.agreedPrice ?? 0,
    status: "AWAITING_BUYER_CONFIRMATION",
    confirmationDeadline: new Date(Date.now() + 1000 * 60 * 30).toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  store.addDeal(deal);
  return NextResponse.json(deal, { status: 201 });
}
