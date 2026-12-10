export default function AdminAudit() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Audit Log</h1>
      <table className="w-full text-sm">
        <thead className="text-muted"><tr><th className="text-left">เวลา</th><th>ผู้กระทำ</th><th>การกระทำ</th><th>เอนทิตี</th></tr></thead>
        <tbody>
          {[{ t: "10:24", actor: "admin", action: "HIDE_LISTING", entity: "listing:1" }].map((a, i) => (
            <tr key={i} className="border-t border-border">
              <td className="py-2">{a.t}</td><td>{a.actor}</td><td>{a.action}</td><td>{a.entity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
