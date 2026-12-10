import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.svg" alt="Pixel Market" width={36} height={36} />
          <span className="font-pixel text-xs text-brand">PIXEL MARKET</span>
        </Link>
        <nav className="hidden gap-4 text-sm md:flex">
          <Link href="/market" className="hover:text-brand">ตลาด</Link>
          <Link href="/auctions" className="hover:text-brand">ประมูล</Link>
          <Link href="/help" className="hover:text-brand">ช่วยเหลือ</Link>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <input
            type="search"
            placeholder="ค้นหาไอเทม..."
            className="hidden w-56 rounded-lg border border-border bg-card px-3 py-1.5 text-sm md:block"
          />
          <Link href="/login" className="rounded-lg border border-border px-3 py-1.5 text-sm hover:border-brand">
            เข้าสู่ระบบ
          </Link>
          <Link href="/sell" className="rounded-lg bg-brand px-3 py-1.5 text-sm text-white hover:opacity-90">
            ลงประกาศ
          </Link>
        </div>
      </div>
      {/* mobile category strip placeholder */}
      <div className="flex gap-2 overflow-x-auto px-4 pb-2 md:hidden">
        {["ทั้งหมด", "อาวุธ", "ชุด", "ปีก", "เอฟเฟกต์", "อื่นๆ"].map((c) => (
          <button key={c} className="whitespace-nowrap rounded-full border border-border px-3 py-1 text-xs">
            {c}
          </button>
        ))}
      </div>
    </header>
  );
}
