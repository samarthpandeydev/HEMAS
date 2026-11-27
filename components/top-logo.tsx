import Link from "next/link";

export function TopLogo() {
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
      <Link
        href="/"
        aria-label="Home"
        className="inline-flex h-9 px-4 items-center justify-center rounded-xl bg-white/5 border border-white/15 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.15)] hover:bg-white/10 transition-colors"
      >
        <span className="text-xl font-light tracking-tighter text-gray-900">StateLayer</span>
      </Link>
    </div>
  );
}
