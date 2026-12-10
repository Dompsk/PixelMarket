import { MOCK_LISTINGS } from "@/lib/mock";

export default function MyListingsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">ประกาศของฉัน</h1>
        <a href="/sell" className="rounded-lg bg-brand px-3 py-1.5 text-sm text-white">ลงประกาศใหม่</a>
      </div>
      <table className="w-full text-sm">
        <thead className="text-muted">
          <tr><th className="text-left">ชื่อ</th><th>ประเภท</th><th>ราคา</th><th>สถานะ</th><th></th></tr>
        </thead>
        <tbody>
          {MOCK_LISTINGS.map((l) => (
            <tr key={l.id} className="border-t border-border">
              <td className="py-2">{l.title}</td>
              <td className="text-center">{l.type === "AUCTION" ? "ประมูล" : "ขายทันที"}</td>
              <td className="text-center">{l.type === "AUCTION" ? l.currentPrice : l.price}</td>
              <td className="text-center">{l.status}</td>
              <td className="text-right"><button className="text-brand">แก้ไข</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
