import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import toast from 'react-hot-toast'
import { serviceGroups } from '../../data/content'
import { listLeads, listMedia, uploadMedia } from '../../services/supabaseService'
import { supabase } from '../../supabase/client'

const chartData = [
  { month: 'Jan', projects: 24 },
  { month: 'Feb', projects: 33 },
  { month: 'Mar', projects: 28 },
  { month: 'Apr', projects: 44 },
  { month: 'May', projects: 51 },
  { month: 'Jun', projects: 39 },
]

const DashboardPage = () => {
  const [leads, setLeads] = useState([])
  const [media, setMedia] = useState([])
  const [query, setQuery] = useState('')
  const [file, setFile] = useState(null)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState(serviceGroups[0]?.title || 'Photography')
  const [subcategory, setSubcategory] = useState('')
  const [uploading, setUploading] = useState(false)

  const isSupabaseConfigured = Boolean(supabase)

  useEffect(() => {
    listLeads().then(setLeads).catch(() => setLeads([]))
    listMedia().then(setMedia).catch(() => setMedia([]))
  }, [])

  const filteredLeads = useMemo(
    () => leads.filter((lead) => `${lead.name ?? ''} ${lead.email ?? ''}`.toLowerCase().includes(query.toLowerCase())),
    [leads, query],
  )

  const groupedMedia = useMemo(
    () => media.reduce((acc, item) => {
      const key = item.category || 'Uncategorized'
      acc[key] = acc[key] || []
      acc[key].push(item)
      return acc
    }, {}),
    [media],
  )

  const handleUpload = async () => {
    if (!file) {
      toast.error('Please choose a file first')
      return
    }

    if (!isSupabaseConfigured) {
      toast.error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env')
      return
    }

    setUploading(true)
    try {
      const cleanSubCategory = subcategory.trim().replace(/\s+/g, '-').toLowerCase()
      const path = `${category.toLowerCase().replace(/\s+/g, '-')}/${cleanSubCategory || 'general'}/${Date.now()}-${file.name}`
      await uploadMedia(file, path, { title, category, subcategory })
      const nextMedia = await listMedia()
      setMedia(nextMedia)
      setFile(null)
      setTitle('')
      setSubcategory('')
      toast.success('Media uploaded successfully')
    } catch (error) {
      toast.error(error.message || 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      <h1 className="font-display text-4xl text-white">Dashboard Analytics</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <article className="glass-card p-4"><p className="text-sm text-white/70">Total Media</p><p className="font-display text-4xl text-luxe-gold">{media.length}</p></article>
        <article className="glass-card p-4"><p className="text-sm text-white/70">Contact Leads</p><p className="font-display text-4xl text-luxe-gold">{leads.length}</p></article>
        <article className="glass-card p-4"><p className="text-sm text-white/70">Published Services</p><p className="font-display text-4xl text-luxe-gold">6</p></article>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <section className="glass-card p-4">
          <h2 className="mb-4 text-lg text-white">Project Trend</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="month" stroke="#aaa" />
                <YAxis stroke="#aaa" />
                <Tooltip />
                <Bar dataKey="projects" fill="#d4af37" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="glass-card p-4">
          <h2 className="text-lg text-white">Upload Media (Category Wise)</h2>
          {!isSupabaseConfigured && (
            <p className="mt-3 rounded-lg border border-[#f0b76a]/35 bg-[#2f1f12]/60 px-3 py-2 text-xs text-[#ffd9a0]">
              Upload is disabled. Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env`, then restart the dev server.
            </p>
          )}
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Media title"
            className="input mt-4"
          />
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="input mt-3">
            {serviceGroups.map((item) => (
              <option key={item.title} value={item.title}>{item.title}</option>
            ))}
          </select>
          <input
            value={subcategory}
            onChange={(event) => setSubcategory(event.target.value)}
            placeholder="Subcategory (e.g. Album, Candid, Highlights)"
            className="input mt-3"
          />
          <input type="file" onChange={(event) => setFile(event.target.files?.[0] || null)} className="input mt-4" />
          <button onClick={handleUpload} disabled={!isSupabaseConfigured || uploading} className="btn-primary mt-3 disabled:cursor-not-allowed disabled:opacity-55">
            {uploading ? 'Uploading...' : 'Upload Image/Video'}
          </button>
          <p className="mt-3 text-xs text-white/70">Use category + subcategory to keep portfolio uploads organized (for example: Album -&gt; 12x36).</p>
        </section>
      </div>

      <section className="mt-6 glass-card p-4">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg text-white">Recent Uploads</h2>
          <Link to="/admin/media" className="btn-secondary">Open Media Manager</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {media.slice(0, 8).map((item) => (
            <article key={item.id} className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <div className="aspect-[4/3] bg-black/40">
                {item.type === 'video' ? (
                  <video src={item.url} controls className="h-full w-full object-cover" />
                ) : (
                  <img src={item.url} alt={item.title} className="h-full w-full object-cover" />
                )}
              </div>
              <div className="p-3">
                <p className="truncate text-sm text-white">{item.title}</p>
                <p className="truncate text-xs text-white/60">{item.category}{item.subcategory ? ` • ${item.subcategory}` : ''}</p>
              </div>
            </article>
          ))}
          {!media.length && <p className="text-sm text-white/70">No uploads yet. Use the media manager to upload images.</p>}
        </div>
      </section>

      <section className="mt-6 glass-card p-4">
        <h2 className="mb-4 text-lg text-white">Media By Category</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {Object.entries(groupedMedia).map(([key, items]) => (
            <article key={key} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-luxe-gold">{key}</h3>
              <p className="mt-1 text-xs text-white/70">{items.length} item(s)</p>
              <div className="mt-3 space-y-2 text-xs text-white/75">
                {items.slice(0, 5).map((entry, idx) => (
                  <p key={entry.id || idx} className="truncate">{entry.title || entry.url}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-6 glass-card p-4">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg text-white">Contact Leads</h2>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search leads" className="input max-w-xs" />
        </div>
        <div className="overflow-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-white/70">
              <tr>
                <th className="pb-2">Name</th>
                <th className="pb-2">Email</th>
                <th className="pb-2">Phone</th>
                <th className="pb-2">Message</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead, idx) => (
                <tr key={lead.id ?? idx} className="border-t border-white/10">
                  <td className="py-2">{lead.name}</td>
                  <td className="py-2">{lead.email}</td>
                  <td className="py-2">{lead.phone}</td>
                  <td className="py-2 max-w-xs truncate">{lead.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default DashboardPage
