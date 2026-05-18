import { Outlet } from 'react-router-dom'
import CustomCursor from '../components/common/CustomCursor'
import FloatingActions from '../components/common/FloatingActions'
import Footer from '../components/common/Footer'
import Navbar from '../components/common/Navbar'

const MainLayout = () => (
  <div className="relative min-h-screen overflow-x-hidden bg-site-gradient text-white">
    <CustomCursor />
    <div className="bg-pattern pointer-events-none fixed inset-0 opacity-20" />
    <div className="pointer-events-none fixed -left-40 top-20 h-72 w-72 rounded-full bg-[#c79054]/12 blur-3xl" />
    <div className="pointer-events-none fixed -right-40 bottom-10 h-80 w-80 rounded-full bg-[#647b65]/14 blur-3xl" />
    <Navbar />
    <main className="relative z-10">
      <Outlet />
    </main>
    <Footer />
    <FloatingActions />
  </div>
)

export default MainLayout
