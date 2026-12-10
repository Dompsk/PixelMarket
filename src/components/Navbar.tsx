import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-2">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.svg" alt="Pixel Market" width={34} height={34} />
          <span className="font-pixel text-[10px] text-brand">PIXEL MARKET</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm md:flex">
          <Link href="/market" className="text-muted hover:text-foreground">ตลาด</Link>
          <Link href="/auctions" className="text-muted hover:text-foreground">ประมูล</Link>
          <Link href="/help" className="text-muted hover:text-foreground">ช่วยเหลือ</Link>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <div className="hidden md:block">
            <input
              type="search"
              placeholder="ค้นหาไอเทม, หมวด, ผู้ขาย..."
              className="w-64 rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-brand focus:outline-none"
            />
          </div>
          <Link href="/login" className="btn btn-ghost whitespace-nowrap text-sm">เข้าสู่ระบบ</Link>
          <Link href="/sell" className="btn btn-primary whitespace-nowrap text-sm">ลงประกาศ</Link>
        </div>
      </div>
      <div className="flex gap-2 overflow-x-auto px-4 pb-2 md:hidden">
        {["ทั้งหมด", "อาวุธ", "ชุด", "ปีก", "เอฟเฟกต์", "ไอเทม"].map((c) => (
          <button key={c} className="chip whitespace-nowrap">{c}</button>
        ))}
      </div>
    </header>
  );
}
