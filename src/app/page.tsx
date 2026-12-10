import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import { CATEGORIES } from "@/lib/mock";
import type { Listing } from "@/lib/mock";

async function getListings(): Promise<Listing[]> {
  try {
    const res = await fetch("http://localhost:3000/api/listings", { cache: "no-store" });
    if (!res.ok) throw new Error("fail");
    const data = await res.json();
    return data.items ?? [];
  } catch { return []; }
}

export default async function Home() {
  const listings = await getListings();
  const auctions = listings.filter((l: Listing) => l.type === "AUCTION");
  const fixed = listings.filter((l: Listing) => l.type === "FIXED");
  const endingSoon = [...auctions].sort((a: Listing, b: Listing) => new Date(a.endsAt ?? 0).getTime() - new Date(b.endsAt ?? 0).getTime()).slice(0, 4);

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl hero-brick p-5 sm:p-8 md:p-12">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-auction/10 blur-3xl" />
        <div className="relative grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <span className="chip">Anime Pixel Legends · Marketplace</span>
            <h1 className="font-display mt-4 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              ตลาดซื้อขายและประมูล<br />
              <span className="text-brand">ไอเทมพิกเซล</span><br />แห่งแสงดาว
            </h1>
            <p className="mt-4 max-w-xl text-muted">
              ค้นหา ประมูล หรือซื้อทันที ไอเทมหายากในโลก Anime Pixel Legends
              ติดต่อผู้ขายได้ทั้งในเว็บและช่องทางที่สะดวก พร้อมระบบ Social Credit และดีลที่โปร่งใส
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/market" className="btn btn-primary">ดูตลาดทั้งหมด</Link>
              <Link href="/sell" className="btn btn-ghost">ลงขายไอเทม</Link>
            </div>
            <div className="mt-8 flex gap-6 text-sm">
              <div><p className="font-display text-2xl text-brand">{listings.length}</p><p className="text-muted">ประกาศทั้งหมด</p></div>
              <div><p className="font-display text-2xl text-auction">{auctions.length}</p><p className="text-muted">กำลังประมูล</p></div>
              <div><p className="font-display text-2xl text-buy-now">{fixed.length}</p><p className="text-muted">ขายทันที</p></div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="hero-logo-card mx-auto w-fit p-6">
              <img src="/logo.svg" alt="Pixel Market" className="mx-auto h-36 w-36" />
              <p className="mt-3 text-center font-pixel text-[10px] text-muted">STAR GEM EMBLEM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-xl">หมวดหมู่ไอเทม</h2>
          <Link href="/market" className="text-sm text-brand hover:underline">ดูทั้งหมด →</Link>
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c, i) => (
            <button key={c} className={`chip ${i === 0 ? "active" : ""}`}>{c}</button>
          ))}
        </div>
      </section>

      {/* Ending soon auctions */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl">ประมูลใกล้ปิด</h2>
          <Link href="/auctions" className="text-sm text-brand hover:underline">ดูประมูลทั้งหมด →</Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {endingSoon.map((l: Listing) => <ListingCard key={l.id} listing={l} />)}
        </div>
        {endingSoon.length === 0 && <p className="text-muted">ยังไม่มีประมูล</p>}
      </section>

      {/* Latest */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl">รายการล่าสุด</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {listings.slice(0, 8).map((l: Listing) => <ListingCard key={l.id} listing={l} />)}
        </div>
      </section>
    </div>
  );
}
