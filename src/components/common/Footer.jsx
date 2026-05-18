import { FiFacebook, FiInstagram, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { navLinks } from '../../data/content'
import { APP_NAME, CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_PHONE } from '../../utils/constants'

const Footer = () => (
  <footer className="mt-24 border-t border-white/10 bg-[#0a0806]/88 backdrop-blur-xl">
    <div className="section-shell grid gap-10 py-14 md:grid-cols-4">
      <div>
        <h4 className="font-display text-3xl text-[#f0ece5]">{APP_NAME}</h4>
        <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#9e978e]">
          Luxury visual storytelling for weddings, fashion houses, and cinematic brand identities.
        </p>
      </div>
      <div>
        <h5 className="text-xs uppercase tracking-[0.3em] text-[#c8a82e]">Navigation</h5>
        <div className="mt-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className="text-sm text-[#9e978e] transition hover:text-[#f0ece5]">
              {link.name}
            </Link>
          ))}
        </div>
      </div>
      <div>
        <h5 className="text-xs uppercase tracking-[0.3em] text-[#c8a82e]">Contact</h5>
        <div className="mt-4 space-y-3 text-sm text-[#9e978e]">
          <p className="flex items-center gap-2"><FiMapPin className="text-[#c8a82e]" /> {CONTACT_ADDRESS}</p>
          <p className="flex items-center gap-2"><FiPhone className="text-[#c8a82e]" /> {CONTACT_PHONE}</p>
          <p className="flex items-center gap-2"><FiMail className="text-[#c8a82e]" /> {CONTACT_EMAIL}</p>
        </div>
      </div>
      <div>
        <h5 className="text-xs uppercase tracking-[0.3em] text-[#c8a82e]">Social</h5>
        <div className="mt-4 flex gap-3 text-[#f5f5f5]">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="glass-panel rounded-2xl p-3 transition hover:-translate-y-1 hover:border-[#d4af37]/50"><FiInstagram /></a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="glass-panel rounded-2xl p-3 transition hover:-translate-y-1 hover:border-[#d4af37]/50"><FiFacebook /></a>
        </div>
      </div>
    </div>
    <div className="border-t border-white/10 py-4 text-center text-xs uppercase tracking-[0.18em] text-[#7f848f]">
      Copyright 2026 {APP_NAME}. All rights reserved.
    </div>
  </footer>
)

export default Footer
