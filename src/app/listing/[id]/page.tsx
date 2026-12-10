import ListingActions from "@/components/ListingActions";

async function getListing(id: string) {
  try {
    const res = await fetch(`http://localhost:3000/api/listings/${id}`, { cache: "no-store" });
    if (!res.ok) throw new Error("not found");
    return res.json();
  } catch {
    return null;
  }
}

export default async function ListingDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = (await getListing(id)) ?? {
    id, title: "ไม่พบประกาศ", description: "", category: "", type: "FIXED", price: 0, currency: "Star Coins",
    quantity: 0, seller: { id: "x", name: "-", score: 0 }, image: "/item-common.svg", rarity: "Common", status: "ACTIVE", bids: 0,
  };
  const isAuction = listing.type === "AUCTION";
  const price = isAuction ? listing.currentPrice ?? listing.startingPrice : listing.price;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="aspect-square rounded-xl bg-background">
          <img src={listing.image} alt={listing.title} className="h-full w-full object-contain p-6" />
        </div>
      </div>
      <div className="space-y-4">
        <div>
          <p className="text-sm text-muted">{listing.category} · {listing.rarity}</p>
          <h1 className="text-2xl font-bold">{listing.title}</h1>
          <p className="mt-2 text-muted">{listing.description}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          {isAuction ? (
            <>
              <p className="text-sm text-muted">ราคาปัจจุบัน</p>
              <p className="text-3xl font-bold text-auction">{price} {listing.currency}</p>
              <p className="text-sm text-muted">ขั้นต่ำครั้งถัดไป: {(listing.currentPrice ?? 0) + (listing.minIncrement ?? 1)}</p>
              {listing.buyNowPrice && <p className="text-sm">ซื้อทันที: {listing.buyNowPrice}</p>}
              <p className="text-sm text-muted">ปิด: {listing.endsAt ? new Date(listing.endsAt).toLocaleString("th-TH") : "-"}</p>
              <p className="text-sm text-muted">{listing.bids} ครั้งเสนอราคา</p>
            </>
          ) : (
            <>
              <p className="text-sm text-muted">ราคา</p>
              <p className="text-3xl font-bold text-buy-now">{price} {listing.currency}</p>
              <p className="text-sm text-muted">คงเหลือ: {listing.quantity}</p>
            </>
          )}
        </div>
        <ListingActions listingId={listing.id} type={listing.type} currentPrice={listing.currentPrice ?? listing.startingPrice} minIncrement={listing.minIncrement} buyNowPrice={listing.buyNowPrice} currency={listing.currency} />
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="font-semibold">ผู้ขาย</p>
          <p className="text-sm">{listing.seller?.name} · Social Credit {listing.seller?.score}</p>
        </div>
      </div>
    </div>
  );
}
