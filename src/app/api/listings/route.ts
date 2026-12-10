import { NextResponse } from "next/server";
import { CreateListingSchema } from "@/lib/validators";
import { store } from "@/lib/store";

export async function GET() {
  return NextResponse.json({ items: store.listings });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = CreateListingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const data = parsed.data;
  const listing = {
    id: crypto.randomUUID(),
    title: data.title,
    description: data.description,
    category: data.category,
    type: data.type,
    price: data.price,
    currency: data.currencyLabel,
    startingPrice: data.startingPrice,
    currentPrice: data.startingPrice,
    buyNowPrice: data.buyNowPrice,
    minIncrement: data.minIncrement,
    endsAt: data.endsAt,
    quantity: data.quantity,
    seller: { id: "me", name: "You", score: 100 },
    image: "/item-common.svg",
    rarity: "Common" as const,
    status: "ACTIVE" as const,
    bids: 0,
  };
  store.addListing(listing as never);
  return NextResponse.json(listing, { status: 201 });
}
