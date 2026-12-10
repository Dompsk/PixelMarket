import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import { CATEGORIES } from "@/lib/mock";
import type { Listing } from "@/lib/mock";

function RulesPanel() {
  const flags = [
    {
      label: "ไม่ถือเงินแทน",
      from: "#FFC46B",
      to: "#E8872D",
      iconColor: "#221105",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l7 2v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V5l7-2z" />
          <path d="M9.5 12l2 2 3.5-4" />
        </svg>
      ),
    },
    {
      label: "ยืนยันใน 30 นาที",
      from: "#A594FF",
      to: "#6653C8",
      iconColor: "#FFF7E6",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v4l3 2" />
        </svg>
      ),
    },
    {
      label: "เจอโกงกดรายงาน",
      from: "#5FD9A8",
      to: "#2D9B78",
      iconColor: "#06231A",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 21V4" />
          <path d="M5 4h12l-2.5 4L17 12H5" />
        </svg>
      ),
    },
  ];
  return (
    <div className="gem-pedestal p-3">
      <div className="flex items-baseline justify-between px-1">
        <p className="text-xs font-bold text-[#FFD98A]">กฎตลาด</p>
        <span className="font-pixel text-[8px] text-muted">RULES</span>
      </div>
      <div className="relative mx-1 mt-2 h-1.5 rounded-sm bg-[linear-gradient(90deg,#9F4F22,#FFB347,#9F4F22)]">
        <span className="absolute -left-1 -top-[3px] h-3 w-3 rounded-[2px] bg-[#FFD98A]" />
        <span className="absolute -right-1 -top-[3px] h-3 w-3 rounded-[2px] bg-[#FFD98A]" />
      </div>
      <div className="mt-1 flex justify-between px-1">
        {flags.map((f) => (
          <div key={f.label} className="flex w-[4.5rem] flex-col items-center">
            <div
              className="flex h-[4.25rem] w-12 items-start justify-center pt-2"
              style={{ background: `linear-gradient(180deg, ${f.from}, ${f.to})`, color: f.iconColor, clipPath: "polygon(0 0, 100% 0, 100% 72%, 50% 100%, 0 72%)" }}
            >
              {f.icon}
            </div>
            <p className="mt-1 w-[4.5rem] text-center text-[10px] leading-tight text-muted">{f.label}</p>
          </div>
        ))}
      </div>
      <ul className="mt-2 space-y-1 border-t border-white/10 px-1 pt-2 text-[11px] leading-snug text-muted">
        <li>• เว็บไม่รับเงิน ไม่ประกันส่งมอบ</li>
        <li>• ยืนยันใน 30 นาที · ช้า −1 / เกิน 35 นาที −10</li>
        <li>• ห้ามเสนอราคาของตัวเอง</li>
      </ul>
    </div>
  );
}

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
  const auctions = listings.filter((l: Listing) => l.type === "AUCTION");
  const fixed = listingsAll.filter((l: Listing) => l.type === "FIXED");
  const endingSoon = [...auctions].sort((a: Listing, b: Listing) => new Date(a.endsAt ?? 0).getTime() - new Date(b.endsAt ?? 0).getTime()).slice(0, 4);
  const featured = listings.filter((l: Listing) => l.rarity === "Legendary" || l.rarity === "Epic").slice(0, 4);
  const highlights = [...endingSoon, ...featured].filter((l, i, arr) => arr.findIndex((x) => x.id === l.id) === i).slice(0, 4);
  const catHref = (c: string) => (c === "ทั้งหมด" ? "/" : `/?category=${encodeURIComponent(c)}`);

  return (
    <div className="space-y-5">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl hero-brick p-5 sm:p-7 md:p-8">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-auction/10 blur-3xl" />
        <div className="relative grid gap-6 md:grid-cols-[1fr_268px] md:items-start">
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
            <div className="ml-auto w-64">
              <div className="flex items-center justify-end gap-2.5">
                <img src="/logo.svg" alt="Pixel Market" className="h-12 w-12" />
                <p className="font-pixel text-[10px] leading-relaxed text-[#FFD98A]">PIXEL MARKET</p>
              </div>
              <div className="mt-3">
                <RulesPanel />
              </div>
              <nav aria-label="หมวดหมู่ไอเทม" className="mt-2 flex gap-1 overflow-x-auto pb-1">
                {["ทั้งหมด", ...CATEGORIES].map((c) => (
                  <Link key={c} href={catHref(c)} aria-current={activeCategory === c ? "true" : undefined} className={`chip chip-sm whitespace-nowrap ${activeCategory === c ? "active" : ""}`}>
                    {c}
                  </Link>
                ))}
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

      {/* Rules (mobile/tablet; desktop uses the hero side panel) */}
      <div className="md:hidden">
        <RulesPanel />
      </div>

      {/* Highlights: one row — ending soonest + featured */}
      {highlights.length > 0 && (
        <section aria-label="ไฮไลต์ตอนนี้">
          <div className="mb-2.5 flex items-center justify-between">
            <h2 className="font-display text-lg">ไฮไลต์ตอนนี้</h2>
            <span className="text-xs text-muted">ประมูลใกล้ปิด + น่าสนใจ</span>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((l: Listing) => {
              const isA = l.type === "AUCTION";
              const p = isA ? l.currentPrice ?? l.startingPrice : l.price;
              return (
                <Link key={l.id} href={`/listing/${l.id}`} className="card flex items-center gap-2.5 p-2.5">
                  <img src={l.image} alt="" loading="lazy" className="h-11 w-11 shrink-0 object-contain" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold leading-snug">{l.title}</p>
                    <p className="truncate text-xs text-muted">
                      <span className={`font-bold ${isA ? "text-auction" : "text-buy-now"}`}>{p} {l.currency}</span>
                      {" · "}
                      {isA ? `${l.bids ?? 0} bid` : "ขายทันที"}
                    </p>
                  </div>
                  <span className={`shrink-0 rounded px-1.5 py-px text-[9px] font-bold ${isA ? "bg-auction text-[#1A1630]" : "bg-buy-now text-white"}`}>
                    {isA ? "ประมูล" : "ขายทันที"}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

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
