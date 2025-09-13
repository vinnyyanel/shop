// src/lib/hooks/use-categories.ts

"use client"

import { useQuery } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { Category } from '@/lib/types'

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async (): Promise<Category[]> => {
      const supabase = createClient()
      
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true })

      if (error) throw error
      
      return data
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
  })
}

export function useFeaturedCategories() {
  return useQuery({
    queryKey: ['featured-categories'],
    queryFn: async () => {
      const supabase = createClient()
      
      const { data, error } = await supabase
        .from('categories')
        .select(`
          *,
          products:products(id)
        `)
        .eq('is_active', true)
        .not('image_url', 'is', null)
        .order('sort_order', { ascending: true })
        .limit(4)

      if (error) throw error
      
      return data.map(category => ({
        ...category,
        products_count: category.products?.length || 0
      }))
    },
    staleTime: 15 * 60 * 1000,
  })
}
