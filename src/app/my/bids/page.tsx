import { MOCK_LISTINGS } from "@/lib/mock";

export default function MyBidsPage() {
  const auctions = MOCK_LISTINGS.filter((l) => l.type === "AUCTION");
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">ประมูลของฉัน</h1>
      <ul className="space-y-2">
        {auctions.map((l) => (
          <li key={l.id} className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
            <div>
              <p className="font-semibold">{l.title}</p>
              <p className="text-sm text-muted">ราคาปัจจุบัน {l.currentPrice} · ปิด {l.endsAt ? new Date(l.endsAt).toLocaleString("th-TH") : "-"}</p>
            </div>
            <span className="text-auction font-bold">กำลังประมูล</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
