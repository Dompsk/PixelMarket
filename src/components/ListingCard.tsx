"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

import type { Listing } from "@/lib/mock";

function useCountdown(endsAt?: string) {
  const [text, setText] = useState("");
  const [urgent, setUrgent] = useState(false);
  useEffect(() => {
    if (!endsAt) return;
    const tick = () => {
      const diff = new Date(endsAt).getTime() - Date.now();
      if (diff <= 0) { setText("ปิดแล้ว"); setUrgent(true); return; }
      const m = Math.floor(diff / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setText(`${m}m ${s}s`);
      setUrgent(diff < 1000 * 60 * 5);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [endsAt]);
  return { text, urgent };
}

const RARITY_CLASS: Record<string, string> = {
  Common: "rarity-Common",
  Rare: "rarity-Rare",
  Epic: "rarity-Epic",
  Legendary: "rarity-Legendary",
};

export default function ListingCard({ listing }: { listing: Listing }) {
  const isAuction = listing.type === "AUCTION";
  const price = isAuction ? listing.currentPrice ?? listing.startingPrice : listing.price;
  const { text, urgent } = useCountdown(listing.endsAt);

  return (
    <Link href={`/listing/${listing.id}`} className="card group flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3] bg-surface-2">
        <img src={listing.image} alt={listing.title} className="h-full w-full object-contain p-4 transition group-hover:scale-105" />
        <span className={`absolute left-2 top-2 rounded px-2 py-0.5 text-[10px] font-semibold uppercase ${RARITY_CLASS[listing.rarity]}`}>
          {listing.rarity}
        </span>
        <span className={`absolute right-2 top-2 rounded px-2 py-0.5 text-[10px] font-bold ${isAuction ? "bg-auction text-[#1A1630]" : "bg-buy-now text-white"}`}>
          {isAuction ? "ประมูล" : "ขายทันที"}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <h3 className="line-clamp-1 text-sm font-semibold">{listing.title}</h3>
        <div className="flex items-center justify-between">
          <span className={`text-sm font-bold ${isAuction ? "text-auction" : "text-buy-now"}`}>
            {price} {listing.currency}
          </span>
          {isAuction && <span className="text-xs text-muted">{listing.bids ?? 0} bid</span>}
        </div>
        {isAuction && listing.endsAt && (
          <p className={`countdown text-xs ${urgent ? "urgent" : "text-muted"}`}>⏱ {text}</p>
        )}
        {!isAuction && (
          <p className="text-xs text-muted">คงเหลือ {listing.quantity}</p>
        )}
      </div>
    </Link>
  );
}
