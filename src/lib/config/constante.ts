// =============================================================================
// CONSTANTES GLOBALES DE L'APPLICATION
// =============================================================================

// Routes publiques (pas besoin d'authentification)
export const PUBLIC_ROUTES = [
  "/",
  "/products",
  "/categories",
  "/login",
  "/register",
  "/help",
  "/contact",
  "/legal",
  "/terms",
  "/privacy",
  "/cookies",
] as const

// Routes d'authentification
export const AUTH_ROUTES = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
] as const

// Routes protégées (nécessitent une authentification)
export const PROTECTED_ROUTES = [
  "/account",
  "/cart",
  "/checkout",
  "/orders",
] as const

// Routes admin (nécessitent le rôle admin)
export const ADMIN_ROUTES = [
  "/admin",
] as const

// Redirections par défaut
export const DEFAULT_REDIRECT = "/"
export const DEFAULT_LOGIN_REDIRECT = "/account"
export const DEFAULT_ADMIN_REDIRECT = "/admin"

// =============================================================================
// MESSAGES D'ERREUR STANDARDISÉS
// =============================================================================

export const ERROR_MESSAGES = {
  // Authentification
  INVALID_CREDENTIALS: "Email ou mot de passe incorrect",
  EMAIL_ALREADY_EXISTS: "Un compte existe déjà avec cet email",
  WEAK_PASSWORD: "Le mot de passe doit contenir au moins 8 caractères",
  UNAUTHORIZED: "Vous devez être connecté pour accéder à cette page",
  FORBIDDEN: "Vous n'avez pas les droits pour accéder à cette page",
  
  // Produits
  PRODUCT_NOT_FOUND: "Produit non trouvé",
  VARIANT_NOT_FOUND: "Variante non trouvée",
  OUT_OF_STOCK: "Produit en rupture de stock",
  INSUFFICIENT_STOCK: "Stock insuffisant",
  
  // Panier
  CART_EMPTY: "Votre panier est vide",
  INVALID_QUANTITY: "Quantité invalide",
  CART_ERROR: "Erreur lors de la mise à jour du panier",
  
  // Commandes
  ORDER_NOT_FOUND: "Commande non trouvée",
  INVALID_ORDER_STATUS: "Statut de commande invalide",
  PAYMENT_FAILED: "Le paiement a échoué",
  
  // Général
  NETWORK_ERROR: "Erreur de connexion",
  SERVER_ERROR: "Erreur serveur, veuillez réessayer",
  VALIDATION_ERROR: "Données invalides",
  RATE_LIMIT: "Trop de tentatives, veuillez réessayer plus tard",
} as const

// =============================================================================
// MESSAGES DE SUCCÈS
// =============================================================================

export const SUCCESS_MESSAGES = {
  // Authentification
  LOGIN_SUCCESS: "Connexion réussie",
  LOGOUT_SUCCESS: "Déconnexion réussie", 
  REGISTER_SUCCESS: "Compte créé avec succès",
  PASSWORD_RESET_SENT: "Email de réinitialisation envoyé",
  PASSWORD_UPDATED: "Mot de passe mis à jour",
  
  // Produits
  PRODUCT_ADDED_TO_CART: "Produit ajouté au panier",
  PRODUCT_ADDED_TO_FAVORITES: "Produit ajouté aux favoris",
  PRODUCT_REMOVED_FROM_FAVORITES: "Produit retiré des favoris",
  
  // Panier
  CART_UPDATED: "Panier mis à jour",
  CART_CLEARED: "Panier vidé",
  
  // Commandes
  ORDER_PLACED: "Commande passée avec succès",
  ORDER_CANCELLED: "Commande annulée",
  
  // Profil
  PROFILE_UPDATED: "Profil mis à jour",
  ADDRESS_ADDED: "Adresse ajoutée",
  ADDRESS_UPDATED: "Adresse mise à jour",
  ADDRESS_DELETED: "Adresse supprimée",
  
  // Reviews
  REVIEW_SUBMITTED: "Avis soumis pour modération",
  REVIEW_UPDATED: "Avis mis à jour",
  REVIEW_DELETED: "Avis supprimé",
} as const

// =============================================================================
// REGEX PATTERNS
// =============================================================================

export const REGEX_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_FR: /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/,
  POSTAL_CODE_FR: /^(?:0[1-9]|[1-8]\d|9[0-8])\d{3}$/,
  PASSWORD_STRONG: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  SLUG: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  COLOR_HEX: /^#([0-9A-F]{3}){1,2}$/i,
  SKU: /^[A-Z0-9-_]{3,50}$/,
} as const

// =============================================================================
// LIMITES ET CONTRAINTES
// =============================================================================

export const LIMITS = {
  // Upload
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  MAX_IMAGE_SIZE: 2 * 1024 * 1024, // 2MB
  ALLOWED_IMAGE_TYPES: ["image/jpeg", "image/png", "image/webp"] as const,
  
  // Texte
  MAX_PRODUCT_NAME_LENGTH: 255,
  MAX_DESCRIPTION_LENGTH: 2000,
  MAX_SHORT_DESCRIPTION_LENGTH: 500,
  MAX_REVIEW_TITLE_LENGTH: 100,
  MAX_REVIEW_COMMENT_LENGTH: 1000,
  
  // Pagination
  MIN_PAGE_SIZE: 1,
  MAX_PAGE_SIZE: 100,
  DEFAULT_PAGE_SIZE: 24,
  
  // Quantités
  MIN_QUANTITY: 1,
  MAX_QUANTITY: 99,
  
  // Prix (en centimes)
  MIN_PRICE: 1, // 0.01€
  MAX_PRICE: 9999999, // 99,999.99€
} as const

// =============================================================================
// STATUTS ET ÉTATS
// =============================================================================

export const STATUSES = {
  LOADING: "loading",
  SUCCESS: "success", 
  ERROR: "error",
  IDLE: "idle",
} as const

export const ORDER_STATUSES = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  PROCESSING: "processing", 
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
  REFUNDED: "refunded",
} as const

export const PAYMENT_STATUSES = {
  PENDING: "pending",
  PAID: "paid",
  FAILED: "failed",
  REFUNDED: "refunded",
  PARTIALLY_REFUNDED: "partially_refunded",
} as const

// =============================================================================
// CLÉS DE STOCKAGE LOCAL
// =============================================================================

export const STORAGE_KEYS = {
  CART: "ecommerce_cart",
  THEME: "ecommerce_theme",
  RECENT_SEARCHES: "ecommerce_recent_searches",
  VIEWED_PRODUCTS: "ecommerce_viewed_products",
  USER_PREFERENCES: "ecommerce_user_preferences",
} as const

// =============================================================================
// DÉLAIS ET TIMEOUTS
// =============================================================================

export const TIMEOUTS = {
  API_REQUEST: 10000, // 10s
  DEBOUNCE_SEARCH: 300, // 300ms
  TOAST_DURATION: 4000, // 4s
  LOADER_MIN_DURATION: 500, // 500ms pour éviter le flash
} as const

// =============================================================================
// ÉVÉNEMENTS ANALYTICS (pour plus tard)
// =============================================================================

export const ANALYTICS_EVENTS = {
  // E-commerce
  VIEW_ITEM: "view_item",
  ADD_TO_CART: "add_to_cart",
  REMOVE_FROM_CART: "remove_from_cart",
  BEGIN_CHECKOUT: "begin_checkout",
  PURCHASE: "purchase",
  
  // Engagement
  SEARCH: "search",
  VIEW_CATEGORY: "view_category",
  VIEW_PROMOTION: "view_promotion",
  
  // User actions
  SIGN_UP: "sign_up",
  LOGIN: "login",
  SHARE: "share",
} as const

export type ErrorMessage = keyof typeof ERROR_MESSAGES
export type SuccessMessage = keyof typeof SUCCESS_MESSAGES
export type OrderStatus = keyof typeof ORDER_STATUSES
export type PaymentStatus = keyof typeof PAYMENT_STATUSES
export type Status = keyof typeof STATUSES