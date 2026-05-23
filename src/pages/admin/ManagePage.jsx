import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { FiEdit2, FiSave, FiSearch, FiTrash2, FiX } from 'react-icons/fi'
import { serviceGroups } from '../../data/content'
import {
  DEFAULT_HOMEPAGE_SETTINGS,
  getHomepageSettings,
  saveHomepageSettings,
  uploadHomepageImageAsset,
} from '../../services/supabaseService'
import {
  deleteLead,
  deleteMediaItem,
  deleteTestimonial,
  listLeads,
  listMedia,
  listTestimonials,
  updateMediaItem,
  updateTestimonial,
} from '../../services/supabaseService'

const getMode = (title) => {
  const normalized = (title || '').toLowerCase()
  if (normalized.includes('gallery') || normalized.includes('media')) return 'media'
  if (normalized.includes('videos')) return 'videos'
  if (normalized.includes('testimonial')) return 'testimonials'
  if (normalized.includes('lead')) return 'leads'
  return 'settings'
}

const blankEditForm = {
  title: '',
  category: '',
  subcategory: '',
  name: '',
  role: '',
  quote: '',
  image: '',
}

const listToText = (list = []) => list.join('\n')

const textToList = (text = '') =>
  text
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean)

const appendSettingsUrls = (setSettingsDraft, key, urls) => {
  setSettingsDraft((prev) => ({
    ...prev,
    [key]: listToText([...textToList(prev[key]), ...urls]),
  }))
}

const uploadSettingsFiles = async ({ key, files, sectionLabel, setSaving, setSettingsDraft }) => {
  const selectedFiles = Array.from(files || [])
  if (!selectedFiles.length) return

  setSaving(true)
  try {
    const uploaded = []
    for (const file of selectedFiles) {
      const result = await uploadHomepageImageAsset(file, sectionLabel)
      if (result?.url) uploaded.push(result.url)
    }

    if (uploaded.length) {
      appendSettingsUrls(setSettingsDraft, key, uploaded)
      toast.success(`${uploaded.length} image(s) uploaded`)
    }
  } catch (error) {
    toast.error(error.message || 'Upload failed')
  } finally {
    setSaving(false)
  }
}

const ManagePage = ({ title, description }) => {
  const mode = useMemo(() => getMode(title), [title])
  const [items, setItems] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState(blankEditForm)
  const [homepageSettings, setHomepageSettings] = useState(DEFAULT_HOMEPAGE_SETTINGS)
  const [settingsDraft, setSettingsDraft] = useState({
    heroSlides: listToText(DEFAULT_HOMEPAGE_SETTINGS.heroSlides),
    featuredServices: listToText(DEFAULT_HOMEPAGE_SETTINGS.featuredServices),
    projectImages: listToText(DEFAULT_HOMEPAGE_SETTINGS.projectImages),
    instagramFeed: listToText(DEFAULT_HOMEPAGE_SETTINGS.instagramFeed),
  })

  const loadItems = async () => {
    setLoading(true)
    try {
      if (mode === 'media' || mode === 'videos') {
        const media = await listMedia()
        const filtered = mode === 'videos' ? media.filter((item) => item.type === 'video') : media
        setItems(filtered)
      } else if (mode === 'testimonials') {
        setItems(await listTestimonials())
      } else if (mode === 'leads') {
        setItems(await listLeads())
      } else {
        setItems([])
      }
    } catch (error) {
      toast.error(error.message || 'Failed to load admin data')
      setItems([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadItems()
  }, [mode])

  useEffect(() => {
    if (mode !== 'settings') return undefined

    let mounted = true
    getHomepageSettings()
      .then((settings) => {
        if (!mounted) return
        setHomepageSettings(settings)
        setSettingsDraft({
          heroSlides: listToText(settings.heroSlides),
          featuredServices: listToText(settings.featuredServices),
          projectImages: listToText(settings.projectImages),
          instagramFeed: listToText(settings.instagramFeed),
        })
      })
      .catch((error) => toast.error(error.message || 'Failed to load homepage settings'))

    return () => {
      mounted = false
    }
  }, [mode])

  const filteredItems = useMemo(() => {
    const value = search.toLowerCase()
    if (!value) return items

    return items.filter((item) => {
      const haystack = [item.title, item.category, item.subcategory, item.name, item.role, item.email, item.phone, item.message, item.quote]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return haystack.includes(value)
    })
  }, [items, search])

  const beginEdit = (item) => {
    setEditingId(item.id)
    setEditForm({
      title: item.title || '',
      category: item.category || '',
      subcategory: item.subcategory || '',
      name: item.name || '',
      role: item.role || '',
      quote: item.quote || '',
      image: item.image || '',
    })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditForm(blankEditForm)
  }

  const saveEdit = async () => {
    if (!editingId) return

    setSaving(true)
    try {
      if (mode === 'media' || mode === 'videos') {
        await updateMediaItem(editingId, {
          title: editForm.title,
          category: editForm.category,
          subcategory: editForm.subcategory,
        })
      } else if (mode === 'testimonials') {
        await updateTestimonial(editingId, {
          name: editForm.name,
          role: editForm.role,
          quote: editForm.quote,
          image: editForm.image,
        })
      }
      toast.success('Changes saved')
      cancelEdit()
      await loadItems()
    } catch (error) {
      toast.error(error.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const removeItem = async (item) => {
    if (!window.confirm('Delete this item?')) return

    setSaving(true)
    try {
      if (mode === 'media' || mode === 'videos') {
        await deleteMediaItem(item)
      } else if (mode === 'testimonials') {
        await deleteTestimonial(item.id)
      } else if (mode === 'leads') {
        await deleteLead(item.id)
      }
      toast.success('Deleted successfully')
      await loadItems()
    } catch (error) {
      toast.error(error.message || 'Delete failed')
    } finally {
      setSaving(false)
    }
  }

  const isMediaMode = mode === 'media' || mode === 'videos'
  const isTestimonialsMode = mode === 'testimonials'
  const isLeadsMode = mode === 'leads'

  const saveHomepageEditor = async () => {
    setSaving(true)
    try {
      const updated = await saveHomepageSettings({
        heroSlides: textToList(settingsDraft.heroSlides),
        featuredServices: textToList(settingsDraft.featuredServices),
        projectImages: textToList(settingsDraft.projectImages),
        instagramFeed: textToList(settingsDraft.instagramFeed),
      })
      setHomepageSettings(updated)
      toast.success('Homepage image settings saved')
    } catch (error) {
      toast.error(error.message || 'Failed to save homepage settings')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-white">{title}</h1>
          <p className="mt-3 max-w-3xl text-white/70">{description}</p>
        </div>
        <div className="relative w-full max-w-sm">
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/50" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search..."
            className="input pl-10"
          />
        </div>
      </div>

      {loading ? (
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-8 text-white/70">Loading...</div>
      ) : isMediaMode ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((item) => (
            <article key={item.id} className="glass-card overflow-hidden p-0">
              <div className="aspect-[4/3] bg-black/40">
                {item.type === 'video' ? (
                  <video src={item.url} controls className="h-full w-full object-cover" />
                ) : (
                  <img src={item.url} alt={item.title} className="h-full w-full object-cover" />
                )}
              </div>
              <div className="space-y-3 p-4">
                <div>
                  <h3 className="font-display text-2xl text-white">{item.title}</h3>
                  <p className="text-sm text-white/70">{item.category}{item.subcategory ? ` • ${item.subcategory}` : ''}</p>
                </div>

                {editingId === item.id ? (
                  <div className="space-y-3">
                    <input className="input" value={editForm.title} onChange={(event) => setEditForm((prev) => ({ ...prev, title: event.target.value }))} placeholder="Title" />
                    <select className="input" value={editForm.category} onChange={(event) => setEditForm((prev) => ({ ...prev, category: event.target.value }))}>
                      {serviceGroups.map((group) => (
                        <option key={group.title} value={group.title}>{group.title}</option>
                      ))}
                    </select>
                    <input className="input" value={editForm.subcategory} onChange={(event) => setEditForm((prev) => ({ ...prev, subcategory: event.target.value }))} placeholder="Subcategory" />
                    <div className="flex gap-3">
                      <button onClick={saveEdit} disabled={saving} className="btn-primary flex-1">
                        <FiSave className="mr-2" /> Save
                      </button>
                      <button onClick={cancelEdit} className="btn-secondary flex-1">
                        <FiX className="mr-2" /> Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-3">
                    <button onClick={() => beginEdit(item)} className="btn-secondary flex-1">
                      <FiEdit2 className="mr-2" /> Edit
                    </button>
                    <button onClick={() => removeItem(item)} disabled={saving} className="btn-primary flex-1">
                      <FiTrash2 className="mr-2" /> Delete
                    </button>
                  </div>
                )}
              </div>
            </article>
          ))}
          {!filteredItems.length && (
            <p className="text-sm text-white/70">No media items found. Upload images from the Dashboard first.</p>
          )}
        </div>
      ) : isTestimonialsMode ? (
        <div className="mt-8 grid gap-4 xl:grid-cols-2">
          {filteredItems.map((item) => (
            <article key={item.id} className="glass-card p-5">
              {editingId === item.id ? (
                <div className="space-y-3">
                  <input className="input" value={editForm.name} onChange={(event) => setEditForm((prev) => ({ ...prev, name: event.target.value }))} placeholder="Name" />
                  <input className="input" value={editForm.role} onChange={(event) => setEditForm((prev) => ({ ...prev, role: event.target.value }))} placeholder="Role" />
                  <textarea className="input min-h-[120px]" value={editForm.quote} onChange={(event) => setEditForm((prev) => ({ ...prev, quote: event.target.value }))} placeholder="Quote" />
                  <input className="input" value={editForm.image} onChange={(event) => setEditForm((prev) => ({ ...prev, image: event.target.value }))} placeholder="Image URL" />
                  <div className="flex gap-3">
                    <button onClick={saveEdit} disabled={saving} className="btn-primary flex-1"><FiSave className="mr-2" /> Save</button>
                    <button onClick={cancelEdit} className="btn-secondary flex-1"><FiX className="mr-2" /> Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="font-display text-2xl text-white">{item.name}</h3>
                  <p className="text-sm text-white/70">{item.role}</p>
                  <p className="mt-3 text-sm text-white/80">{item.quote}</p>
                  <div className="mt-4 flex gap-3">
                    <button onClick={() => beginEdit(item)} className="btn-secondary flex-1"><FiEdit2 className="mr-2" /> Edit</button>
                    <button onClick={() => removeItem(item)} disabled={saving} className="btn-primary flex-1"><FiTrash2 className="mr-2" /> Delete</button>
                  </div>
                </>
              )}
            </article>
          ))}
          {!filteredItems.length && <p className="text-sm text-white/70">No testimonials available.</p>}
        </div>
      ) : isLeadsMode ? (
        <div className="mt-8 overflow-auto rounded-2xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-white/70">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Message</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((lead) => (
                <tr key={lead.id} className="border-t border-white/10">
                  <td className="px-4 py-3">{lead.name}</td>
                  <td className="px-4 py-3">{lead.email}</td>
                  <td className="px-4 py-3">{lead.phone}</td>
                  <td className="max-w-sm px-4 py-3 truncate">{lead.message}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => removeItem(lead)} disabled={saving} className="btn-primary">
                      <FiTrash2 className="mr-2" /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!filteredItems.length && <p className="p-4 text-sm text-white/70">No contact leads found.</p>}
        </div>
      ) : mode === 'settings' ? (
        <div className="mt-8 grid gap-6">
          <article className="glass-card p-5">
            <h2 className="font-display text-3xl text-white">Homepage Slider</h2>
            <p className="mt-2 text-sm text-white/70">Upload images or paste URLs. One image per line controls the hero banner rotation.</p>
            <input
              type="file"
              accept="image/*"
              multiple
              className="input mt-4"
              onChange={(event) => uploadSettingsFiles({ key: 'heroSlides', files: event.target.files, sectionLabel: 'hero-slides', setSaving, setSettingsDraft })}
            />
            <textarea
              className="input mt-4 min-h-[140px]"
              value={settingsDraft.heroSlides}
              onChange={(event) => setSettingsDraft((prev) => ({ ...prev, heroSlides: event.target.value }))}
              placeholder="Paste hero slide image URLs here"
            />
          </article>

          <article className="glass-card p-5">
            <h2 className="font-display text-3xl text-white">Featured Service Images</h2>
            <p className="mt-2 text-sm text-white/70">Upload service images or paste URLs. These replace the six feature cards on the home page.</p>
            <input
              type="file"
              accept="image/*"
              multiple
              className="input mt-4"
              onChange={(event) => uploadSettingsFiles({ key: 'featuredServices', files: event.target.files, sectionLabel: 'featured-services', setSaving, setSettingsDraft })}
            />
            <textarea
              className="input mt-4 min-h-[140px]"
              value={settingsDraft.featuredServices}
              onChange={(event) => setSettingsDraft((prev) => ({ ...prev, featuredServices: event.target.value }))}
              placeholder="Paste featured service image URLs here"
            />
          </article>

          <article className="glass-card p-5">
            <h2 className="font-display text-3xl text-white">Immersive Story Images</h2>
            <p className="mt-2 text-sm text-white/70">Upload story images or paste URLs. These replace the visual story section images on the home page.</p>
            <input
              type="file"
              accept="image/*"
              multiple
              className="input mt-4"
              onChange={(event) => uploadSettingsFiles({ key: 'projectImages', files: event.target.files, sectionLabel: 'project-images', setSaving, setSettingsDraft })}
            />
            <textarea
              className="input mt-4 min-h-[140px]"
              value={settingsDraft.projectImages}
              onChange={(event) => setSettingsDraft((prev) => ({ ...prev, projectImages: event.target.value }))}
              placeholder="Paste project image URLs here"
            />
          </article>

          <article className="glass-card p-5">
            <h2 className="font-display text-3xl text-white">Instagram Highlights</h2>
            <p className="mt-2 text-sm text-white/70">Upload your clicked photos or paste URLs. One image per line appears in the highlights grid.</p>
            <input
              type="file"
              accept="image/*"
              multiple
              className="input mt-4"
              onChange={(event) => uploadSettingsFiles({ key: 'instagramFeed', files: event.target.files, sectionLabel: 'instagram-feed', setSaving, setSettingsDraft })}
            />
            <textarea
              className="input mt-4 min-h-[140px]"
              value={settingsDraft.instagramFeed}
              onChange={(event) => setSettingsDraft((prev) => ({ ...prev, instagramFeed: event.target.value }))}
              placeholder="Paste Instagram highlight image URLs here"
            />
          </article>

          <div className="flex flex-wrap items-center gap-3">
            <button onClick={saveHomepageEditor} disabled={saving} className="btn-primary">
              <FiSave className="mr-2" /> {saving ? 'Saving...' : 'Save Homepage Settings'}
            </button>
            <button
              onClick={() => {
                setSettingsDraft({
                  heroSlides: listToText(homepageSettings.heroSlides),
                  featuredServices: listToText(homepageSettings.featuredServices),
                  projectImages: listToText(homepageSettings.projectImages),
                  instagramFeed: listToText(homepageSettings.instagramFeed),
                })
                toast.success('Changes reset')
              }}
              className="btn-secondary"
            >
              Reset Draft
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <article className="glass-card p-4">Update homepage hero and featured service banners.</article>
          <article className="glass-card p-4">Manage color theme, sections, and highlights.</article>
          <article className="glass-card p-4">Connect backend data sources and assets.</article>
        </div>
      )}
    </section>
  )
}

export default ManagePage
