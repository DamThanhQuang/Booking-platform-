export function Footer() {
  return (
    <footer className="h-14 border-t border-neutral-200 bg-white flex items-center justify-center px-8">
      <p className="text-sm text-neutral-400">
        © {new Date().getFullYear()} Staybooking
      </p>
    </footer>
  );
}