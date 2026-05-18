import { FiGrid, FiImage, FiLogOut, FiMail, FiMessageSquare, FiSettings, FiVideo } from 'react-icons/fi'
import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/admin', label: 'Dashboard', icon: FiGrid },
  { to: '/admin/media', label: 'Media', icon: FiImage },
  { to: '/admin/videos', label: 'Videos', icon: FiVideo },
  { to: '/admin/testimonials', label: 'Testimonials', icon: FiMessageSquare },
  { to: '/admin/leads', label: 'Leads', icon: FiMail },
  { to: '/admin/settings', label: 'Settings', icon: FiSettings },
]

const AdminLayout = () => {
  const { logout } = useAuth()

  return (
    <div className="min-h-screen bg-[#090909] text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 md:grid-cols-[240px_1fr] md:px-8">
        <aside className="glass-card h-fit p-4">
          <h2 className="font-display text-2xl text-luxe-gold">Admin Panel</h2>
          <div className="mt-6 flex flex-col gap-2">
            {links.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-xl px-3 py-2 text-sm ${isActive ? 'bg-luxe-gold text-black' : 'text-white/80 hover:bg-white/10'}`
                  }
                >
                  <Icon />
                  {item.label}
                </NavLink>
              )
            })}
          </div>
          <button onClick={logout} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-3 py-2 text-sm">
            <FiLogOut /> Logout
          </button>
        </aside>
        <section className="glass-card p-5">
          <Outlet />
        </section>
      </div>
    </div>
  )
}

export default AdminLayout
