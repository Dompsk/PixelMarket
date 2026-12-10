const deals = [
  { id: "d1", item: "ดาบแสงดาว", status: "AWAITING_BUYER_CONFIRMATION", buyer: "You", seller: "StarSeeker" },
  { id: "d2", item: "ชุดนักเวทเงา", status: "IN_PROGRESS", buyer: "You", seller: "NightMage" },
];

export default function DealsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">ดีลของฉัน</h1>
      <ul className="space-y-2">
        {deals.map((d) => (
          <li key={d.id} className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
            <div>
              <p className="font-semibold">{d.item}</p>
              <p className="text-sm text-muted">{d.buyer} ↔ {d.seller}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-brand/10 px-2 py-0.5 text-xs text-brand">{d.status}</span>
              <a href={`/deal/${d.id}`} className="text-sm text-brand">เปิด</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
