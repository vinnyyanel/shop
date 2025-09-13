// src/components/product/product-card.tsx

"use client"

import Link from 'next/link'
import Image from 'next/image'
import { Heart, Star, ShoppingCart } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { AddToCartButton } from '@/components/ui/add-to-card-button'
import { ProductWithDetails } from '@/lib/types'
import { formatPrice } from '@/lib/utils/format'

interface ProductCardProps {
  product: ProductWithDetails
  variant?: 'default' | 'compact' | 'detailed'
  showQuickAdd?: boolean
  showWishlist?: boolean
  className?: string
}

export function ProductCard({ 
  product, 
  variant = 'default',
  showQuickAdd = true,
  showWishlist = true,
  className = ''
}: ProductCardProps) {
  const primaryImage = product.images?.[0]?.image_url || product.primary_image_url
  const hasDiscount = product.variants.some(v => v.compare_price && v.compare_price > v.price)
  const lowestPrice = product.lowest_price || product.base_price
  const highestPrice = product.highest_price || product.base_price
  const priceRange = lowestPrice !== highestPrice

  return (
    <Card className={`group overflow-hidden border-0 shadow-md card-hover ${className}`}>
      <CardContent className="p-0 relative">
        {/* Image */}
        <Link href={`/products/${product.slug}`} className="block">
          <div className="relative aspect-square overflow-hidden bg-muted">
            {primaryImage ? (
              <Image
                src={primaryImage}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-muted to-muted-foreground/20 flex items-center justify-center">
                <ShoppingCart className="h-12 w-12 text-muted-foreground/50" />
              </div>
            )}
            
            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {product.is_featured && (
                <Badge variant="default" className="text-xs">
                  Coup de cœur
                </Badge>
              )}
              {hasDiscount && (
                <Badge variant="destructive" className="text-xs">
                  -{Math.round((1 - lowestPrice / (product.variants.find(v => v.compare_price)?.compare_price || lowestPrice)) * 100)}%
                </Badge>
              )}
              {!product.in_stock && (
                <Badge variant="outline" className="text-xs bg-background/80">
                  Rupture
                </Badge>
              )}
            </div>

            {/* Wishlist button */}
            {showWishlist && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-3 right-3 h-8 w-8 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-background/80 hover:bg-background"
              >
                <Heart className="h-4 w-4" />
              </Button>
            )}
          </div>
        </Link>

        {/* Content */}
        <div className="p-4 space-y-3">
          <div className="space-y-1">
            <Link 
              href={`/products/${product.slug}`}
              className="block hover:text-primary transition-colors"
            >
              <h3 className="font-medium line-clamp-2 text-sm">
                {product.name}
              </h3>
            </Link>
            
            {product.brand && (
              <p className="text-xs text-muted-foreground uppercase tracking-wide">
                {product.brand}
              </p>
            )}

            {product.short_description && variant === 'detailed' && (
              <p className="text-xs text-muted-foreground line-clamp-2">
                {product.short_description}
              </p>
            )}
          </div>

          {/* Rating */}
          {product.review_count > 0 && (
            <div className="flex items-center gap-1">
              <div className="flex items-center">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs font-medium ml-1">
                  {product.average_rating}
                </span>
              </div>
              <span className="text-xs text-muted-foreground">
                ({product.review_count})
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold">
                  {priceRange 
                    ? `${formatPrice(lowestPrice)} - ${formatPrice(highestPrice)}`
                    : formatPrice(lowestPrice)
                  }
                </span>
                {hasDiscount && (
                  <span className="text-xs text-muted-foreground line-through">
                    {formatPrice(product.variants.find(v => v.compare_price)?.compare_price || 0)}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </CardContent>

      {/* Footer with Add to Cart */}
      {showQuickAdd && (
        <CardFooter className="pt-0 px-4 pb-4">
          <AddToCartButton 
            product={product}
            variant={product.variants[0]} // Premier variant par défaut
            size="sm"
            className="w-full"
            disabled={!product.in_stock}
          >
            {!product.in_stock ? 'Rupture de stock' : 'Ajouter'}
          </AddToCartButton>
        </CardFooter>
      )}
    </Card>
  )
}