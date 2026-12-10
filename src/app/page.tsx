import { CATEGORIES } from "@/lib/mock";
import ListingCard from "@/components/ListingCard";

type Listing = {
  id: string; title: string; description: string; category: string; type: "FIXED"|"AUCTION";
  price: number; currency: string; currentPrice?: number; startingPrice?: number; buyNowPrice?: number;
  minIncrement?: number; endsAt?: string; quantity: number; seller: { id: string; name: string; score: number };
  image: string; rarity: "Common"|"Rare"|"Epic"|"Legendary"; status: string; bids: number;
};

async function getListings(): Promise<Listing[]> {
  try {
    const res = await fetch("http://localhost:3000/api/listings", { cache: "no-store" });
    if (!res.ok) throw new Error("fail");
    const data = await res.json();
    return data.items ?? [];
  } catch {
    return [];
  }
}

export default async function Home() {
  const listings = await getListings();
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border-2 border-[#211A36] bg-card p-6 shadow-[4px_4px_0_0_#5140B3]">
        <h1 className="font-pixel text-lg text-brand">PIXEL MARKET</h1>
        <p className="mt-2 text-2xl font-bold">ตลาดนักสะสมแห่งแสงดาว</p>
        <p className="mt-1 text-muted">ค้นหา ซื้อ หรือประมูลไอเทมในเกม Anime Pixel Legends</p>
        <div className="mt-4 flex gap-2 overflow-x-auto">
          {CATEGORIES.map((c) => (
            <button key={c} className="whitespace-nowrap rounded-full border border-border px-3 py-1.5 text-sm hover:border-brand hover:text-brand">
              {c}
            </button>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">รายการล่าสุด</h2>
          <div className="flex gap-2 text-sm">
            <button className="rounded-lg border border-border px-3 py-1">ทั้งหมด</button>
            <button className="rounded-lg border border-border px-3 py-1">ขายทันที</button>
            <button className="rounded-lg border border-border px-3 py-1">ประมูล</button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {listings.map((l) => (
            <ListingCard key={l.id} listing={l as any} />
          ))}
        </div>
      </section>
    </div>
  );
}
