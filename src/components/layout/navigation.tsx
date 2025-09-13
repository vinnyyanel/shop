// src/components/layout/navigation.tsx

"use client"

import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import { Button } from '@/components/ui/button'

interface NavigationProps {
  mobile?: boolean
  onLinkClick?: () => void
}

export function Navigation({ mobile = false, onLinkClick }: NavigationProps) {
  const categories = [
    {
      name: 'Vêtements',
      href: '/categories/vetements',
      children: [
        { name: 'Homme', href: '/categories/vetements/homme' },
        { name: 'Femme', href: '/categories/vetements/femme' },
        { name: 'Enfant', href: '/categories/vetements/enfant' },
        { name: 'Accessoires', href: '/categories/accessoires' },
      ]
    },
    {
      name: 'Électronique',
      href: '/categories/electronique',
      children: [
        { name: 'Smartphones', href: '/categories/electronique/smartphones' },
        { name: 'Ordinateurs', href: '/categories/electronique/ordinateurs' },
        { name: 'Accessoires', href: '/categories/electronique/accessoires' },
      ]
    },
    {
      name: 'Maison',
      href: '/categories/maison',
      children: [
        { name: 'Décoration', href: '/categories/maison/decoration' },
        { name: 'Mobilier', href: '/categories/maison/mobilier' },
        { name: 'Cuisine', href: '/categories/maison/cuisine' },
      ]
    }
  ]

  if (mobile) {
    return (
      <nav className="flex flex-col space-y-2">
        <Button variant="ghost" asChild className="justify-start">
          <Link href="/" onClick={onLinkClick}>
            Accueil
          </Link>
        </Button>
        <Button variant="ghost" asChild className="justify-start">
          <Link href="/products" onClick={onLinkClick}>
            Tous les produits
          </Link>
        </Button>
        {categories.map((category) => (
          <div key={category.name} className="space-y-1">
            <Button variant="ghost" asChild className="justify-start">
              <Link href={category.href} onClick={onLinkClick}>
                {category.name}
              </Link>
            </Button>
            <div className="pl-4 space-y-1">
              {category.children.map((child) => (
                <Button key={child.name} variant="ghost" size="sm" asChild className="justify-start">
                  <Link href={child.href} onClick={onLinkClick}>
                    {child.name}
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        ))}
        <Button variant="ghost" asChild className="justify-start">
          <Link href="/about" onClick={onLinkClick}>
            À propos
          </Link>
        </Button>
        <Button variant="ghost" asChild className="justify-start">
          <Link href="/contact" onClick={onLinkClick}>
            Contact
          </Link>
        </Button>
      </nav>
    )
  }

  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink className={navigationMenuTriggerStyle()} asChild>
            <Link href="/">
              Accueil
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink className={navigationMenuTriggerStyle()} asChild>
            <Link href="/products">
              Produits
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        {categories.map((category) => (
          <NavigationMenuItem key={category.name}>
            <NavigationMenuTrigger>{category.name}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[200px] gap-3 p-4">
                <li>
                  <NavigationMenuLink asChild>
                    <Link
                      href={category.href}
                      className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                    >
                      <div className="text-sm font-medium leading-none">
                        Voir tout {category.name}
                      </div>
                    </Link>
                  </NavigationMenuLink>
                </li>
                {category.children.map((child) => (
                  <li key={child.name}>
                    <NavigationMenuLink asChild>
                      <Link
                        href={child.href}
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                      >
                        <div className="text-sm font-medium leading-none">
                          {child.name}
                        </div>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}

        <NavigationMenuItem>
          <NavigationMenuLink className={navigationMenuTriggerStyle()} asChild>
            <Link href="/about">
              À propos
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}