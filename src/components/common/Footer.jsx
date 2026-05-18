import { FiFacebook, FiInstagram, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { navLinks } from '../../data/content'
import { APP_NAME, CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_PHONE } from '../../utils/constants'

const Footer = () => (
  <footer className="mt-20 border-t border-[#f2eadf]/20 bg-[#1a1613]/75 backdrop-blur-xl">
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-8">
      <div>
        <h4 className="font-display text-3xl text-[#fff3e4]">{APP_NAME}</h4>
        <p className="mt-3 max-w-xs text-sm text-[#f8e7d4]/78">Natural, emotional, and timeless visual storytelling for your most meaningful moments.</p>
      </div>
      <div>
        <h5 className="text-xs uppercase tracking-[0.23em] text-luxe-gold">Quick Links</h5>
        <div className="mt-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className="text-sm text-[#f8e7d4]/80 hover:text-[#fff3e4]">
              {link.name}
            </Link>
          ))}
        </div>
      </div>
      <div>
        <h5 className="text-xs uppercase tracking-[0.23em] text-luxe-gold">Contact</h5>
        <div className="mt-4 space-y-2 text-sm text-[#f8e7d4]/80">
          <p className="flex items-center gap-2"><FiMapPin /> {CONTACT_ADDRESS}</p>
          <p className="flex items-center gap-2"><FiPhone /> {CONTACT_PHONE}</p>
          <p className="flex items-center gap-2"><FiMail /> {CONTACT_EMAIL}</p>
        </div>
      </div>
      <div>
        <h5 className="text-xs uppercase tracking-[0.23em] text-luxe-gold">Social</h5>
        <div className="mt-4 flex gap-3 text-[#fff3e4]">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="glass-card p-3 transition hover:-translate-y-1 hover:border-luxe-gold/50"><FiInstagram /></a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="glass-card p-3 transition hover:-translate-y-1 hover:border-luxe-gold/50"><FiFacebook /></a>
        </div>
      </div>
    </div>
    <div className="border-t border-[#f2eadf]/15 py-4 text-center text-xs text-[#f8e7d4]/70">Copyright 2017@Anandi Creation. All rights reserved.</div>
  </footer>
)

export default Footer
