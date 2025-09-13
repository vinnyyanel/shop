// src/lib/hooks/use-products.ts

"use client"

import { useQuery } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { ProductWithDetails, ProductFilters } from '@/lib/types'

export function useProducts(filters?: ProductFilters) {
  return useQuery({
    queryKey: ['products', filters],
    queryFn: async (): Promise<ProductWithDetails[]> => {
      const supabase = createClient()
      
      let query = supabase
        .from('products_with_variants')
        .select(`
          *,
          category:categories(*),
          images:product_images(*),
          reviews:reviews(rating)
        `)
        .eq('is_active', true)

      // Appliquer les filtres
      if (filters?.category) {
        query = query.eq('category.slug', filters.category)
      }
      
      if (filters?.is_featured) {
        query = query.eq('is_featured', true)
      }
      
      if (filters?.search) {
        query = query.or(`name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`)
      }
      
      if (filters?.min_price) {
        query = query.gte('base_price', filters.min_price)
      }
      
      if (filters?.max_price) {
        query = query.lte('base_price', filters.max_price)
      }
      
      if (filters?.brand) {
        query = query.eq('brand', filters.brand)
      }

      // Tri
      switch (filters?.sort_by) {
        case 'price_asc':
          query = query.order('base_price', { ascending: true })
          break
        case 'price_desc':
          query = query.order('base_price', { ascending: false })
          break
        case 'name':
          query = query.order('name', { ascending: true })
          break
        case 'created_at':
          query = query.order('created_at', { ascending: false })
          break
        default:
          query = query.order('created_at', { ascending: false })
      }

      // Pagination
      const page = filters?.page || 1
      const limit = filters?.limit || 12
      const from = (page - 1) * limit
      const to = from + limit - 1
      
      query = query.range(from, to)

      const { data, error } = await query

      if (error) throw error

      // Transformer les données pour ajouter les infos calculées
      return data.map((product): ProductWithDetails => {
        const reviews = product.reviews || []
        const average_rating = reviews.length > 0 
          ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length 
          : 0
        
        const variants = product.variants ? JSON.parse(product.variants) : []
        const images = product.images || []

        return {
          ...product,
          category: product.category,
          images: images.sort((a, b) => a.sort_order - b.sort_order),
          variants: variants,
          reviews: reviews,
          average_rating: Math.round(average_rating * 10) / 10,
          review_count: reviews.length,
          in_stock: variants.length > 0 
            ? variants.some(v => v.inventory_quantity > 0)
            : true,
          lowest_price: variants.length > 0 
            ? Math.min(...variants.map(v => v.price))
            : product.base_price,
          highest_price: variants.length > 0 
            ? Math.max(...variants.map(v => v.price))
            : product.base_price
        }
      })
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  })
}

export function useFeaturedProducts() {
  return useProducts({ is_featured: true, limit: 8 })
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: async (): Promise<ProductWithDetails | null> => {
      const supabase = createClient()
      
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          category:categories(*),
          images:product_images(*),
          variants:product_variants(*),
          reviews:reviews(*, profiles(*))
        `)
        .eq('slug', slug)
        .eq('is_active', true)
        .single()

      if (error) {
        if (error.code === 'PGRST116') return null // Not found
        throw error
      }

      const reviews = data.reviews || []
      const average_rating = reviews.length > 0 
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length 
        : 0
      
      return {
        ...data,
        category: data.category,
        images: (data.images || []).sort((a, b) => a.sort_order - b.sort_order),
        variants: (data.variants || []).sort((a, b) => a.sort_order - b.sort_order),
        reviews: reviews,
        average_rating: Math.round(average_rating * 10) / 10,
        review_count: reviews.length,
        in_stock: data.variants ? data.variants.some(v => v.inventory_quantity > 0) : true,
        lowest_price: data.variants.length > 0 
          ? Math.min(...data.variants.map(v => v.price))
          : data.base_price,
        highest_price: data.variants.length > 0 
          ? Math.max(...data.variants.map(v => v.price))
          : data.base_price
      }
    },
    enabled: !!slug,
  })
}