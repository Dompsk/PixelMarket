/* eslint-disable @typescript-eslint/no-explicit-any */

async function getEvents() {
  try {
    const res = await fetch("http://localhost:3000/api/me/score-events", { cache: "no-store" });
    if (!res.ok) throw new Error("fail");
    const data = await res.json();
    return data.items ?? [];
  } catch { return []; }
}

export default async function ScoreEventsPage() {
  const events = await getEvents();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">ประวัติ Social Credit</h1>
      <p className="text-sm text-muted">ยอดปัจจุบัน: 128 (Reliability 110 / Reputation 18)</p>
      <ul className="space-y-2">
        {events.map((e: any) => (
          <li key={e.id} className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
            <div>
              <p className="text-sm font-semibold">{e.reasonCode}</p>
              <p className="text-xs text-muted">{e.createdAt ? new Date(e.createdAt).toLocaleString("th-TH") : "-"}</p>
            </div>
            <span className={e.delta >= 0 ? "text-buy-now font-bold" : "text-alert font-bold"}>{e.delta >= 0 ? "+" : ""}{e.delta}</span>
          </li>
        ))}
      </ul>
      <button className="rounded-lg border border-border px-3 py-1.5 text-sm">ยื่นอุทธรณ์</button>
    </div>
  );
}
