// src/lib/utils/constants.ts

export const PRODUCT_ROUTES = {
  LIST: '/products',
  DETAIL: (slug: string) => `/products/${slug}`,
  CATEGORY: (slug: string) => `/categories/${slug}`,
} as const

export const API_ROUTES = {
  PRODUCTS: '/api/products',
  CATEGORIES: '/api/categories',
  CART: '/api/cart',
  AUTH: '/api/auth',
} as const

export const QUERY_KEYS = {
  PRODUCTS: 'products',
  PRODUCT: 'product',
  CATEGORIES: 'categories',
  FEATURED_CATEGORIES: 'featured-categories',
  CART: 'cart',
  USER: 'user',
} as const

export const PAGINATION = {
  DEFAULT_LIMIT: 12,
  MAX_LIMIT: 50,
  DEFAULT_PAGE: 1,
} as const

export const PRICE_RANGES = [
  { label: 'Moins de 25€', min: 0, max: 2500 },
  { label: '25€ - 50€', min: 2500, max: 5000 },
  { label: '50€ - 100€', min: 5000, max: 10000 },
  { label: '100€ - 200€', min: 10000, max: 20000 },
  { label: 'Plus de 200€', min: 20000, max: null },
] as const

export const SORT_OPTIONS = [
  { value: 'created_at', label: 'Nouveautés' },
  { value: 'name', label: 'Nom A-Z' },
  { value: 'price_asc', label: 'Prix croissant' },
  { value: 'price_desc', label: 'Prix décroissant' },
  { value: 'rating', label: 'Mieux notés' },
] as const