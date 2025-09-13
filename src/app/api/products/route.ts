// src/app/api/products/route.ts

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    const sortBy = searchParams.get('sort_by')
    const minPrice = searchParams.get('min_price')
    const maxPrice = searchParams.get('max_price')
    const brand = searchParams.get('brand')
    const featured = searchParams.get('featured') === 'true'

    const supabase = createClient()
    
    let query = supabase
      .from('products_with_variants')
      .select(`
        *,
        category:categories(*),
        images:product_images(*),
        reviews:reviews(rating)
      `, { count: 'exact' })
      .eq('is_active', true)

    // Filtres
    if (category) {
      query = query.eq('category.slug', category)
    }
    
    if (featured) {
      query = query.eq('is_featured', true)
    }
    
    if (search) {
      query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`)
    }
    
    if (minPrice) {
      query = query.gte('base_price', parseInt(minPrice))
    }
    
    if (maxPrice) {
      query = query.lte('base_price', parseInt(maxPrice))
    }
    
    if (brand) {
      query = query.eq('brand', brand)
    }

    // Tri
    switch (sortBy) {
      case 'price_asc':
        query = query.order('base_price', { ascending: true })
        break
      case 'price_desc':
        query = query.order('base_price', { ascending: false })
        break
      case 'name':
        query = query.order('name', { ascending: true })
        break
      case 'rating':
        // Tri par note moyenne (à implémenter côté DB si besoin)
        query = query.order('created_at', { ascending: false })
        break
      default:
        query = query.order('created_at', { ascending: false })
    }

    // Pagination
    const from = (page - 1) * limit
    const to = from + limit - 1
    
    const { data: products, error, count } = await query.range(from, to)

    if (error) {
      console.error('Error fetching products:', error)
      return NextResponse.json(
        { error: 'Failed to fetch products' },
        { status: 500 }
      )
    }

    // Transformer les données
    const transformedProducts = products?.map((product) => {
      const reviews = product.reviews || []
      const average_rating = reviews.length > 0 
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length 
        : 0
      
      const variants = product.variants ? JSON.parse(product.variants) : []
      const images = product.images || []

      return {
        ...product,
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
    }) || []

    return NextResponse.json({
      products: transformedProducts,
      pagination: {
        page,
        limit,
        total: count || 0,
        total_pages: Math.ceil((count || 0) / limit),
        has_next: to < (count || 0) - 1,
        has_prev: page > 1
      }
    })

  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
