import { ArrowUpRight } from 'lucide-react'

const navLinks = ['Home', 'Services', 'Work', 'Process', 'Pricing']

export default function Navbar() {
  return (
    <nav className="fixed top-4 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 lg:px-16">
      {/* Logo */}
      <div className="flex items-center">
        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-heading italic text-xl text-white">
          P
        </div>
      </div>

      {/* Center Nav Pill */}
      <div className="hidden md:flex items-center gap-1 liquid-glass rounded-full px-2 py-2">
        {navLinks.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="text-sm font-medium text-foreground/90 font-body px-4 py-2 rounded-full hover:bg-white/5 transition-colors"
          >
            {link}
          </a>
        ))}
        <button className="bg-white text-black rounded-full px-4 py-2 text-sm font-medium font-body flex items-center gap-1.5 hover:bg-white/90 transition-colors cursor-pointer">
          Get Started
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Right spacer for balance */}
      <div className="w-12 h-12" />
    </nav>
  )
}
