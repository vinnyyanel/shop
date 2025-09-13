import { z } from "zod"

// =============================================================================
// VALIDATION DES VARIABLES D'ENVIRONNEMENT
// Assure que toutes les variables requises sont définies au build time
// =============================================================================

const envSchema = z.object({
  // Supabase (obligatoires)
  NEXT_PUBLIC_SUPABASE_URL: z.string().url("URL Supabase invalide"),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1, "Clé Supabase anon requise"),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1, "Clé Supabase service role requise"),

  // Application (obligatoires)
  NEXT_PUBLIC_APP_NAME: z.string().min(1, "Nom de l'application requis"),
  NEXT_PUBLIC_APP_URL: z.string().url("URL de l'application invalide"),
  NEXT_PUBLIC_APP_DESCRIPTION: z.string().min(1, "Description de l'application requise"),

  // Environment
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),

  // Optionnels (pour les features futures)
  NEXT_PUBLIC_GA_ID: z.string().optional(),
  STRIPE_PUBLISHABLE_KEY: z.string().optional(),
  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
  RESEND_API_KEY: z.string().optional(),
  EMAIL_FROM: z.string().email().optional(),
  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),
})

// Validation au load time
const parsed = envSchema.safeParse(process.env)

if (!parsed.success) {
  console.error("❌ Variables d'environnement invalides:")
  console.error(parsed.error.flatten().fieldErrors)
  throw new Error("Variables d'environnement invalides")
}

// Export des variables validées
export const env = parsed.data

// Types pour l'autocomplétion
export type Env = z.infer<typeof envSchema>

// Helper pour vérifier si on est en développement
export const isDev = env.NODE_ENV === "development"
export const isProd = env.NODE_ENV === "production"
export const isTest = env.NODE_ENV === "test"

// Configuration de base de l'application
export const config = {
  app: {
    name: env.NEXT_PUBLIC_APP_NAME,
    url: env.NEXT_PUBLIC_APP_URL,
    description: env.NEXT_PUBLIC_APP_DESCRIPTION,
  },
  supabase: {
    url: env.NEXT_PUBLIC_SUPABASE_URL,
    anonKey: env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    serviceRoleKey: env.SUPABASE_SERVICE_ROLE_KEY,
  },
  features: {
    analytics: !!env.NEXT_PUBLIC_GA_ID,
    payments: !!env.STRIPE_PUBLISHABLE_KEY,
    email: !!env.RESEND_API_KEY,
    imageUpload: !!env.CLOUDINARY_CLOUD_NAME,
  },
} as const