export default function AdminDashboard() {
  const stats = [
    { label: "ประกาศทั้งหมด", value: "1,248" },
    { label: "ประมูลกำลังดำเนิน", value: "86" },
    { label: "รายงานค้าง", value: "12" },
    { label: "ผู้ใช้ระงับ", value: "3" },
  ];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin Console</h1>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-4">
            <p className="text-sm text-muted">{s.label}</p>
            <p className="text-2xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>
      <nav className="flex flex-wrap gap-2">
        {["reports", "listings", "users", "settings", "audit"].map((s) => (
          <a key={s} href={`/admin/${s}`} className="rounded-lg border border-border px-3 py-1.5 text-sm hover:border-brand">{s}</a>
        ))}
      </nav>
    </div>
  );
}
