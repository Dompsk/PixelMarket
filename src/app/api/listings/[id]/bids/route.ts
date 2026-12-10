import { NextResponse } from "next/server";
import { BidSchema } from "@/lib/validators";
import { store } from "@/lib/store";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = store.getListing(id);
  if (!listing) return NextResponse.json({ error: "not found" }, { status: 404 });
  if (listing.type !== "AUCTION") return NextResponse.json({ error: "not auction" }, { status: 400 });
  if (listing.status !== "ACTIVE") return NextResponse.json({ error: "inactive" }, { status: 400 });

  const body = await req.json().catch(() => null);
  const parsed = BidSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const now = Date.now();
  if (listing.endsAt && new Date(listing.endsAt).getTime() <= now) {
    return NextResponse.json({ error: "expired" }, { status: 400 });
  }

  const current = listing.currentPrice ?? listing.startingPrice ?? 0;
  const minInc = listing.minIncrement ?? 1;
  if (parsed.data.amount < current + minInc) {
    return NextResponse.json({ error: "bid too low", minNext: current + minInc }, { status: 400 });
  }

  // anti-duplicate by requestId
  if (store.bids.some((b) => b.requestId === parsed.data.requestId)) {
    return NextResponse.json({ error: "duplicate request" }, { status: 409 });
  }

  store.addBid({ listingId: id, bidderId: "me", amount: parsed.data.amount, requestId: parsed.data.requestId, createdAt: new Date().toISOString() });
  listing.currentPrice = parsed.data.amount;
  listing.bids = (listing.bids ?? 0) + 1;
  return NextResponse.json({ ok: true, currentPrice: listing.currentPrice });
}
