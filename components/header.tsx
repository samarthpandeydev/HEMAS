import Link from "next/link"

const DotMatrix = () => (
  <div className="grid grid-cols-4 gap-0.5 w-3.5 h-3.5">
    {[...Array(16)].map((_, i) => (
      <div key={i} className="w-[1.5px] h-[1.5px] bg-current rounded-full" />
    ))}
  </div>
)

export const Header = () => {
  return (
    <div className="fixed z-50 top-0 left-0 w-full pt-6 md:pt-10">
      <header className="flex items-center justify-between mx-auto max-w-7xl px-8 md:px-12">
        <Link href="/" className="flex items-center">
          <span className="text-xl font-bold tracking-tighter text-gray-900">StateLayer</span>
        </Link>

        <div className="flex items-center gap-12">
          <nav className="flex items-center gap-10">
            {[
              { label: "About", href: "/about" },
              { label: "Research", href: "/research" },
              { label: "Careers", href: "/careers" }
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group flex items-center gap-3 text-[13px] font-medium text-gray-900 hover:opacity-60 transition-opacity"
              >
                <div className="text-gray-300 group-hover:text-gray-900 transition-colors">
                  <DotMatrix />
                </div>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
    </div>
  )
}
