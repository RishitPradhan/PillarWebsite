import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const navLinks = ['Home', 'Services', 'Work', 'Process', 'Pricing']

export default function Navbar() {
  return (
    <nav className="fixed top-4 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 lg:px-16">
      {/* Logo */}
      <div className="flex items-center">
        <Link to="/" className="font-heading italic text-xl text-white outline-none">
          P
        </Link>
      </div>

      {/* Center Nav Pill */}
      <div className="hidden md:flex items-center gap-1 rounded-full px-2 py-2">
        {navLinks.map((link) => {
          let target = `/#${link.toLowerCase()}`
          if (link === 'Home') target = '/'
          if (link === 'Pricing') target = '/pricing'
          
          return (
          <Link
            key={link}
            to={target}
            className="text-sm font-medium text-foreground/90 font-body px-4 py-2 rounded-full hover:bg-white/10 transition-colors"
          >
            {link}
          </Link>
          )
        })}
        <Link to="/book" className="bg-white text-black rounded-full px-6 py-2.5 text-sm font-medium font-body flex items-center gap-1.5 hover:bg-white/90 transition-colors ml-2">
          Get Started
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Right spacer for balance */}
      <div className="w-12 h-12" />
    </nav>
  )
}
