export default function AdminUsers() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">จัดการผู้ใช้</h1>
      <p className="text-sm text-muted">เตือน/จำกัด/ระงับบัญชี พร้อม audit log</p>
      <table className="w-full text-sm">
        <thead className="text-muted"><tr><th className="text-left">ผู้ใช้</th><th>คะแนน</th><th>สถานะ</th><th></th></tr></thead>
        <tbody>
          {[{ name: "StarSeeker", score: 128, status: "ACTIVE" }, { name: "NightMage", score: 95, status: "ACTIVE" }].map((u) => (
            <tr key={u.name} className="border-t border-border">
              <td className="py-2">{u.name}</td><td>{u.score}</td><td>{u.status}</td>
              <td className="text-right"><button className="text-alert">ระงับ</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
