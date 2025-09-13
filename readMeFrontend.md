# 🚀 Guide Configuration Frontend Next.js

## 📋 Étapes d'installation (dans l'ordre)

### 1. Création du projet Next.js

```bash
# Créer le projet avec les bonnes options
npx create-next-app@latest ecommerce-frontend --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

cd ecommerce-frontend

# Installation des dépendances essentielles
npm install @supabase/supabase-js @supabase/supabase js
npm install zod react-hook-form @hookform/resolvers
npm install zustand @tanstack/react-query
npm install lucide-react class-variance-authority clsx tailwind-merge
npm install next-themes

# Dépendances de développement
npm install @types/node
```

### 2. Création de la structure de dossiers

```bash
# Créer la structure de dossiers
mkdir -p src/{components/{ui,layout,product,cart,auth,common},lib/{supabase,store,hooks,validations,api,types,utils,config},styles,types}

mkdir -p src/app/{api/{auth,products,cart,orders,webhooks},'(auth)'/{login,register},'(shop)'/{products/{[slug]},categories/{[slug]},cart,checkout/{success}},admin/{products,orders,customers}}

# Créer les fichiers de base
touch src/lib/utils/cn.ts
touch src/lib/config/site.ts
touch src/lib/supabase/{client.ts,server.ts,types.ts}
touch src/types/global.d.ts
touch src/styles/components.css
```

### 3. Configuration des variables d'environnement

Créer `.env.local` à la racine :

```env
# Supabase Configuration (remplacez par vos vraies valeurs)
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here

# App Configuration
NEXT_PUBLIC_APP_NAME="E-Commerce App"
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_DESCRIPTION="Votre boutique en ligne moderne"

# Environment
NODE_ENV=development
```

⚠️ **Important** : Ajoutez `.env.local` à votre `.gitignore` !

### 4. Copier les fichiers de configuration

Copiez le contenu des fichiers suivants dans votre projet :

- ✅ `src/lib/config/env.ts`
- ✅ `src/lib/config/site.ts`
- ✅ `src/lib/utils/cn.ts`
- ✅ `src/lib/utils/format.ts`
- ✅ `src/lib/utils/constants.ts`
- ✅ `src/lib/supabase/client.ts`
- ✅ `src/lib/supabase/server.ts`
- ✅ `src/lib/supabase/types.ts`

### 5. Vérification de l'installation

```bash
# Démarrer le serveur de développement
npm run dev
```

Le serveur devrait démarrer sans erreur sur `http://localhost:3000`

### 6. Test de la configuration Supabase

Créez un fichier de test `src/app/test-supabase/page.tsx` :

```typescript
import { createClient } from "@/lib/supabase/server"

export default async function TestSupabase() {
  const supabase = createClient()
  
  try {
    // Test de connexion à la base de données
    const { data: categories, error } = await supabase
      .from("categories")
      .select("*")
      .limit(5)
    
    if (error) throw error
    
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Test Supabase ✅</h1>
        <p className="text-green-600 mb-4">Connexion réussie !</p>
        
        <h2 className="text-lg font-semibold mb-2">Catégories (test):</h2>
        <pre className="bg-gray-100 p-4 rounded">
          {JSON.stringify(categories, null, 2)}
        </pre>
      </div>
    )
  } catch (error) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4 text-red-600">Erreur Supabase ❌</h1>
        <pre className="bg-red-100 p-4 rounded text-red-800">
          {JSON.stringify(error, null, 2)}
        </pre>
      </div>
    )
  }
}
```

Visitez `http://localhost:3000/test-supabase` pour vérifier la connexion.

## 🏗️ Structure finale

```
src/
├── app/                     # App Router Next.js
│   ├── (auth)/             # Routes auth avec layout spécifique
│   ├── (shop)/             # Routes principales avec layout
│   ├── admin/              # Dashboard admin
│   ├── api/                # API Routes
│   └── page.tsx            # Page d'accueil
├── components/             # Composants réutilisables
│   ├── ui/                # Composants de base (shadcn)
│   ├── layout/            # Header, Footer, Navigation
│   ├── product/           # Composants produits
│   ├── cart/              # Composants panier
│   ├── auth/              # Composants authentification
│   └── common/            # Composants transversaux
├── lib/                   # Logique et configuration
│   ├── supabase/         # Client/Server Supabase + types
│   ├── config/           # Configuration app + env
│   ├── utils/            # Fonctions utilitaires
│   ├── store/            # State management (Zustand)
│   ├── hooks/            # Custom hooks
│   ├── validations/      # Schémas Zod
│   ├── api/              # Helpers API
│   └── types/            # Types TypeScript
├── styles/               # Styles personnalisés
└── types/                # Types globaux
```

## ✅ Ce qu'on a configuré

### 🔧 Configuration technique
- ✅ **Next.js 14** avec App Router et TypeScript
- ✅ **Tailwind CSS** pour le styling
- ✅ **Supabase client/server** avec authentification
- ✅ **Variables d'environnement** avec validation Zod
- ✅ **Types TypeScript** pour la base de données

### 🛠️ Utilitaires prêts
- ✅ **Formatage** (prix, dates, texte)
- ✅ **Constantes** (messages, routes, limites)
- ✅ **Configuration** site et métier
- ✅ **Helpers Supabase** (auth, upload, queries)

### 📁 Structure scalable
- ✅ **Route Groups** pour des layouts différents
- ✅ **Composants modulaires** par domaine
- ✅ **Séparation client/server** pour Supabase
- ✅ **Types sécurisés** partout

## 🚀 Prochaines étapes

1. **Installation Shadcn/ui** composants
2. **Création des stores** Zustand (panier, auth)
3. **Pages principales** (accueil, produits, panier)
4. **Authentification** complète
5. **API Routes** pour les actions

## 🐛 Résolution de problèmes

### Erreur "Module not found"
- Vérifiez que tous les fichiers sont bien créés
- Redémarrez le serveur de développement

### Erreur Supabase "Invalid API key"
- Vérifiez vos variables d'environnement dans `.env.local`
- Assurez-vous que les clés Supabase sont correctes

### Erreur TypeScript
- Vérifiez que tous les imports sont corrects
- Assurez-vous que les types correspondent

### Erreur au build
- Vérifiez que toutes les dépendances sont installées
- Contrôlez la syntaxe des fichiers de configuration

---

✅ **Configuration frontend terminée !**  
🎯 **Prêt pour créer les composants et pages**