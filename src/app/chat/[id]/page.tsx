"use client";
import { useParams } from "next/navigation";

export default function ChatPage() {
  const params = useParams<{ id: string }>();
  return (
    <div className="flex h-[70vh] flex-col rounded-2xl border border-border bg-card">
      <div className="border-b border-border p-4 font-semibold">แชตดีล #{params.id}</div>
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        <div className="max-w-[70%] rounded-lg bg-background p-3 text-sm">สวัสดีครับ สนใจไอเทม</div>
        <div className="ml-auto max-w-[70%] rounded-lg bg-brand/10 p-3 text-sm">ยินดีครับ โอนแล้วแจ้งนะ</div>
      </div>
      <div className="flex gap-2 border-t border-border p-3">
        <input className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm" placeholder="พิมพ์ข้อความ..." />
        <button className="rounded-lg bg-brand px-4 py-2 text-sm text-white">ส่ง</button>
      </div>
    </div>
  );
}
