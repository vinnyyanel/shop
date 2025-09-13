// src/lib/supabase/client.ts (CORRIGÉ)

import { createClient } from '@supabase/supabase-js'
import { Database } from './types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Singleton pattern pour éviter les instances multiples
let supabaseClient: ReturnType<typeof createClient<Database>> | null = null

export function createClientComponentClient() {
  // Créer une seule instance et la réutiliser
  if (!supabaseClient) {
    supabaseClient = createClient<Database>(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      },
    })
  }
  
  return supabaseClient
}

// Export par défaut pour compatibilité
export { createClientComponentClient as createClient }