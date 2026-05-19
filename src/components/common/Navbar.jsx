import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'
import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../../data/content'

const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <header className="absolute left-0 top-4 z-50 w-full md:top-6">
      <div className="section-shell flex items-center justify-between md:hidden">
        <Link to="/" className="group text-center">
          <p className="font-display text-2xl leading-none text-[#f6ecdf] transition group-hover:text-[#f0c26e]">Anandi Creation</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.45em] text-[#c3b39e]">Cinematic Studio</p>
        </Link>

        <button onClick={() => setOpen((prev) => !prev)} className="rounded-full border border-[#f8e7cf]/20 bg-[#0d4458]/70 p-2 text-[#f8e7cf] backdrop-blur-xl">
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>

      </div>

      <div className="section-shell hidden md:block">
        <nav className="mx-auto flex w-fit max-w-[min(1180px,calc(100vw-2rem))] items-center gap-2 rounded-full border border-[#0b4c5f] bg-[#123a49]/78 px-3 py-2 shadow-[0_18px_45px_rgba(2,31,39,0.35)] backdrop-blur-2xl">
          <Link
            to="/"
            className="rounded-full bg-[#44593f] px-5 py-3 text-[13px] font-medium uppercase tracking-[0.28em] text-[#f4e8d2] transition hover:bg-[#50694a]"
          >
            Anandi Creation
          </Link>
          <div className="flex items-center gap-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-5 py-3 text-[13px] uppercase tracking-[0.24em] transition ${isActive ? 'bg-[#44593f] text-[#f4e8d2]' : 'text-[#d4c9b7] hover:bg-[#304f59]/80 hover:text-[#f4e8d2]'}`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>
          <Link to="/contact" className="ml-2 inline-flex items-center rounded-full bg-[#debf67] px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.2em] text-[#0d2f3f] transition hover:bg-[#ebcb72]">
            Book Now <FiArrowUpRight className="ml-1.5" />
          </Link>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="mt-4 border-y border-[#f8e7cf]/10 bg-[#0b3847]/95 px-4 py-5 backdrop-blur-2xl md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-3">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl border px-4 py-3 text-sm uppercase tracking-[0.14em] ${isActive ? 'border-[#debf67]/45 bg-[#debf67]/16 text-[#f8ecdc]' : 'border-[#f8e7cf]/15 text-[#d7c9b5]'}`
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
