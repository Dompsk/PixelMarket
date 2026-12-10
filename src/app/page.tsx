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
  const featured = listings.filter((l: Listing) => l.rarity === "Legendary" || l.rarity === "Epic").slice(0, 4);

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl hero-brick p-5 sm:p-8 md:p-12">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-auction/10 blur-3xl" />
        <div className="relative grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <span className="chip">Anime Pixel Legends</span>
            <h1 className="font-display mt-4 text-[1.45rem] font-bold leading-[1.22] sm:text-4xl lg:text-[2.6rem]">
              <span className="block whitespace-nowrap">ตลาดซื้อขายและประมูล</span>
              <span className="block whitespace-nowrap text-brand">ไอเทมพิกเซล</span>
              <span className="block whitespace-nowrap">แห่งแสงดาว</span>
            </h1>
            <p className="mt-4 max-w-xl text-muted">
              ค้นหา ประมูล หรือซื้อทันที ไอเทมหายากในโลก Anime Pixel Legends
              ติดต่อผู้ขายได้ทั้งในเว็บและช่องทางที่สะดวก พร้อมระบบ Social Credit และดีลที่โปร่งใส
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/market" className="btn btn-primary">ดูตลาดทั้งหมด</Link>
              <Link href="/sell" className="btn btn-ghost">ลงขายไอเทม</Link>
            </div>
            <div className="mt-6 flex gap-6 text-xs">
              <div><p className="font-display text-xl text-brand">{listings.length}</p><p className="text-muted">ประกาศทั้งหมด</p></div>
              <div><p className="font-display text-xl text-auction">{auctions.length}</p><p className="text-muted">กำลังประมูล</p></div>
              <div><p className="font-display text-xl text-buy-now">{fixed.length}</p><p className="text-muted">ขายทันที</p></div>
            </div>
          </div>
          <div className="hidden justify-center md:flex">
            <div className="gem-pedestal w-fit overflow-hidden text-center">
              <div className="px-6 pb-3 pt-5">
                <img src="/logo.svg" alt="Pixel Market" className="mx-auto h-32 w-32" />
                <p className="font-pixel mt-3 text-[10px] text-[#FFD98A]">PIXEL MARKET</p>
                <p className="mt-1 text-xs text-muted">ตลาดนักสะสมแห่งแสงดาว</p>
              </div>
              <div className="gem-pedestal-base" />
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

      {/* Featured */}
      {featured.length > 0 && (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl">รายการแนะนำ</h2>
            <Link href="/market" className="text-sm text-brand hover:underline">ดูทั้งหมด →</Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {featured.map((l: Listing) => <ListingCard key={l.id} listing={l} />)}
          </div>
        </section>
      )}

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
        {listings.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="font-semibold">ยังไม่มีประกาศในตลาด</p>
            <p className="mt-1 text-sm text-muted">มาเป็นผู้ขายรายแรกของตลาดนี้กัน</p>
            <Link href="/sell" className="btn btn-primary mt-4">ลงขายไอเทม</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {listings.slice(0, 8).map((l: Listing) => <ListingCard key={l.id} listing={l} />)}
          </div>
        )}
      </section>
    </div>
  );
}
