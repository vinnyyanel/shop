// src/components/home/hero-section.tsx (CORRIGÉ - Images)

import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5">
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
      
      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-8 items-center min-h-[600px] py-12 lg:py-20">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit">
                <Sparkles className="mr-1 h-3 w-3" />
                Nouvelle collection
              </Badge>
              
              <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">
                Style moderne,
                <span className="text-gradient block">
                  qualité exceptionnelle
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-md">
                Découvrez notre nouvelle collection automne-hiver. 
                Des pièces uniques, fabriquées avec soin pour vous accompagner au quotidien.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="group">
                <Link href="/products">
                  Découvrir la collection
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              
              <Button asChild variant="outline" size="lg">
                <Link href="/about">
                  En savoir plus
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold">10k+</div>
                <div className="text-sm text-muted-foreground">Clients satisfaits</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold">500+</div>
                <div className="text-sm text-muted-foreground">Produits</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold">4.9</div>
                <div className="text-sm text-muted-foreground">Note moyenne</div>
              </div>
            </div>
          </div>

          {/* Hero Image - CORRIGÉ avec image Unsplash */}
          <div className="relative">
            <div className="relative aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-primary/40">
              <Image
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80"
                alt="Collection mode moderne"
                fill
                className="object-cover"
                priority
              />
              
              {/* Floating badge */}
              <div className="absolute top-6 left-6">
                <Badge className="bg-white text-primary shadow-lg">
                  Livraison gratuite dès 50€
                </Badge>
              </div>
              
              {/* Discount badge */}
              <div className="absolute bottom-6 right-6">
                <Badge variant="destructive" className="text-lg px-4 py-2">
                  -30% sur tout !
                </Badge>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/20 rounded-full blur-xl" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-secondary/30 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}