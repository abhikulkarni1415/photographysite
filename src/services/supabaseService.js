import { portfolioSeed, testimonials as localTestimonials } from '../data/content'
import { supabase } from '../supabase/client'

const MEDIA_BUCKET = import.meta.env.VITE_SUPABASE_MEDIA_BUCKET || 'media'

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
  if (!supabase) return { success: true }

  const { error } = await supabase.from('contact_leads').insert(payload)
  if (error) throw error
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
    thumb: type === 'video' ? payload.thumb || publicUrl : null,
  }

  // Insert metadata if table supports these fields.
  await supabase.from('media').insert(mediaPayload).throwOnError().catch(() => null)

  return data
}

export const listLeads = async () => {
  if (!supabase) return []

  const { data, error } = await supabase.from('contact_leads').select('*').order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export const listMedia = async () => {
  if (!supabase) return portfolioSeed

  const { data, error } = await supabase.from('media').select('*').order('created_at', { ascending: false })
  if (error) throw error
  return data
}
