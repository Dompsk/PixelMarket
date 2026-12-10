export default function AdminListings() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">จัดการประกาศ</h1>
      <p className="text-sm text-muted">ซ่อน/คืนประกาศ, ตรวจสอบหลักฐาน, soft-delete พร้อมเหตุผล</p>
      <table className="w-full text-sm">
        <thead className="text-muted"><tr><th className="text-left">ID</th><th>ชื่อ</th><th>ผู้ขาย</th><th>สถานะ</th><th></th></tr></thead>
        <tbody>
          {[{ id: "1", title: "ดาบแสงดาว", seller: "StarSeeker", status: "ACTIVE" }].map((r) => (
            <tr key={r.id} className="border-t border-border">
              <td className="py-2">{r.id}</td><td>{r.title}</td><td>{r.seller}</td><td>{r.status}</td>
              <td className="text-right"><button className="text-alert">ซ่อน</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
