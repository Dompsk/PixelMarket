export default function AdminReports() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">คิวรายงาน</h1>
      <table className="w-full text-sm">
        <thead className="text-muted"><tr><th className="text-left">ID</th><th>ประเภท</th><th>เป้าหมาย</th><th>สถานะ</th><th></th></tr></thead>
        <tbody>
          {[{ id: "r1", type: "Listing", target: "ประกาศ #4", status: "OPEN" }, { id: "r2", type: "User", target: "user X", status: "OPEN" }].map((r) => (
            <tr key={r.id} className="border-t border-border">
              <td className="py-2">{r.id}</td><td>{r.type}</td><td>{r.target}</td><td>{r.status}</td>
              <td className="text-right"><button className="text-brand">ตรวจ</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
