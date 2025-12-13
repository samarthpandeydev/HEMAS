import Link from "next/link"
import { MobileMenu } from "./mobile-menu"

export const Header = () => {
  return (
    <div className="fixed z-50 top-0 left-0 w-full pt-4 sm:pt-6 lg:pt-8">
      <header className="flex items-center justify-between container px-8 sm:px-16 lg:px-24">
        <Link href="/" className="flex items-center">
          <img 
            src="/logo.png" 
            alt="HEMAS Logo" 
            className="h-8 w-auto"
          />
        </Link>

        <nav className="flex max-lg:hidden items-center gap-x-8 ml-12">
          {["Product", "Pricing", "Docs & FAQ"].map((item) => (
            <Link
              className="text-white/60 hover:text-white duration-300 transition-all ease-out text-sm font-semibold tracking-[0.01em] hover:tracking-[0.03em]"
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              key={item}
            >
              {item}
            </Link>
          ))}
        </nav>

        <div className="flex-1" />

        <Link
          className="max-lg:hidden px-6 py-2.5 text-sm font-black tracking-[0.01em] border border-white/20 rounded-full text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300"
          href="/#early-access"
        >
          Get early access
        </Link>

        <MobileMenu />
      </header>
    </div>
  )
}
