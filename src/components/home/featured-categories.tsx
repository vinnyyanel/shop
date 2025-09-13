// src/components/home/featured-categories.tsx

"use client"

import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Loader2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useFeaturedCategories } from '@/lib/hooks/use-categories'

export function FeaturedCategories() {
  const { data: categories, isLoading, error } = useFeaturedCategories()

  if (error) {
    return (
      <section className="section-padding">
        <div className="container">
          <div className="text-center py-12">
            <p className="text-muted-foreground">Erreur lors du chargement des catégories</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-padding">
      <div className="container">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold">
            Explorez nos catégories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trouvez exactement ce que vous cherchez dans nos différentes gammes de produits
          </p>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <CardContent className="p-0">
                  <Skeleton className="aspect-square w-full" />
                  <div className="p-4 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories?.map((category) => (
              <Link key={category.id} href={`/categories/${category.slug}`} className="group">
                <Card className="overflow-hidden border-0 shadow-md card-hover">
                  <CardContent className="p-0">
                    <div className="relative aspect-square overflow-hidden">
                      {category.image_url ? (
                        <Image
                          src={category.image_url}
                          alt={category.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
                          <span className="text-2xl font-bold text-primary/60">
                            {category.name.charAt(0)}
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h3 className="font-semibold text-lg mb-1">
                          {category.name}
                        </h3>
                        {category.description && (
                          <p className="text-sm opacity-90 mb-2 line-clamp-2">
                            {category.description}
                          </p>
                        )}
                        <div className="flex items-center justify-between">
                          <span className="text-xs opacity-75">
                            {category.products_count} produit{category.products_count !== 1 ? 's' : ''}
                          </span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
