import { config } from "./env"

// =============================================================================
// CONFIGURATION DU SITE
// Métadonnées, navigation, constantes métier
// =============================================================================

export const siteConfig = {
  name: config.app.name,
  description: config.app.description,
  url: config.app.url,
  ogImage: `${config.app.url}/og.jpg`,
  links: {
    twitter: "https://twitter.com/yourusername",
    github: "https://github.com/yourusername/ecommerce-app",
  },
  keywords: [
    "ecommerce",
    "boutique en ligne", 
    "vêtements",
    "chaussures",
    "accessoires",
    "mode",
    "shopping",
  ],
} as const

// =============================================================================
// NAVIGATION PRINCIPALE
// =============================================================================

export const mainNav = [
  {
    title: "Accueil",
    href: "/",
  },
  {
    title: "Produits",
    href: "/products",
  },
  {
    title: "Catégories",
    href: "/categories",
    items: [
      {
        title: "Vêtements",
        href: "/categories/vetements",
        description: "T-shirts, pantalons, robes et plus",
      },
      {
        title: "Chaussures", 
        href: "/categories/chaussures",
        description: "Baskets, chaussures de ville, bottes",
      },
      {
        title: "Accessoires",
        href: "/categories/accessoires", 
        description: "Sacs, bijoux, montres",
      },
      {
        title: "Électronique",
        href: "/categories/electronique",
        description: "Smartphones, écouteurs, gadgets",
      },
      {
        title: "Maison",
        href: "/categories/maison",
        description: "Décoration, mobilier, cuisine",
      },
    ],
  },
  {
    title: "Promotions",
    href: "/promotions",
  },
] as const

// =============================================================================
// NAVIGATION FOOTER
// =============================================================================

export const footerNav = {
  shop: [
    { title: "Tous les produits", href: "/products" },
    { title: "Nouveautés", href: "/products?sort=newest" },
    { title: "Promotions", href: "/products?on_sale=true" },
    { title: "Coups de cœur", href: "/products?featured=true" },
  ],
  categories: [
    { title: "Vêtements", href: "/categories/vetements" },
    { title: "Chaussures", href: "/categories/chaussures" },
    { title: "Accessoires", href: "/categories/accessoires" },
    { title: "Électronique", href: "/categories/electronique" },
  ],
  account: [
    { title: "Mon compte", href: "/account" },
    { title: "Mes commandes", href: "/account/orders" },
    { title: "Mes adresses", href: "/account/addresses" },
    { title: "Mes favoris", href: "/account/favorites" },
  ],
  help: [
    { title: "Centre d'aide", href: "/help" },
    { title: "Contact", href: "/contact" },
    { title: "Livraison", href: "/help/shipping" },
    { title: "Retours", href: "/help/returns" },
  ],
  legal: [
    { title: "Mentions légales", href: "/legal" },
    { title: "Conditions générales", href: "/terms" },
    { title: "Politique de confidentialité", href: "/privacy" },
    { title: "Cookies", href: "/cookies" },
  ],
} as const

// =============================================================================
// CONSTANTES MÉTIER
// =============================================================================

export const businessConfig = {
  // Frais de port
  shipping: {
    freeShippingThreshold: 5000, // 50€ en centimes
    standardCost: 490, // 4.90€ en centimes
    expressCost: 990, // 9.90€ en centimes
  },

  // TVA
  tax: {
    rate: 0.20, // 20% TVA France
  },

  // Pagination
  pagination: {
    productsPerPage: 24,
    defaultSort: "created_at" as const,
    availableSorts: [
      { value: "created_at", label: "Plus récents" },
      { value: "name", label: "Nom A-Z" },
      { value: "-name", label: "Nom Z-A" },
      { value: "price", label: "Prix croissant" },
      { value: "-price", label: "Prix décroissant" },
      { value: "popularity", label: "Popularité" },
    ] as const,
  },

  // Filtres produits
  filters: {
    priceRanges: [
      { min: 0, max: 2500, label: "Moins de 25€" },
      { min: 2500, max: 5000, label: "25€ - 50€" },
      { min: 5000, max: 10000, label: "50€ - 100€" },
      { min: 10000, max: 20000, label: "100€ - 200€" },
      { min: 20000, max: null, label: "Plus de 200€" },
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"] as const,
    colors: [
      { value: "noir", label: "Noir", hex: "#000000" },
      { value: "blanc", label: "Blanc", hex: "#FFFFFF" },
      { value: "gris", label: "Gris", hex: "#6B7280" },
      { value: "rouge", label: "Rouge", hex: "#DC2626" },
      { value: "bleu", label: "Bleu", hex: "#2563EB" },
      { value: "vert", label: "Vert", hex: "#16A34A" },
      { value: "jaune", label: "Jaune", hex: "#EAB308" },
      { value: "violet", label: "Violet", hex: "#9333EA" },
    ] as const,
  },

  // Stock
  inventory: {
    lowStockThreshold: 5,
    outOfStockThreshold: 0,
  },

  // Reviews
  reviews: {
    maxRating: 5,
    minRating: 1,
    requirePurchase: true, // Avis uniquement pour les achats vérifiés
    moderationRequired: true,
  },

  // Panier
  cart: {
    maxQuantityPerItem: 99,
    sessionDurationDays: 30,
  },

  // Commandes
  orders: {
    statuses: [
      { value: "pending", label: "En attente", color: "yellow" },
      { value: "confirmed", label: "Confirmée", color: "blue" },
      { value: "processing", label: "En préparation", color: "orange" },
      { value: "shipped", label: "Expédiée", color: "purple" },
      { value: "delivered", label: "Livrée", color: "green" },
      { value: "cancelled", label: "Annulée", color: "red" },
      { value: "refunded", label: "Remboursée", color: "gray" },
    ] as const,
    paymentStatuses: [
      { value: "pending", label: "En attente", color: "yellow" },
      { value: "paid", label: "Payée", color: "green" },
      { value: "failed", label: "Échec", color: "red" },
      { value: "refunded", label: "Remboursée", color: "gray" },
      { value: "partially_refunded", label: "Partiellement remboursée", color: "orange" },
    ] as const,
  },
} as const

// =============================================================================
// TYPES POUR L'AUTOCOMPLÉTION
// =============================================================================

export type MainNavItem = (typeof mainNav)[number]
export type FooterNavSection = keyof typeof footerNav
export type BusinessConfig = typeof businessConfig
export type OrderStatus = (typeof businessConfig.orders.statuses)[number]["value"]
export type PaymentStatus = (typeof businessConfig.orders.paymentStatuses)[number]["value"]
export type ProductSort = (typeof businessConfig.pagination.availableSorts)[number]["value"]
export type ProductSize = (typeof businessConfig.filters.sizes)[number]
export type ProductColor = (typeof businessConfig.filters.colors)[number]