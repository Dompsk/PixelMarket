import Link from "next/link";
import { Listing } from "@/lib/mock";

const RARITY_COLOR: Record<Listing["rarity"], string> = {
  Common: "bg-gray-200 text-gray-700",
  Rare: "bg-blue-100 text-blue-700",
  Epic: "bg-purple-100 text-purple-700",
  Legendary: "bg-amber-100 text-amber-700",
};

export default function ListingCard({ listing }: { listing: Listing }) {
  const isAuction = listing.type === "AUCTION";
  const price = isAuction ? listing.currentPrice ?? listing.startingPrice! : listing.price;
  return (
    <Link
      href={`/listing/${listing.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border-2 border-[#211A36] bg-card shadow-[4px_4px_0_0_#5140B3] transition hover:-translate-y-0.5"
    >
      <div className="relative aspect-square bg-background">
        <img src={listing.image} alt={listing.title} className="h-full w-full object-contain p-4" />
        <span className={`absolute left-2 top-2 rounded px-2 py-0.5 text-xs font-medium ${RARITY_COLOR[listing.rarity]}`}>
          {listing.rarity}
        </span>
        <span className={`absolute right-2 top-2 rounded px-2 py-0.5 text-xs font-medium ${isAuction ? "bg-auction text-foreground" : "bg-buy-now text-white"}`}>
          {isAuction ? "ประมูล" : "ขายทันที"}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <h3 className="line-clamp-1 text-sm font-semibold">{listing.title}</h3>
        <div className="flex items-center justify-between">
          <span className={`text-sm font-bold ${isAuction ? "text-auction" : "text-buy-now"}`}>
            {price} {listing.currency}
          </span>
          {isAuction && <span className="text-xs text-muted">{listing.bids} bid</span>}
        </div>
        {isAuction && listing.endsAt && (
          <p className="text-xs text-muted">ปิด: {new Date(listing.endsAt).toLocaleTimeString("th-TH")}</p>
        )}
      </div>
    </Link>
  );
}
