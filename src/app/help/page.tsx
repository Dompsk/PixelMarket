import Link from "next/link";

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold">กติกาและช่วยเหลือ</h1>
      <section className="rounded-2xl border border-border bg-card p-6 space-y-3">
        <h2 className="font-semibold">วิธีซื้อขาย</h2>
        <p className="text-sm text-muted">เว็บเป็นตลาดประกาศและจับคู่ ไม่รับเงิน/escrow ทั้งสองฝ่ายติดต่อกันนอกเว็บและกลับมายืนยันสถานะในดีล</p>
        <h2 className="font-semibold">Social Credit</h2>
        <p className="text-sm text-muted">ผู้ใช้ใหม่เริ่ม 100 คะแนน · ยืนยันใน 30 นาทีไม่หัก · ช้า 30–35 นาที = −1 · ไม่ยืนยันเกิน 35 นาที = สละสิทธิ์ −10 · ดีลสำเร็จยืนยันครบ +1 ทั้งสองฝ่าย · แยก Reliability/Reputation</p>
        <h2 className="font-semibold">ความเสี่ยงการซื้อขายนอกเว็บ</h2>
        <p className="text-sm text-muted">เว็บไม่รับประกันการส่งมอบไอเทม ควรบันทึกหลักฐานและรายงานปัญหาได้</p>
        <div className="pt-1">
          <Link href="/rules" className="btn btn-primary text-sm">อ่านกฎตลาดฉบับเต็ม</Link>
        </div>
      </section>
    </div>
  );
}
