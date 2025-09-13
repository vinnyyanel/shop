// src/components/home/featured-products.tsx

"use client"

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProductGrid } from '@/components/product/product-grid'
import { ProductGridSkeleton } from '@/components/product/product-grid-skeleton'
import { useFeaturedProducts } from '@/lib/hooks/use-products'

export function FeaturedProducts() {
  const { data: products, isLoading, error } = useFeaturedProducts()

  if (error) {
    return (
      <section className="section-padding bg-muted/30">
        <div className="container">
          <div className="text-center py-12">
            <p className="text-muted-foreground">Erreur lors du chargement des produits</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-padding bg-muted/30">
      <div className="container">
        <div className="flex items-center justify-between mb-12">
          <div className="space-y-4">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Nos coups de cœur
            </h2>
            <p className="text-lg text-muted-foreground">
              Une sélection de nos produits les plus populaires
            </p>
          </div>
          
          <Button asChild variant="outline" className="hidden md:flex">
            <Link href="/products">
              Voir tout
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {isLoading ? (
          <ProductGridSkeleton count={8} />
        ) : products && products.length > 0 ? (
          <ProductGrid products={products} />
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Aucun produit mis en avant pour le moment</p>
          </div>
        )}

        <div className="text-center mt-12">
          <Button asChild size="lg">
            <Link href="/products">
              Découvrir tous nos produits
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
