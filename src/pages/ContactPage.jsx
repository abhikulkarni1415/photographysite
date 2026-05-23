import { useState } from 'react'
import toast from 'react-hot-toast'
import { FiMapPin, FiMessageCircle, FiPhone, FiMail } from 'react-icons/fi'
import Seo from '../components/common/Seo'
import { saveContactLead } from '../services/supabaseService'
import { CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_MAP_URL, CONTACT_PHONE, CONTACT_WHATSAPP_URL } from '../utils/constants'

const initialForm = { name: '', email: '', phone: '', message: '' }

const ContactPage = () => {
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)

  const update = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const submit = async (event) => {
    event.preventDefault()
    if (!form.name || !form.email || !form.phone || !form.message) {
      toast.error('Please fill all fields')
      return
    }

    setLoading(true)
    try {
      await saveContactLead(form)
      toast.success('Message sent successfully')
      setForm(initialForm)
    } catch (error) {
      toast.error(error.message || 'Failed to submit lead')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
      <Seo title="Contact" description="Send your project details and receive a premium consultation." />
      <h1 className="font-display text-4xl text-white md:text-6xl">Contact Us</h1>
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <form onSubmit={submit} className="glass-card space-y-4 p-6">
          <input name="name" value={form.name} onChange={update} placeholder="Name" className="input" />
          <input name="email" type="email" value={form.email} onChange={update} placeholder="Email" className="input" />
          <input name="phone" value={form.phone} onChange={update} placeholder="Phone" className="input" />
          <textarea name="message" value={form.message} onChange={update} placeholder="Message" rows={5} className="input" />
          <button disabled={loading} className="btn-primary w-full">{loading ? 'Sending...' : 'Send Message'}</button>
        </form>
        <aside className="space-y-4">
          <div className="glass-card p-6">
            <h3 className="font-display text-2xl text-white">Reach Us</h3>
            <p className="mt-3 flex items-start gap-2 text-sm text-white/80"><FiMapPin className="mt-1 shrink-0 text-[#f0b76a]" /> {CONTACT_ADDRESS}</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-white/80"><FiPhone className="text-[#f0b76a]" /> {CONTACT_PHONE}</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-white/80"><FiMail className="text-[#f0b76a]" /> {CONTACT_EMAIL}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={CONTACT_MAP_URL} target="_blank" rel="noreferrer" className="btn-secondary">
                Open Map
              </a>
              <a href={CONTACT_WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-primary">
                <FiMessageCircle className="mr-2" /> WhatsApp
              </a>
            </div>
          </div>
          <iframe
            title="map"
            className="h-72 w-full rounded-2xl border border-white/20"
            src={`https://www.google.com/maps?q=${encodeURIComponent(CONTACT_ADDRESS)}&output=embed`}
            loading="lazy"
          />
        </aside>
      </div>
    </section>
  )
}

export default ContactPage
