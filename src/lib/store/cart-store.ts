// src/lib/store/cart-store.ts

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { createClient } from '@/lib/supabase/client'
import { CartState, CartActions, CartItemWithDetails, ProductWithDetails, ProductVariant } from '@/lib/types'
import { toast } from 'sonner'

interface CartStore extends CartState, CartActions {}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      // État initial
      items: [],
      total_items: 0,
      subtotal: 0,
      tax: 0,
      shipping: 0,
      total: 0,
      is_loading: false,
      error: undefined,

      // Actions
      addItem: async (product: ProductWithDetails, variant?: ProductVariant, quantity = 1) => {
        set({ is_loading: true, error: undefined })
        
        try {
          const supabase = createClient()
          const { data: { user } } = await supabase.auth.getUser()
          
          if (!user) {
            // Ajout local pour les utilisateurs non connectés
            const currentItems = get().items
            const existingItemIndex = currentItems.findIndex(
              item => item.product.id === product.id && 
              item.variant?.id === variant?.id
            )

            let newItems: CartItemWithDetails[]

            if (existingItemIndex >= 0) {
              // Mettre à jour la quantité
              newItems = currentItems.map((item, index) =>
                index === existingItemIndex
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              )
            } else {
              // Ajouter nouvel item
              const newItem: CartItemWithDetails = {
                id: `temp-${Date.now()}`,
                user_id: 'guest',
                product_id: product.id,
                variant_id: variant?.id || null,
                quantity,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
                product,
                variant,
                total_price: (variant?.price || product.base_price) * quantity
              }
              newItems = [...currentItems, newItem]
            }

            const totals = calculateTotals(newItems)
            set({ 
              items: newItems,
              ...totals,
              is_loading: false
            })

            toast.success(`${product.name} ajouté au panier`)
            return
          }

          // Utilisateur connecté - synchroniser avec Supabase
          const { data, error } = await supabase
            .from('cart_items')
            .upsert({
              user_id: user.id,
              product_id: product.id,
              variant_id: variant?.id || null,
              quantity
            }, {
              onConflict: 'user_id,product_id,variant_id'
            })
            .select(`
              *,
              product:products(*),
              variant:product_variants(*)
            `)

          if (error) throw error

          await get().refreshCart()
          
          toast.success(`${product.name} ajouté au panier`)

        } catch (error) {
          console.error('Erreur ajout panier:', error)
          set({ 
            error: 'Erreur lors de l\'ajout au panier',
            is_loading: false 
          })
          
          toast.error('Impossible d\'ajouter le produit au panier')
        }
      },

      removeItem: async (itemId: string) => {
        set({ is_loading: true, error: undefined })
        
        try {
          const supabase = createClient()
          const { data: { user } } = await supabase.auth.getUser()
          
          if (!user) {
            // Suppression locale
            const newItems = get().items.filter(item => item.id !== itemId)
            const totals = calculateTotals(newItems)
            set({ 
              items: newItems,
              ...totals,
              is_loading: false
            })
            return
          }

          const { error } = await supabase
            .from('cart_items')
            .delete()
            .eq('id', itemId)

          if (error) throw error

          await get().refreshCart()
          
          toast.success('Produit retiré du panier')

        } catch (error) {
          console.error('Erreur suppression panier:', error)
          set({ 
            error: 'Erreur lors de la suppression',
            is_loading: false 
          })
          
          toast.error('Impossible de supprimer le produit')
        }
      },

      updateQuantity: async (itemId: string, quantity: number) => {
        if (quantity <= 0) {
          return get().removeItem(itemId)
        }

        set({ is_loading: true, error: undefined })
        
        try {
          const supabase = createClient()
          const { data: { user } } = await supabase.auth.getUser()
          
          if (!user) {
            // Mise à jour locale
            const newItems = get().items.map(item =>
              item.id === itemId
                ? { ...item, quantity, total_price: (item.variant?.price || item.product.base_price) * quantity }
                : item
            )
            const totals = calculateTotals(newItems)
            set({ 
              items: newItems,
              ...totals,
              is_loading: false
            })
            return
          }

          const { error } = await supabase
            .from('cart_items')
            .update({ quantity })
            .eq('id', itemId)

          if (error) throw error

          await get().refreshCart()

        } catch (error) {
          console.error('Erreur mise à jour quantité:', error)
          set({ 
            error: 'Erreur lors de la mise à jour',
            is_loading: false 
          })
          
          toast.error('Impossible de mettre à jour la quantité')
        }
      },

      clearCart: async () => {
        set({ is_loading: true, error: undefined })
        
        try {
          const supabase = createClient()
          const { data: { user } } = await supabase.auth.getUser()
          
          if (!user) {
            // Nettoyage local
            set({ 
              items: [],
              total_items: 0,
              subtotal: 0,
              tax: 0,
              shipping: 0,
              total: 0,
              is_loading: false
            })
            return
          }

          const { error } = await supabase
            .from('cart_items')
            .delete()
            .eq('user_id', user.id)

          if (error) throw error

          set({ 
            items: [],
            total_items: 0,
            subtotal: 0,
            tax: 0,
            shipping: 0,
            total: 0,
            is_loading: false
          })

          toast.success('Panier vidé')

        } catch (error) {
          console.error('Erreur nettoyage panier:', error)
          set({ 
            error: 'Erreur lors du nettoyage',
            is_loading: false 
          })
        }
      },

      refreshCart: async () => {
        set({ is_loading: true, error: undefined })
        
        try {
          const supabase = createClient()
          const { data: { user } } = await supabase.auth.getUser()
          
          if (!user) {
            // Pour les invités, on garde le panier local
            set({ is_loading: false })
            return
          }

          const { data: cartItems, error } = await supabase
            .from('cart_items')
            .select(`
              *,
              product:products(*),
              variant:product_variants(*)
            `)
            .eq('user_id', user.id)

          if (error) throw error

          const itemsWithDetails: CartItemWithDetails[] = cartItems.map(item => ({
            ...item,
            product: item.product as ProductWithDetails,
            variant: item.variant as ProductVariant,
            total_price: (item.variant?.price || item.product.base_price) * item.quantity
          }))

          const totals = calculateTotals(itemsWithDetails)
          set({ 
            items: itemsWithDetails,
            ...totals,
            is_loading: false
          })

        } catch (error) {
          console.error('Erreur rafraîchissement panier:', error)
          set({ 
            error: 'Erreur lors du rafraîchissement',
            is_loading: false 
          })
        }
      }
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ 
        items: state.items,
        total_items: state.total_items,
        subtotal: state.subtotal,
        tax: state.tax,
        shipping: state.shipping,
        total: state.total
      })
    }
  )
)

// Fonction utilitaire pour calculer les totaux
function calculateTotals(items: CartItemWithDetails[]) {
  const subtotal = items.reduce((sum, item) => sum + item.total_price, 0)
  const total_items = items.reduce((sum, item) => sum + item.quantity, 0)
  const tax = subtotal * 0.20 // 20% de TVA
  const shipping = subtotal > 5000 ? 0 : 500 // Livraison gratuite au-dessus de 50€
  const total = subtotal + tax + shipping

  return {
    total_items,
    subtotal: Math.round(subtotal),
    tax: Math.round(tax),
    shipping: Math.round(shipping),
    total: Math.round(total)
  }
}