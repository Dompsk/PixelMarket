import Link from "next/link";
import { FULL_RULE_SECTIONS, PENDING_CONFIRMATION } from "@/lib/rules";

const TIMELINE = [
  { range: "ภายใน 30 นาที", result: "ยืนยันเริ่มดีลได้เลย", effect: "ไม่หักคะแนน", cls: "border-buy-now/60 text-buy-now" },
  { range: "หลัง 30 – 35 นาที", result: "ยังยืนยันได้ในเวลาผ่อนผัน", effect: "หัก Social Credit −1", cls: "border-auction/60 text-auction" },
  { range: "พ้น 35 นาที", result: "สละสิทธิ์ผู้ชนะ/ผู้ซื้อในดีลนั้น", effect: "หัก −10 และคืนประกาศให้ลงขายใหม่", cls: "border-alert/60 text-alert" },
];

export default function RulesPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <p className="font-pixel text-[9px] text-[#FFD98A]">PIXEL MARKET RULES</p>
        <h1 className="font-display mt-2 text-2xl font-bold sm:text-3xl">กฎตลาดฉบับเต็ม</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          เว็บ Pixel Market เป็นพื้นที่ประกาศและนัดซื้อขายไอเทม Anime Pixel Legends เท่านั้น ไม่รับเงิน ไม่ถือเงินแทน และไม่รับประกันการส่งมอบ
        </p>
      </div>

      <section aria-label="เส้นเวลา 30 และ 35 นาที" className="card p-4 sm:p-5">
        <h2 className="text-base font-bold">เส้นเวลายืนยันดีล (นับจากตอนระบบสร้างดีล)</h2>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
          {TIMELINE.map((t) => (
            <div key={t.range} className={`rounded-lg border-2 bg-black/20 p-3 ${t.cls}`}>
              <p className="text-sm font-bold">{t.range}</p>
              <p className="mt-1 text-xs leading-snug text-foreground/85">{t.result}</p>
              <p className="mt-2 text-xs font-semibold">{t.effect}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          เส้นเวลาเดียวกันนี้ใช้ทั้งหน้าแรก หน้ากฎฉบับนี้ และหน้ารายละเอียดดีล — อ้าง “เวลาที่ระบบสร้างดีล” เป็นจุดเริ่ม ไม่ได้นับจากข้อความแชต
        </p>
      </section>

      {FULL_RULE_SECTIONS.map((s) => (
        <section key={s.title} className="card p-4 sm:p-5">
          <h2 className="text-base font-bold text-[#FFD98A]">{s.title}</h2>
          <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed marker:text-[#FFB347]">
            {s.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
      ))}

      <section className="rounded-2xl border-2 border-dashed border-[#FFD98A]/40 bg-black/25 p-4 sm:p-5">
        <h2 className="text-base font-bold text-[#FFD98A]">รอเจ้าของยืนยัน (ยังไม่ถือเป็นกฎที่มีผล)</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-[#FFB347]">
          {PENDING_CONFIRMATION.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </section>

      <div className="flex flex-wrap gap-2">
        <Link href="/" className="btn btn-primary text-sm">กลับตลาด</Link>
        <Link href="/help" className="btn btn-ghost text-sm">ช่วยเหลือ</Link>
      </div>
    </div>
  );
}
