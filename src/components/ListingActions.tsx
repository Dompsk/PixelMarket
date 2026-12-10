"use client";
import { useState } from "react";
import { api } from "@/lib/api";

export default function ListingActions({ listingId, type, currentPrice, minIncrement, buyNowPrice, currency }: any) {
  const [bid, setBid] = useState((currentPrice ?? 0) + (minIncrement ?? 1));
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function placeBid() {
    setLoading(true); setMsg("");
    try {
      const r = await api(`/api/listings/${listingId}/bids`, { method: "POST", body: JSON.stringify({ amount: bid, requestId: crypto.randomUUID() }) });
      setMsg(`เสนอราคาสำเร็จ: ${r.currentPrice}`);
    } catch (e: any) { setMsg(e.message); }
    setLoading(false);
  }

  return (
    <div className="flex flex-col gap-2">
      {type === "AUCTION" && (
        <>
          <div className="flex gap-2">
            <input type="number" value={bid} onChange={(e) => setBid(Number(e.target.value))} className="flex-1 rounded-lg border border-border bg-background px-3 py-2" />
            <button onClick={placeBid} disabled={loading} className="rounded-lg bg-auction px-4 py-2 font-semibold text-foreground disabled:opacity-50">
              เสนอราคา
            </button>
          </div>
          {buyNowPrice && (
            <button className="rounded-lg bg-buy-now px-4 py-2 font-semibold text-white">ซื้อทันที {buyNowPrice} {currency}</button>
          )}
        </>
      )}
      {type === "FIXED" && (
        <button className="rounded-lg bg-buy-now px-4 py-2 font-semibold text-white">ซื้อทันที</button>
      )}
      <button className="rounded-lg border border-border px-4 py-2">ทักแชต</button>
      {msg && <p className="text-sm text-muted">{msg}</p>}
    </div>
  );
}
