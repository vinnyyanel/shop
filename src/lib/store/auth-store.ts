// src/lib/store/auth-store.ts (OPTIMISÉ)

import { create } from 'zustand'
import { createClient } from '@/lib/supabase/client'
import { AuthState, AuthActions, User } from '@/lib/types'
import { toast } from 'sonner'

interface AuthStore extends AuthState, AuthActions {}

export const useAuthStore = create<AuthStore>((set, get) => ({
  // État initial
  user: null,
  isLoading: false,
  isAuthenticated: false,
  error: undefined,

  // Actions
  signIn: async (email: string, password: string) => {
    set({ isLoading: true, error: undefined })
    
    try {
      const supabase = createClient()
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) throw error

      if (data.user) {
        await get().refreshUser()
        
        toast.success('Connexion réussie', {
          description: 'Bienvenue !'
        })
      }

    } catch (error: any) {
      console.error('Erreur connexion:', error)
      
      let message = 'Erreur lors de la connexion'
      if (error.message?.includes('Invalid login credentials')) {
        message = 'Email ou mot de passe incorrect'
      }
      
      set({ 
        error: message,
        isLoading: false 
      })
      
      toast.error('Erreur de connexion', {
        description: message
      })
    }
  },

  signUp: async (email: string, password: string, firstName: string, lastName: string) => {
    set({ isLoading: true, error: undefined })
    
    try {
      const supabase = createClient()
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            first_name: firstName,
            last_name: lastName
          }
        }
      })

      if (error) throw error

      toast.success('Inscription réussie', {
        description: 'Vérifiez votre email pour confirmer votre compte'
      })

      set({ isLoading: false })

    } catch (error: any) {
      console.error('Erreur inscription:', error)
      
      let message = 'Erreur lors de l\'inscription'
      if (error.message?.includes('already registered')) {
        message = 'Cette adresse email est déjà utilisée'
      }
      
      set({ 
        error: message,
        isLoading: false 
      })
      
      toast.error('Erreur d\'inscription', {
        description: message
      })
    }
  },

  signOut: async () => {
    set({ isLoading: true })
    
    try {
      const supabase = createClient()
      
      const { error } = await supabase.auth.signOut()
      if (error) throw error

      set({ 
        user: null,
        isAuthenticated: false,
        isLoading: false 
      })

      toast.success('Déconnexion', {
        description: 'À bientôt !'
      })

    } catch (error) {
      console.error('Erreur déconnexion:', error)
      set({ isLoading: false })
    }
  },

  updateProfile: async (data) => {
    set({ isLoading: true, error: undefined })
    
    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) throw new Error('Utilisateur non connecté')

      const { error } = await supabase
        .from('profiles')
        .update(data)
        .eq('id', user.id)

      if (error) throw error

      await get().refreshUser()

      toast.success('Profil mis à jour', {
        description: 'Vos informations ont été sauvegardées'
      })

    } catch (error: any) {
      console.error('Erreur mise à jour profil:', error)
      set({ 
        error: 'Erreur lors de la mise à jour',
        isLoading: false 
      })
      
      toast.error('Erreur', {
        description: 'Impossible de mettre à jour le profil'
      })
    }
  },

  refreshUser: async () => {
    set({ isLoading: true })
    
    try {
      const supabase = createClient()
      const { data: { user }, error: authError } = await supabase.auth.getUser()
      
      if (authError || !user) {
        set({ 
          user: null,
          isAuthenticated: false,
          isLoading: false 
        })
        return
      }

      // Récupérer le profil complet
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select(`
          *,
          addresses(*),
          orders:orders(*, order_items(*))
        `)
        .eq('id', user.id)
        .single()

      if (profileError) {
        // Si le profil n'existe pas, le créer
        if (profileError.code === 'PGRST116') {
          const { error: insertError } = await supabase
            .from('profiles')
            .insert({
              id: user.id,
              email: user.email!,
              first_name: user.user_metadata?.first_name,
              last_name: user.user_metadata?.last_name
            })
          
          if (insertError) throw insertError
          
          // Récupérer le profil créé
          const { data: newProfile, error: newProfileError } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single()
          
          if (newProfileError) throw newProfileError
          
          const userWithDetails: User = {
            ...newProfile,
            addresses: [],
            orders: [],
            cart_items: [],
            review_count: 0
          }

          set({ 
            user: userWithDetails,
            isAuthenticated: true,
            isLoading: false 
          })
          return
        }
        
        throw profileError
      }

      const userWithDetails: User = {
        ...profile,
        addresses: profile.addresses || [],
        orders: profile.orders || [],
        cart_items: [],
        review_count: 0
      }

      set({ 
        user: userWithDetails,
        isAuthenticated: true,
        isLoading: false 
      })

    } catch (error) {
      console.error('Erreur rafraîchissement utilisateur:', error)
      set({ 
        user: null,
        isAuthenticated: false,
        isLoading: false 
      })
    }
  }
}))

// Hook pour initialiser l'auth au démarrage - OPTIMISÉ
let authInitialized = false

export const initializeAuth = async () => {
  if (authInitialized) return
  authInitialized = true
  
  const supabase = createClient()
  
  // Vérifier si utilisateur connecté
  const { data: { user } } = await supabase.auth.getUser()
  if (user) {
    useAuthStore.getState().refreshUser()
  }

  // Écouter les changements d'auth
  supabase.auth.onAuthStateChange(async (event, session) => {
    if (event === 'SIGNED_IN' && session?.user) {
      useAuthStore.getState().refreshUser()
    } else if (event === 'SIGNED_OUT') {
      useAuthStore.setState({ 
        user: null,
        isAuthenticated: false,
        isLoading: false 
      })
    }
  })
}