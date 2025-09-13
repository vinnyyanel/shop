// src/app/api/categories/featured/route.ts

import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  try {
    const supabase = createClient()
    
    const { data: categories, error } = await supabase
      .from('categories')
      .select(`
        *,
        products:products!inner(id)
      `)
      .eq('is_active', true)
      .not('image_url', 'is', null)
      .order('sort_order', { ascending: true })
      .limit(4)

    if (error) {
      console.error('Error fetching featured categories:', error)
      return NextResponse.json(
        { error: 'Failed to fetch featured categories' },
        { status: 500 }
      )
    }

    const transformedCategories = categories.map(category => ({
      ...category,
      products_count: category.products?.length || 0
    }))

    return NextResponse.json({ categories: transformedCategories })

  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
