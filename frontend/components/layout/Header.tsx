import Link from "next/link";

export function Header() {
  return (
    <header className="h-16 border-b border-[var(--color-border-default)] bg-white flex items-center px-8">
      <Link href="/" className="font-bold text-lg text-[var(--color-primary)]">
        Staybooking
      </Link>

      <nav className="flex items-center gap-6 ml-10">
        <Link href="/hotels"  className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">Khách sạn</Link>
        <Link href="/flights" className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">Chuyến bay</Link>
        <Link href="/tours"   className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">Tour</Link>
      </nav>

      <div className="ml-auto flex items-center gap-3">
        <Link href="/auth/login"    className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">Đăng nhập</Link>
        <Link href="/auth/register" className="text-sm bg-[var(--color-primary)] text-white px-4 py-2 rounded-lg hover:bg-[var(--color-primary-hover)]">Đăng ký</Link>
      </div>
    </header>
  );
}