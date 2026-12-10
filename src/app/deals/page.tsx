/* eslint-disable @typescript-eslint/no-explicit-any */

async function getDeals() {
  try {
    const res = await fetch("http://localhost:3000/api/deals", { cache: "no-store" });
    if (!res.ok) throw new Error("fail");
    const data = await res.json();
    return data.items ?? [];
  } catch { return []; }
}

export default async function DealsPage() {
  const deals = await getDeals();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">ดีลของฉัน</h1>
      <ul className="space-y-2">
        {deals.map((d: any) => (
          <li key={d.id} className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
            <div>
              <p className="font-semibold">ดีล #{d.id.slice(0, 8)}</p>
              <p className="text-sm text-muted">{d.buyerId} ↔ {d.sellerId} · {d.agreedPrice}</p>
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
