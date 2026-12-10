/* eslint-disable @typescript-eslint/no-explicit-any */

async function getReports() {
  try {
    const res = await fetch("http://localhost:3000/api/reports", { cache: "no-store" });
    if (!res.ok) throw new Error("fail");
    const data = await res.json();
    return data.items ?? [];
  } catch { return []; }
}

export default async function AdminReports() {
  const reports = await getReports();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">คิวรายงาน</h1>
      <table className="w-full text-sm">
        <thead className="text-muted"><tr><th className="text-left">ID</th><th>ประเภท</th><th>เป้าหมาย</th><th>เหตุผล</th><th>สถานะ</th></tr></thead>
        <tbody>
          {reports.map((r: any) => (
            <tr key={r.id} className="border-t border-border">
              <td className="py-2">{r.id.slice(0, 8)}</td><td>{r.targetType}</td><td>{r.targetId}</td><td>{r.reason}</td><td>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
