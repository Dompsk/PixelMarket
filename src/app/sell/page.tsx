"use client";
import { useState } from "react";

export default function SellPage() {
  const [type, setType] = useState<"FIXED" | "AUCTION">("FIXED");
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">ลงประกาศขาย</h1>
      <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <div className="flex gap-2">
          <button onClick={() => setType("FIXED")} className={`flex-1 rounded-lg py-2 ${type === "FIXED" ? "bg-buy-now text-white" : "border border-border"}`}>ขายทันที</button>
          <button onClick={() => setType("AUCTION")} className={`flex-1 rounded-lg py-2 ${type === "AUCTION" ? "bg-auction text-foreground" : "border border-border"}`}>ประมูล</button>
        </div>
        <input className="w-full rounded-lg border border-border bg-background px-3 py-2" placeholder="ชื่อไอเทม" />
        <select className="w-full rounded-lg border border-border bg-background px-3 py-2">
          <option>หมวดหมู่</option>
          <option>อาวุธ</option><option>ชุด</option><option>ปีก</option><option>เอฟเฟกต์</option>
        </select>
        <textarea className="w-full rounded-lg border border-border bg-background px-3 py-2" rows={4} placeholder="รายละเอียด" />
        <input type="number" className="w-full rounded-lg border border-border bg-background px-3 py-2" placeholder="จำนวน" />
        {type === "FIXED" ? (
          <input type="number" className="w-full rounded-lg border border-border bg-background px-3 py-2" placeholder="ราคา (หน่วยในเกม)" />
        ) : (
          <>
            <input type="number" className="w-full rounded-lg border border-border bg-background px-3 py-2" placeholder="ราคาเริ่มต้น" />
            <input type="number" className="w-full rounded-lg border border-border bg-background px-3 py-2" placeholder="ขั้นต่ำต่อ bid" />
            <select className="w-full rounded-lg border border-border bg-background px-3 py-2">
              <option>15 นาที</option><option>30 นาที</option><option>1 ชั่วโมง</option><option>2 ชั่วโมง</option>
            </select>
            <input type="number" className="w-full rounded-lg border border-border bg-background px-3 py-2" placeholder="ราคาซื้อทันที (optional)" />
          </>
        )}
        <div className="rounded-lg border border-dashed border-border p-6 text-center text-muted">
          อัปโหลดรูปหลักฐาน (jpg/png, ≤5MB)
        </div>
        <button className="w-full rounded-xl bg-brand py-3 font-semibold text-white">ลงประกาศ</button>
      </div>
    </div>
  );
}
