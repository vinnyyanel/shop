// src/app/api/categories/route.ts

import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  try {
    const supabase = createClient()
    
    const { data: categories, error } = await supabase
      .from('categories')
      .select(`
        *,
        products:products(id)
      `)
      .eq('is_active', true)
      .order('sort_order', { ascending: true })

    if (error) {
      console.error('Error fetching categories:', error)
      return NextResponse.json(
        { error: 'Failed to fetch categories' },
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
