export default function AdminSettings() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">ตั้งค่าระบบ</h1>
      <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
        <label className="block text-sm">ขั้นต่ำ bid increment <input className="mt-1 w-full rounded border border-border bg-background px-3 py-2" defaultValue={1} /></label>
        <label className="block text-sm">เวลาปิดประมูล default
          <select className="mt-1 w-full rounded border border-border bg-background px-3 py-2"><option>30 นาที</option></select>
        </label>
        <label className="block text-sm">Anti-sniping (วินาที) <input className="mt-1 w-full rounded border border-border bg-background px-3 py-2" defaultValue={30} /></label>
        <button className="rounded-lg bg-brand px-4 py-2 text-sm text-white">บันทึก</button>
      </div>
    </div>
  );
}
