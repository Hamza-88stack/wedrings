import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Database table names
export const TABLES = {
  PROFILES: 'profiles',
  MATCHES: 'matches',
  MESSAGES: 'messages',
  INTERESTS: 'interests',
  PHOTOS: 'photos',
  PREFERENCES: 'preferences',
  SUBSCRIPTIONS: 'subscriptions'
}
