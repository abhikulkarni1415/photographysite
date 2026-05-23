import { FiFacebook, FiInstagram, FiMail, FiMapPin, FiMessageCircle, FiPhone } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { navLinks } from '../../data/content'
import { APP_NAME, CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_MAP_URL, CONTACT_PHONE, CONTACT_WHATSAPP_URL } from '../../utils/constants'

const Footer = () => (
  <footer className="mt-24 border-t border-[#f4ddc3]/20 bg-[#0a3f52]/88 backdrop-blur-xl">
    <div className="section-shell grid gap-10 py-14 md:grid-cols-4">
      <div>
        <h4 className="font-display text-3xl text-[#f8eee0]">{APP_NAME}</h4>
        <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#e2c9aa]">
          Luxury visual storytelling for weddings, fashion houses, and cinematic brand identities.
        </p>
      </div>
      <div>
        <h5 className="text-xs uppercase tracking-[0.3em] text-[#f0d08d]">Navigation</h5>
        <div className="mt-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className="text-sm text-[#e2c9aa] transition hover:text-[#fff3e0]">
              {link.name}
            </Link>
          ))}
        </div>
      </div>
      <div>
        <h5 className="text-xs uppercase tracking-[0.3em] text-[#f0d08d]">Contact</h5>
        <div className="mt-4 space-y-3 text-sm text-[#e2c9aa]">
          <p className="flex items-start gap-2"><FiMapPin className="mt-1 text-[#f0d08d]" /> {CONTACT_ADDRESS}</p>
          <p className="flex items-center gap-2"><FiPhone className="text-[#f0d08d]" /> {CONTACT_PHONE}</p>
          <p className="flex items-center gap-2"><FiMail className="text-[#f0d08d]" /> {CONTACT_EMAIL}</p>
          <a href={CONTACT_MAP_URL} target="_blank" rel="noreferrer" className="inline-flex text-xs uppercase tracking-[0.25em] text-[#f0d08d] hover:text-[#fff3e0]">
            Open Map
          </a>
        </div>
      </div>
      <div>
        <h5 className="text-xs uppercase tracking-[0.3em] text-[#f0d08d]">Social</h5>
        <div className="mt-4 flex gap-3 text-[#fff3e0]">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="rounded-2xl border border-[#f4ddc3]/20 bg-[#0e4d62]/75 p-3 transition hover:-translate-y-1 hover:border-[#f0d08d]/60"><FiInstagram /></a>
          <a href={CONTACT_WHATSAPP_URL} target="_blank" rel="noreferrer" className="rounded-2xl border border-[#f4ddc3]/20 bg-[#0e4d62]/75 p-3 transition hover:-translate-y-1 hover:border-[#f0d08d]/60"><FiMessageCircle /></a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="rounded-2xl border border-[#f4ddc3]/20 bg-[#0e4d62]/75 p-3 transition hover:-translate-y-1 hover:border-[#f0d08d]/60"><FiFacebook /></a>
        </div>
      </div>
    </div>
    <div className="border-t border-[#f4ddc3]/15 py-4 text-center text-xs uppercase tracking-[0.18em] text-[#e2c9aa]">
      Copyright 2026 {APP_NAME}. All rights reserved.
    </div>
  </footer>
)

export default Footer
