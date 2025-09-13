// src/components/cart/cart-sheet.tsx

"use client"

import { ShoppingBag, Minus, Plus, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useCartStore } from '@/lib/store/cart-store'
import { formatPrice } from '@/lib/utils/format'
import { CartItemWithDetails } from '@/lib/types'

interface CartSheetProps {
  children: React.ReactNode
}

export function CartSheet({ children }: CartSheetProps) {
  const { 
    items, 
    total_items, 
    subtotal, 
    tax, 
    shipping, 
    total, 
    is_loading,
    updateQuantity,
    removeItem 
  } = useCartStore()

  return (
    <Sheet>
      <SheetTrigger asChild>
        {children}
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            Panier ({total_items})
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full space-y-4">
            <ShoppingBag className="h-12 w-12 text-muted-foreground" />
            <div className="text-center">
              <h3 className="font-medium">Votre panier est vide</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Ajoutez des produits pour commencer vos achats
              </p>
            </div>
            <Button asChild>
              <Link href="/products">Découvrir nos produits</Link>
            </Button>
          </div>
        ) : (
          <div className="flex flex-col h-full">
            {/* Items */}
            <ScrollArea className="flex-1 -mx-6 px-6">
              <div className="space-y-4">
                {items.map((item) => (
                  <CartItem 
                    key={item.id} 
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeItem}
                    isLoading={is_loading}
                  />
                ))}
              </div>
            </ScrollArea>

            {/* Summary */}
            <div className="space-y-4 pt-4">
              <Separator />
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Sous-total</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>TVA</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Livraison</span>
                  <span>
                    {shipping === 0 ? (
                      <Badge variant="secondary">Gratuite</Badge>
                    ) : (
                      formatPrice(shipping)
                    )}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between font-medium">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              <div className="space-y-2">
                <Button asChild className="w-full" size="lg">
                  <Link href="/checkout">
                    Procéder au paiement
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/cart">
                    Voir le panier
                  </Link>
                </Button>
              </div>

              {subtotal < 5000 && (
                <div className="text-center text-sm text-muted-foreground">
                  Ajoutez {formatPrice(5000 - subtotal)} pour la livraison gratuite
                </div>
              )}
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}

// Composant CartItem
interface CartItemProps {
  item: CartItemWithDetails
  onUpdateQuantity: (itemId: string, quantity: number) => void
  onRemove: (itemId: string) => void
  isLoading: boolean
}

function CartItem({ item, onUpdateQuantity, onRemove, isLoading }: CartItemProps) {
  const { product, variant, quantity } = item
  const price = variant?.price || product.base_price

  return (
    <div className="flex space-x-4">
      {/* Image */}
      <div className="relative h-16 w-16 rounded-md overflow-hidden bg-muted">
        <Image
          src={variant?.image_url || product.primary_image_url || '/placeholder.jpg'}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>

      {/* Details */}
      <div className="flex-1 space-y-1">
        <div className="flex justify-between">
          <div className="space-y-1">
            <h4 className="text-sm font-medium leading-none">
              {product.name}
            </h4>
            {variant && (
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                {variant.color && (
                  <div className="flex items-center space-x-1">
                    <div 
                      className="w-3 h-3 rounded-full border border-border"
                      style={{ backgroundColor: variant.color_hex || variant.color }}
                    />
                    <span>{variant.color}</span>
                  </div>
                )}
                {variant.size && (
                  <span>Taille: {variant.size}</span>
                )}
              </div>
            )}
            <div className="text-sm font-medium">
              {formatPrice(price)}
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => onRemove(item.id)}
            disabled={isLoading}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Quantity controls */}
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => onUpdateQuantity(item.id, quantity - 1)}
            disabled={isLoading || quantity <= 1}
          >
            <Minus className="h-3 w-3" />
          </Button>
          
          <span className="w-8 text-center text-sm font-medium">
            {quantity}
          </span>
          
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => onUpdateQuantity(item.id, quantity + 1)}
            disabled={isLoading}
          >
            <Plus className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </div>
  )
}
