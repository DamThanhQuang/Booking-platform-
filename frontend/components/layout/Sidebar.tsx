import Link from "next/link";

const NAV = [
  { label: "Tổng quan",    href: "/dashboard" },
  { label: "Đặt chỗ",     href: "/dashboard/bookings" },
  { label: "Yêu thích",   href: "/dashboard/wishlist" },
  { label: "Hồ sơ",       href: "/dashboard/profile" },
] as const;

export function Sidebar() {
  return (
    <aside className="w-56 h-full border-r border-neutral-200 bg-white flex flex-col px-3 py-4">
      <nav className="flex flex-col gap-1">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="px-3 py-2 rounded-lg text-sm text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}