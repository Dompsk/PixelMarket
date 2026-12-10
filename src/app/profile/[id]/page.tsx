export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-brand/20" />
          <div>
            <h1 className="text-xl font-bold">StarSeeker</h1>
            <p className="text-sm text-muted">Roblox: StarSeeker99 · เข้าร่วม ธ.ค. 2026</p>
            <p className="text-sm">Social Credit: 128 (Reliability 110 / Reputation 18)</p>
          </div>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-4">
          <h2 className="font-semibold mb-2">ประกาศปัจจุบัน</h2>
          <p className="text-sm text-muted">ดาบแสงดาว (ประมูล)</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <h2 className="font-semibold mb-2">รีวิวที่ผ่านเกณฑ์</h2>
          <p className="text-sm text-muted">"ส่งของเร็ว ติดต่อง่าย" ★★★★★</p>
        </div>
      </div>
    </div>
  );
}
