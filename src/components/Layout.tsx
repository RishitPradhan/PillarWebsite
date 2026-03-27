import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import CtaFooter from './CtaFooter'

export default function Layout() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <div className={`min-h-screen relative ${isHome ? 'bg-transparent' : 'bg-black'}`}>
      <Navbar />
      <main>
        <Outlet />
      </main>
      {isHome && <CtaFooter />}
    </div>
  )
}
