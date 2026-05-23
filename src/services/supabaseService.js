import { portfolioSeed, testimonials as localTestimonials } from '../data/content'
import { db } from '../firebase/config'
import { supabase } from '../supabase/client'
import { addDoc, collection, getDocs, orderBy, query, serverTimestamp } from 'firebase/firestore'

const MEDIA_BUCKET = import.meta.env.VITE_SUPABASE_MEDIA_BUCKET || 'media'
const CONTACT_COLLECTION = 'contact_leads'
const TESTIMONIALS_COLLECTION = 'testimonials'
const HOMEPAGE_SETTINGS_KEY = 'homepage_settings'

export const DEFAULT_HOMEPAGE_SETTINGS = {
  heroSlides: [
    'https://images.unsplash.com/photo-1472653525502-f9c681f9c3c7?auto=format&fit=crop&w=2100&q=80',
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2100&q=80',
    'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=2100&q=80',
  ],
  featuredServiceImages: [
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80',
  ],
  projectImages: [
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
  ],
  instagramFeed: [
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1506629905607-56c0f3379f84?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?auto=format&fit=crop&w=600&q=80',
  ],
}

const mapFirestoreLead = (id, payload) => {
  const createdAt = payload.created_at?.toDate ? payload.created_at.toDate().toISOString() : payload.created_at || null
  return {
    id,
    name: payload.name || '',
    email: payload.email || '',
    phone: payload.phone || '',
    message: payload.message || '',
    created_at: createdAt,
  }
}

const saveLeadToFirestore = async (payload) => {
  if (!db) throw new Error('Firebase Firestore is not configured')

  await addDoc(collection(db, CONTACT_COLLECTION), {
    ...payload,
    created_at: serverTimestamp(),
  })

  return { success: true }
}

const listLeadsFromFirestore = async () => {
  if (!db) return []

  const q = query(collection(db, CONTACT_COLLECTION), orderBy('created_at', 'desc'))
  const snapshot = await getDocs(q)
  return snapshot.docs.map((doc) => mapFirestoreLead(doc.id, doc.data()))
}

const inferStoragePath = (item) => {
  if (item?.storage_path) return item.storage_path
  const url = item?.url || item?.thumb
  if (!url) return null

  try {
    const parsed = new URL(url)
    const marker = `/storage/v1/object/public/${MEDIA_BUCKET}/`
    const index = parsed.pathname.indexOf(marker)
    if (index >= 0) return decodeURIComponent(parsed.pathname.slice(index + marker.length))
  } catch {
    return null
  }

  return null
}

const normalizeHomepageSettings = (settings = {}) => ({
  heroSlides: Array.isArray(settings.heroSlides) && settings.heroSlides.length ? settings.heroSlides : DEFAULT_HOMEPAGE_SETTINGS.heroSlides,
  featuredServices:
    Array.isArray(settings.featuredServices) && settings.featuredServices.length
      ? settings.featuredServices
      : DEFAULT_HOMEPAGE_SETTINGS.featuredServices,
  projectImages:
    Array.isArray(settings.projectImages) && settings.projectImages.length ? settings.projectImages : DEFAULT_HOMEPAGE_SETTINGS.projectImages,
  instagramFeed:
    Array.isArray(settings.instagramFeed) && settings.instagramFeed.length ? settings.instagramFeed : DEFAULT_HOMEPAGE_SETTINGS.instagramFeed,
})

const readLocalHomepageSettings = () => {
  try {
    const raw = localStorage.getItem(HOMEPAGE_SETTINGS_KEY)
    if (!raw) return DEFAULT_HOMEPAGE_SETTINGS
    return normalizeHomepageSettings(JSON.parse(raw))
  } catch {
    return DEFAULT_HOMEPAGE_SETTINGS
  }
}

const writeLocalHomepageSettings = (settings) => {
  try {
    localStorage.setItem(HOMEPAGE_SETTINGS_KEY, JSON.stringify(settings))
  } catch {
    // ignore localStorage errors
  }
}

const fileToDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(new Error('Unable to read file'))
    reader.readAsDataURL(file)
  })

export const uploadHomepageImageAsset = async (file, section = 'homepage') => {
  if (!file) throw new Error('No file selected')

  if (!supabase) {
    const dataUrl = await fileToDataUrl(file)
    return { url: dataUrl, storage_path: null }
  }

  const safeSection = section.toLowerCase().replace(/\s+/g, '-')
  const safeName = file.name.replace(/\s+/g, '-')
  const path = `${safeSection}/${Date.now()}-${safeName}`
  const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(path, file, { upsert: true })
  if (error) throw error

  const publicUrl = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path)?.data?.publicUrl
  return { url: publicUrl, storage_path: path }
}

export const fetchPortfolioMedia = async () => {
  if (!supabase) return portfolioSeed

  const { data, error } = await supabase
    .from('media')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export const fetchTestimonials = async () => {
  if (!supabase) return localTestimonials

  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export const saveContactLead = async (payload) => {
  if (!supabase) return saveLeadToFirestore(payload)

  const { error } = await supabase.from('contact_leads').insert(payload)
  if (error) {
    // Fallback to Firestore if Supabase RLS/policies are not ready yet.
    if (db) return saveLeadToFirestore(payload)
    throw error
  }

  return { success: true }
}

export const uploadMedia = async (file, path, payload = {}) => {
  if (!supabase) throw new Error('Supabase is not configured')

  const { data, error } = await supabase.storage.from(MEDIA_BUCKET).upload(path, file, { upsert: true })
  if (error) throw error

  const publicUrl = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path)?.data?.publicUrl
  const type = file.type.startsWith('video') ? 'video' : 'image'
  const mediaPayload = {
    title: payload.title || file.name,
    category: payload.category || 'General',
    subcategory: payload.subcategory || null,
    type,
    url: publicUrl,
    storage_path: path,
    thumb: type === 'video' ? payload.thumb || publicUrl : null,
  }

  // Insert metadata if table supports these fields.
  const { error: mediaInsertError } = await supabase.from('media').insert(mediaPayload)
  if (mediaInsertError) {
    console.warn('Media metadata insert failed:', mediaInsertError.message)
  }

  return data
}

export const listLeads = async () => {
  if (!supabase) return listLeadsFromFirestore()

  const { data, error } = await supabase.from('contact_leads').select('*').order('created_at', { ascending: false })
  if (error) {
    if (db) return listLeadsFromFirestore()
    throw error
  }

  return data
}

export const deleteLead = async (id) => {
  if (!supabase) throw new Error('Supabase is not configured')

  const { error } = await supabase.from('contact_leads').delete().eq('id', id)
  if (error) throw error
  return { success: true }
}

export const listMedia = async () => {
  if (!supabase) return portfolioSeed

  const { data, error } = await supabase.from('media').select('*').order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export const updateMediaItem = async (id, updates) => {
  if (!supabase) throw new Error('Supabase is not configured')

  const { error } = await supabase.from('media').update(updates).eq('id', id)
  if (error) throw error
  return { success: true }
}

export const deleteMediaItem = async (item) => {
  if (!supabase) throw new Error('Supabase is not configured')

  const storagePath = inferStoragePath(item)
  if (storagePath) {
    const { error: storageError } = await supabase.storage.from(MEDIA_BUCKET).remove([storagePath])
    if (storageError) throw storageError
  }

  const { error } = await supabase.from('media').delete().eq('id', item.id)
  if (error) throw error
  return { success: true }
}

export const listTestimonials = async () => {
  if (!supabase) return localTestimonials

  const { data, error } = await supabase.from(TESTIMONIALS_COLLECTION).select('*').order('created_at', { ascending: false })
  if (error) return localTestimonials
  return data
}

export const getHomepageSettings = async () => {
  if (!supabase) return readLocalHomepageSettings()

  const { data, error } = await supabase
    .from('site_settings')
    .select('value')
    .eq('key', HOMEPAGE_SETTINGS_KEY)
    .maybeSingle()

  if (error || !data?.value) return DEFAULT_HOMEPAGE_SETTINGS
  return normalizeHomepageSettings(data.value)
}

export const saveHomepageSettings = async (settings) => {
  const normalized = normalizeHomepageSettings(settings)

  if (!supabase) {
    writeLocalHomepageSettings(normalized)
    return normalized
  }

  const { error } = await supabase
    .from('site_settings')
    .upsert({ key: HOMEPAGE_SETTINGS_KEY, value: normalized, updated_at: new Date().toISOString() })

  if (error) throw error
  return normalized
}

export const updateTestimonial = async (id, updates) => {
  if (!supabase) throw new Error('Supabase is not configured')

  const { error } = await supabase.from(TESTIMONIALS_COLLECTION).update(updates).eq('id', id)
  if (error) throw error
  return { success: true }
}

export const deleteTestimonial = async (id) => {
  if (!supabase) throw new Error('Supabase is not configured')

  const { error } = await supabase.from(TESTIMONIALS_COLLECTION).delete().eq('id', id)
  if (error) throw error
  return { success: true }
}
