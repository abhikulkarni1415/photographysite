import { createClient } from '@supabase/supabase-js'

const sanitizeSupabaseUrl = (url) => {
	if (!url) return ''

	return url
		.trim()
		.replace(/\/+$/, '')
		.replace(/\/rest\/v1$/i, '')
		.replace(/\/storage\/v1$/i, '')
}

const supabaseUrl = sanitizeSupabaseUrl(import.meta.env.VITE_SUPABASE_URL)
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null
