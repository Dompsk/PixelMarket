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

export default async function Home({ searchParams }: { searchParams?: Promise<{ category?: string }> }) {
  const sp = searchParams ? await searchParams : {};
  const activeCategory = sp.category && CATEGORIES.includes(sp.category) ? sp.category : "ทั้งหมด";
  const listingsAll = await getListings();
  const listings = activeCategory === "ทั้งหมด" ? listingsAll : listingsAll.filter((l: Listing) => l.category === activeCategory);
  const countFor = (c: string) => listingsAll.filter((l: Listing) => l.category === c).length;
  const auctions = listings.filter((l: Listing) => l.type === "AUCTION");
  const fixed = listingsAll.filter((l: Listing) => l.type === "FIXED");
  const endingSoon = [...auctions].sort((a: Listing, b: Listing) => new Date(a.endsAt ?? 0).getTime() - new Date(b.endsAt ?? 0).getTime()).slice(0, 4);
  const featured = listings.filter((l: Listing) => l.rarity === "Legendary" || l.rarity === "Epic").slice(0, 4);
  const catHref = (c: string) => (c === "ทั้งหมด" ? "/" : `/?category=${encodeURIComponent(c)}`);

  return (
    <div className="space-y-5">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl hero-brick p-5 sm:p-7 md:p-8">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-auction/10 blur-3xl" />
        <div className="relative grid gap-6 md:grid-cols-[1fr_240px] md:items-start">
          <div>
            <div className="flex items-center gap-3">
              <img src="/logo.svg" alt="Pixel Market" className="h-9 w-9 md:hidden" />
              <span className="chip">Anime Pixel Legends</span>
            </div>
            <h1 className="font-display mt-3 text-[1.45rem] font-bold leading-[1.22] sm:text-4xl lg:text-[2.6rem]">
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
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
              <span><b className="font-display text-base font-bold text-brand">{listingsAll.length}</b> ประกาศทั้งหมด</span>
              <span aria-hidden="true" className="text-border">|</span>
              <span><b className="font-display text-base font-bold text-auction">{listingsAll.filter((l: Listing) => l.type === "AUCTION").length}</b> กำลังประมูล</span>
              <span aria-hidden="true" className="text-border">|</span>
              <span><b className="font-display text-base font-bold text-buy-now">{fixed.length}</b> ขายทันที</span>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-auto w-56">
              <div className="flex items-center justify-end gap-2.5">
                <img src="/logo.svg" alt="Pixel Market" className="h-12 w-12" />
                <p className="font-pixel text-[10px] leading-relaxed text-[#FFD98A]">PIXEL MARKET</p>
              </div>
              <nav aria-label="หมวดหมู่ไอเทม" className="gem-pedestal mt-3 p-2.5">
                <p className="px-1 pb-1.5 text-[11px] font-semibold text-[#FFD98A]">หมวดหมู่ไอเทม</p>
                <ul className="space-y-0.5 text-sm">
                  {["ทั้งหมด", ...CATEGORIES].map((c) => (
                    <li key={c}>
                      <Link
                        href={catHref(c)}
                        aria-current={activeCategory === c ? "true" : undefined}
                        className={`flex items-center justify-between rounded px-2 py-1.5 transition hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-brand-2 ${activeCategory === c ? "bg-brand/25 font-semibold text-white" : "text-muted hover:text-foreground"}`}
                      >
                        <span>{c}</span>
                        <span className="text-xs opacity-80">{c === "ทั้งหมด" ? listingsAll.length : countFor(c)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </section>

      {/* Categories (mobile/tablet strip; desktop uses the hero side nav) */}
      <nav aria-label="หมวดหมู่ไอเทม" className="flex gap-1.5 overflow-x-auto pb-1 md:hidden">
        {["ทั้งหมด", ...CATEGORIES].map((c) => (
          <Link key={c} href={catHref(c)} aria-current={activeCategory === c ? "true" : undefined} className={`chip whitespace-nowrap text-xs ${activeCategory === c ? "active" : ""}`}>
            {c}
          </Link>
        ))}
      </nav>

      {/* Featured */}
      {featured.length > 0 && (
        <section>
          <div className="mb-2.5 flex items-center justify-between">
            <h2 className="font-display text-lg">รายการแนะนำ</h2>
            <Link href="/market" className="text-sm text-brand hover:underline">ดูทั้งหมด →</Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {featured.map((l: Listing) => <ListingCard key={l.id} listing={l} />)}
          </div>
        </section>
      )}

      {/* Ending soon auctions */}
      <section>
        <div className="mb-2.5 flex items-center justify-between">
          <h2 className="font-display text-lg">ประมูลใกล้ปิด</h2>
          <Link href="/auctions" className="text-sm text-brand hover:underline">ดูประมูลทั้งหมด →</Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {endingSoon.map((l: Listing) => <ListingCard key={l.id} listing={l} />)}
        </div>
        {endingSoon.length === 0 && <p className="text-muted">ยังไม่มีประมูล</p>}
      </section>

      {/* Latest */}
      <section>
        <div className="mb-2.5 flex items-center justify-between">
          <h2 className="font-display text-lg">รายการล่าสุด</h2>
        </div>
        {listings.length === 0 ? (
          <div className="card p-6 text-center">
            {listingsAll.length > 0 ? (
              <>
                <p className="font-semibold">ยังไม่มีประกาศในหมวด {activeCategory}</p>
                <p className="mt-1 text-sm text-muted">ลองดูหมวดอื่น หรือลงขายไอเทมหมวดนี้ก่อนใคร</p>
                <Link href="/" className="btn btn-ghost mt-4">ดูทุกหมวด</Link>
              </>
            ) : (
              <>
                <p className="font-semibold">ยังไม่มีประกาศในตลาด</p>
                <p className="mt-1 text-sm text-muted">มาเป็นผู้ขายรายแรกของตลาดนี้กัน</p>
                <Link href="/sell" className="btn btn-primary mt-4">ลงขายไอเทม</Link>
              </>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {listings.slice(0, 8).map((l: Listing) => <ListingCard key={l.id} listing={l} />)}
          </div>
        )}
      </section>
    </div>
  );
}
