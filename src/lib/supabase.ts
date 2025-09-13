import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

// Helper simple pour récupérer les produits
export async function getProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .limit(20)
  
  if (error) {
    console.error('Erreur produits:', error)
    return []
  }
  
  return data || []
}

// Helper simple pour récupérer les catégories
export async function getCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .limit(10)
  
  if (error) {
    console.error('Erreur catégories:', error)
    return []
  }
  
  return data || []
}