// src/lib/types/frontend.ts

import { Tables, Database } from '@/lib/supabase/types'

// Types de base depuis Supabase
export type Product = Tables<'products'>
export type ProductVariant = Tables<'product_variants'>
export type Category = Tables<'categories'>
export type CartItem = Tables<'cart_items'>
export type Order = Tables<'orders'>
export type OrderItem = Tables<'order_items'>
export type Review = Tables<'reviews'>
export type Profile = Tables<'profiles'>
export type Address = Tables<'addresses'>
export type ProductImage = Tables<'product_images'>

// Types enrichis pour le frontend
export interface ProductWithDetails extends Product {
  category?: Category
  images: ProductImage[]
  variants: ProductVariant[]
  reviews: Review[]
  average_rating?: number
  review_count?: number
  in_stock?: boolean
  lowest_price?: number
  highest_price?: number
}

export interface CartItemWithDetails extends CartItem {
  product: ProductWithDetails
  variant?: ProductVariant
  total_price: number
}

export interface OrderWithDetails extends Order {
  items: OrderItem[]
  user?: Profile
  item_count: number
  formatted_total: string
  status_color: string
}

// Types pour les filtres de produits
export interface ProductFilters {
  category?: string
  min_price?: number
  max_price?: number
  brand?: string
  in_stock?: boolean
  is_featured?: boolean
  search?: string
  sort_by?: 'name' | 'price_asc' | 'price_desc' | 'created_at' | 'rating'
  page?: number
  limit?: number
}

export interface ProductSearchResult {
  products: ProductWithDetails[]
  total_count: number
  page: number
  total_pages: number
  has_next: boolean
  has_prev: boolean
}

// Types pour le panier
export interface CartState {
  items: CartItemWithDetails[]
  total_items: number
  subtotal: number
  tax: number
  shipping: number
  total: number
  is_loading: boolean
  error?: string
}

export interface CartActions {
  addItem: (product: ProductWithDetails, variant?: ProductVariant, quantity?: number) => Promise<void>
  removeItem: (itemId: string) => Promise<void>
  updateQuantity: (itemId: string, quantity: number) => Promise<void>
  clearCart: () => Promise<void>
  refreshCart: () => Promise<void>
}

// Types pour l'authentification
export interface User extends Profile {
  addresses: Address[]
  orders: OrderWithDetails[]
  cart_items: CartItemWithDetails[]
  review_count: number
}

export interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  error?: string
}

export interface AuthActions {
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, firstName: string, lastName: string) => Promise<void>
  signOut: () => Promise<void>
  updateProfile: (data: Partial<Profile>) => Promise<void>
  refreshUser: () => Promise<void>
}

// Types pour les formulaires
export interface LoginFormData {
  email: string
  password: string
  remember?: boolean
}

export interface RegisterFormData {
  email: string
  password: string
  confirmPassword: string
  firstName: string
  lastName: string
  acceptTerms: boolean
  newsletter?: boolean
}

export interface AddressFormData {
  type: 'shipping' | 'billing'
  firstName: string
  lastName: string
  company?: string
  addressLine1: string
  addressLine2?: string
  city: string
  state?: string
  postalCode: string
  country: string
  phone?: string
  isDefault: boolean
}

export interface CheckoutFormData {
  email?: string
  billing_address: AddressFormData
  shipping_address: AddressFormData
  shipping_method: string
  payment_method: string
  customer_notes?: string
  newsletter?: boolean
  same_as_billing: boolean
}

export interface ReviewFormData {
  rating: number
  title?: string
  comment?: string
  recommend?: boolean
}

// Types pour les états de chargement
export interface LoadingState {
  isLoading: boolean
  error?: string
  success?: boolean
}

export interface ApiResponse<T> {
  data?: T
  error?: string
  success: boolean
  message?: string
}

// Types pour les notifications
export interface ToastData {
  id?: string
  title?: string
  description: string
  type: 'success' | 'error' | 'warning' | 'info'
  duration?: number
  action?: {
    label: string
    onClick: () => void
  }
}

// Types pour la navigation
export interface NavItem {
  title: string
  href: string
  description?: string
  icon?: string
  children?: NavItem[]
  featured?: boolean
}

export interface Breadcrumb {
  title: string
  href: string
  current?: boolean
}

// Types pour les méta-données SEO
export interface SEOData {
  title: string
  description: string
  keywords?: string[]
  canonical?: string
  og_title?: string
  og_description?: string
  og_image?: string
  twitter_title?: string
  twitter_description?: string
  twitter_image?: string
}

// Types pour les statistiques (admin)
export interface DashboardStats {
  total_orders: number
  total_revenue: number
  total_customers: number
  total_products: number
  orders_today: number
  revenue_today: number
  pending_orders: number
  low_stock_products: number
}

export interface SalesData {
  date: string
  revenue: number
  orders: number
  customers: number
}

// Types pour les constantes
export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
} as const

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  FAILED: 'failed',
  REFUNDED: 'refunded'
} as const

export const USER_ROLES = {
  CUSTOMER: 'customer',
  ADMIN: 'admin',
  MODERATOR: 'moderator'
} as const

export const ADDRESS_TYPES = {
  SHIPPING: 'shipping',
  BILLING: 'billing'
} as const

// Types pour les utilitaires
export type OrderStatus = keyof typeof ORDER_STATUS
export type PaymentStatus = keyof typeof PAYMENT_STATUS
export type UserRole = keyof typeof USER_ROLES
export type AddressType = keyof typeof ADDRESS_TYPES

// Types pour les hooks personnalisés
export interface UseProductsOptions extends ProductFilters {
  enabled?: boolean
  refetchOnWindowFocus?: boolean
}

export interface UseCartOptions {
  enabled?: boolean
  refetchInterval?: number
}

export interface UseOrdersOptions {
  userId?: string
  status?: OrderStatus
  limit?: number
  enabled?: boolean
}

// Types pour les composants
export interface ProductCardProps {
  product: ProductWithDetails
  variant?: 'default' | 'compact' | 'detailed'
  showQuickAdd?: boolean
  showWishlist?: boolean
  className?: string
}

export interface ButtonProps {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  loading?: boolean
  disabled?: boolean
  className?: string
  children: React.ReactNode
  onClick?: () => void
}

// Export des types Supabase originaux pour usage direct
export type { Database, Tables }

// Helpers pour les types
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

export type WithId<T> = T & { id: string }

export type WithTimestamps<T> = T & {
  created_at: string
  updated_at: string
}