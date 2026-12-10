export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md space-y-6">
      <h1 className="text-2xl font-bold text-center">เข้าสู่ระบบ</h1>
      <div className="rounded-2xl border border-border bg-card p-6 space-y-4 text-center">
        <p className="text-muted">ใช้บัญชี Google เพื่อเข้าสู่ระบบ</p>
        <button className="w-full rounded-xl border border-border bg-white py-3 font-semibold text-foreground hover:border-brand">
          เข้าสู่ระบบด้วย Google
        </button>
        <p className="text-xs text-muted">การเข้าสู่ระบบถือว่ายอมรับกติกาและนโยบายความเป็นส่วนตัว</p>
      </div>
    </div>
  );
}
