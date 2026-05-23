import { Outlet, useLocation } from 'react-router-dom'
import CustomCursor from '../components/common/CustomCursor'
import FloatingActions from '../components/common/FloatingActions'
import Footer from '../components/common/Footer'
import Navbar from '../components/common/Navbar'

const MainLayout = () => {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-site-gradient text-white">
      <CustomCursor />
      <div className="bg-grain pointer-events-none fixed inset-0 z-0" />
      <div className="pointer-events-none fixed -left-28 top-20 z-0 h-72 w-72 rounded-full bg-[#f07f4a]/15 blur-3xl" />
      <div className="pointer-events-none fixed -right-20 bottom-16 z-0 h-80 w-80 rounded-full bg-[#0e6c7c]/18 blur-3xl" />
      <div className="pointer-events-none fixed left-1/2 top-1/4 z-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#f0b76a]/12 blur-3xl" />
      <Navbar />
      <main className={`relative z-10 ${isHome ? '' : 'pt-24 md:pt-28'}`}>
        <Outlet />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  )
}

export default MainLayout
