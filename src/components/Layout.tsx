import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import CtaFooter from './CtaFooter'

export default function Layout() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <div className="bg-black overflow-x-hidden min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      {isHome && <CtaFooter />}
    </div>
  )
}
