export default function ScoreEventsPage() {
  const events = [
    { id: "e1", delta: -1, reason: "LATE_CONFIRMATION", date: "2026-12-09" },
    { id: "e2", delta: +5, reason: "REVIEW_RECEIVED", date: "2026-12-08" },
  ];
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">ประวัติ Social Credit</h1>
      <p className="text-sm text-muted">ยอดปัจจุบัน: 128 (Reliability 110 / Reputation 18)</p>
      <ul className="space-y-2">
        {events.map((e) => (
          <li key={e.id} className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
            <div>
              <p className="text-sm font-semibold">{e.reason}</p>
              <p className="text-xs text-muted">{e.date}</p>
            </div>
            <span className={e.delta >= 0 ? "text-buy-now font-bold" : "text-alert font-bold"}>{e.delta >= 0 ? "+" : ""}{e.delta}</span>
          </li>
        ))}
      </ul>
      <button className="rounded-lg border border-border px-3 py-1.5 text-sm">ยื่นอุทธรณ์</button>
    </div>
  );
}
