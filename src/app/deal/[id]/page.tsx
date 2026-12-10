export default async function DealDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">ดีล #{id}</h1>
      <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <div className="flex gap-2 flex-wrap">
          {["ยืนยัน (30 นาที)", "เริ่มดำเนินการ", "ผู้ขายส่งมอบแล้ว", "ยืนยันรับของ", "แจ้งปัญหา"].map((b) => (
            <button key={b} className="rounded-lg border border-border px-3 py-1.5 text-sm hover:border-brand">{b}</button>
          ))}
        </div>
        <div className="rounded-xl bg-background p-4">
          <p className="text-sm text-muted">สถานะ: AWAITING_BUYER_CONFIRMATION</p>
          <p className="text-sm text-muted"> batas waktu ยืนยัน: 30 นาที (ช่วง 30–35 นาทีหัก 1 คะแนน / เกิน 35 นาที forfeiture -10)</p>
        </div>
        <a href={`/chat/${id}`} className="inline-block rounded-lg bg-brand px-4 py-2 text-sm text-white">เปิดแชต</a>
      </div>
    </div>
  );
}
