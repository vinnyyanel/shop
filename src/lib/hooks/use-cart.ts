// src/lib/hooks/use-cart.ts

"use client"

import { useEffect } from 'react'
import { useCartStore } from '@/lib/store/cart-store'
import { useAuthStore } from '@/lib/store/auth-store'

export function useCart() {
  const cartStore = useCartStore()
  const { isAuthenticated } = useAuthStore()

  // Rafraîchir le panier au changement d'auth
  useEffect(() => {
    if (isAuthenticated) {
      cartStore.refreshCart()
    }
  }, [isAuthenticated])

  return cartStore
}
