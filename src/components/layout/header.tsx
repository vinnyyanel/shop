"use client"

import Link from 'next/link'
import { useState } from 'react'
import { Search, ShoppingCart, User, Menu, Heart, Phone, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Badge } from '@/components/ui/badge'
import { useCartStore } from '@/lib/store/cart-store'
import { useAuthStore } from '@/lib/store/auth-store'
import { Navigation } from './navigation'
import { UserDropdown } from './user-dropdown'
import { CartSheet } from '../cart/cart-sheet'
import { ThemeToggle } from '@/components/providers/theme-toggle'

export function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { total_items } = useCartStore()
  const { isAuthenticated, user } = useAuthStore()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Top bar - Contact info */}
      <div className="border-b border-border/40 bg-muted/30">
        <div className="container flex h-9 items-center justify-between text-xs">
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-1">
              <Phone className="h-3 w-3" />
              <span>+33 1 23 45 67 89</span>
            </div>
            <div className="hidden md:flex items-center gap-1">
              <Mail className="h-3 w-3" />
              <span>contact@monshop.fr</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">Livraison gratuite dès 50€</span>
            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container flex h-16 items-center justify-between">
        {/* Mobile menu trigger */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80">
            <div className="flex flex-col space-y-4 mt-6">
              <Navigation mobile onLinkClick={() => setMobileMenuOpen(false)} />
              {!isAuthenticated && (
                <div className="flex flex-col space-y-2 pt-4 border-t">
                  <Button asChild variant="outline" className="justify-start">
                    <Link href="/login">Se connecter</Link>
                  </Button>
                  <Button asChild className="justify-start">
                    <Link href="/register">S'inscrire</Link>
                  </Button>
                </div>
              )}
            </div>
          </SheetContent>
        </Sheet>

        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
            MS
          </div>
          <span className="font-bold text-xl hidden sm:inline-block">MonShop</span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex">
          <Navigation />
        </div>

        {/* Search bar */}
        <div className="flex-1 max-w-sm mx-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Rechercher des produits..."
              className="pl-8"
              value=""
              onChange={() => {}}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          {/* Wishlist */}
          <Button variant="ghost" size="icon" asChild>
            <Link href="/wishlist">
              <Heart className="h-5 w-5" />
              <span className="sr-only">Liste de souhaits</span>
            </Link>
          </Button>

          {/* Cart */}
          <CartSheet>
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {total_items > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                  {total_items > 99 ? '99+' : total_items}
                </Badge>
              )}
              <span className="sr-only">Panier</span>
            </Button>
          </CartSheet>

          {/* User menu */}
          {isAuthenticated ? (
            <UserDropdown user={user} />
          ) : (
            <div className="hidden md:flex items-center space-x-2">
              <Button variant="ghost" asChild>
                <Link href="/login">Connexion</Link>
              </Button>
              <Button asChild>
                <Link href="/register">Inscription</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}