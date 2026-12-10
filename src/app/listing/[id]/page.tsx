import { MOCK_LISTINGS } from "@/lib/mock";
import Image from "next/image";

export default async function ListingDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = MOCK_LISTINGS.find((l) => l.id === id) ?? MOCK_LISTINGS[0];
  const isAuction = listing.type === "AUCTION";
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
              <p className="text-3xl font-bold text-auction">{listing.currentPrice} {listing.currency}</p>
              <p className="text-sm text-muted">ขั้นต่ำครั้งถัดไป: {(listing.currentPrice ?? 0) + (listing.minIncrement ?? 1)}</p>
              {listing.buyNowPrice && <p className="text-sm">ซื้อทันที: {listing.buyNowPrice}</p>}
              <p className="text-sm text-muted">ปิด: {listing.endsAt ? new Date(listing.endsAt).toLocaleString("th-TH") : "-"}</p>
              <p className="text-sm text-muted">{listing.bids} ครั้งเสนอราคา</p>
            </>
          ) : (
            <>
              <p className="text-sm text-muted">ราคา</p>
              <p className="text-3xl font-bold text-buy-now">{listing.price} {listing.currency}</p>
              <p className="text-sm text-muted">คงเหลือ: {listing.quantity}</p>
            </>
          )}
        </div>
        <div className="flex gap-2">
          {isAuction ? (
            <button className="flex-1 rounded-xl bg-auction py-3 font-semibold text-foreground">เสนอราคา</button>
          ) : (
            <button className="flex-1 rounded-xl bg-buy-now py-3 font-semibold text-white">ซื้อทันที</button>
          )}
          {listing.buyNowPrice && isAuction && (
            <button className="flex-1 rounded-xl bg-buy-now py-3 font-semibold text-white">ซื้อทันที {listing.buyNowPrice}</button>
          )}
          <button className="rounded-xl border border-border px-4 py-3">ทักแชต</button>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="font-semibold">ผู้ขาย</p>
          <p className="text-sm">{listing.seller.name} · Social Credit {listing.seller.score}</p>
        </div>
      </div>
    </div>
  );
}
