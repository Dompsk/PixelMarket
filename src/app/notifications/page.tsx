export default function NotificationsPage() {
  const items = [
    { id: "n1", text: "คุณถูกแซงราคาในประมูล ดาบแสงดาว", time: "2 นาทีก่อน" },
    { id: "n2", text: "ดีล #d2 เปลี่ยนสถานะเป็น IN_PROGRESS", time: "1 ชม.ก่อน" },
  ];
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">การแจ้งเตือน</h1>
      <ul className="space-y-2">
        {items.map((n) => (
          <li key={n.id} className="rounded-xl border border-border bg-card p-4">
            <p className="text-sm">{n.text}</p>
            <p className="text-xs text-muted">{n.time}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
