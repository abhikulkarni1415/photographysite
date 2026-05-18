import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'
import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../../data/content'

const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0d0b09]/68 backdrop-blur-2xl">
      <div className="section-shell flex items-center justify-between py-4">
        <Link to="/" className="group text-center">
          <p className="font-display text-3xl leading-none text-[#f0ece5] transition group-hover:text-[#c8a82e] md:text-4xl">Anandi Creation</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.45em] text-[#a0a0a0]">Cinematic Studio</p>
        </Link>

        <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-[#14171d]/70 p-2 md:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition ${isActive ? 'bg-[#c8a82e]/20 text-[#f0ece5]' : 'text-[#9e978e] hover:bg-white/10 hover:text-[#f0ece5]'}`
              }
            >
              {item.name}
            </NavLink>
          ))}
          <Link to="/contact" className="btn-primary ml-2 px-4 py-2">
            Book Now <FiArrowUpRight className="ml-1.5" />
          </Link>
        </nav>

        <button onClick={() => setOpen((prev) => !prev)} className="rounded-full border border-white/20 bg-[#151922]/80 p-2 text-[#f5f5f5] md:hidden">
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="border-t border-white/10 bg-[#0d0b09]/95 px-4 py-5 md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-3">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl border px-4 py-3 text-sm uppercase tracking-[0.14em] ${isActive ? 'border-[#c8a82e]/35 bg-[#c8a82e]/12 text-[#f0ece5]' : 'border-white/10 text-[#9e978e]'}`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
              <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary mt-1 justify-center text-center">
                Book Consultation
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
