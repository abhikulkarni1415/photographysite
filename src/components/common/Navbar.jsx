import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi'
import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../../data/content'
import { useTheme } from '../../context/ThemeContext'

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-50 border-b border-[#f2eadf]/20 bg-[#1b1714]/85 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <Link to="/" className="group text-center">
          <p className="font-display text-3xl leading-none text-[#fff4e6] transition group-hover:text-luxe-gold md:text-4xl">Anandi Creation</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.4em] text-[#fff4e6]/65">Photography</p>
        </Link>

        <nav className="hidden items-center gap-2 rounded-full border border-[#f2eadf]/25 bg-[#281f19]/70 p-2 md:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition ${isActive ? 'bg-[#be7f41]/25 text-[#fff4e6]' : 'text-[#fff4e6]/80 hover:bg-white/10 hover:text-[#fff4e6]'}`
              }
            >
              {item.name}
            </NavLink>
          ))}
          <button onClick={toggleTheme} className="ml-1 rounded-full border border-[#f2eadf]/30 p-2 text-[#fff4e6] hover:border-luxe-gold/70 hover:text-luxe-gold">
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
          <Link to="/login" className="btn-primary ml-1 px-5 py-2.5 text-[11px]">
            Login
          </Link>
        </nav>

        <button onClick={() => setOpen((prev) => !prev)} className="rounded-full border border-[#f2eadf]/30 p-2 text-[#fff4e6] md:hidden">
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="border-t border-[#f2eadf]/10 bg-[#1b1714]/95 px-4 py-5 md:hidden"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `rounded-xl px-3 py-2 text-sm ${isActive ? 'bg-[#d6b36a]/15 text-[#f2eadf]' : 'text-[#f2eadf]/80'}`}
                >
                  {item.name}
                </NavLink>
              ))}

              <button onClick={toggleTheme} className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-[#f2eadf]/20 py-2 text-sm text-[#f2eadf]">
                {theme === 'dark' ? <FiSun /> : <FiMoon />} {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              </button>

              <Link to="/login" onClick={() => setOpen(false)} className="btn-primary text-center">
                Login
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
