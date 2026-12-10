import { MOCK_LISTINGS, CATEGORIES } from "@/lib/mock";
import ListingCard from "@/components/ListingCard";

export default function Home() {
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
          {MOCK_LISTINGS.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      </section>
    </div>
  );
}
