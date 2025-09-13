# 🗄️ Guide d'Installation Backend Supabase

## 📋 Étapes d'installation

### 1. Création du projet Supabase

1. **Créer un compte sur [supabase.com](https://supabase.com)**
2. **Créer un nouveau projet** :
   - Nom : `ecommerce-app`
   - Région : `West EU (Ireland)` (ou la plus proche)
   - Mot de passe DB : **IMPORTANT** - Notez-le bien !

### 2. Récupération des clés d'API

Dans votre projet Supabase :
1. Allez dans **Settings > API**
2. Copiez les valeurs suivantes :
   - `URL` : votre URL de projet
   - `anon public` : clé publique
   - `service_role` : clé privée (à garder secrète !)

### 3. Exécution des scripts SQL

Dans l'ordre suivant, exécutez chaque script dans **SQL Editor** de Supabase :

#### ✅ Script 1 : Tables principales
```sql
-- Copiez et exécutez tout le contenu de "01-create-tables.sql"
```

#### ✅ Script 2 : Panier et commandes  
```sql
-- Copiez et exécutez tout le contenu de "02-cart-orders-tables.sql"
```

#### ✅ Script 3 : Sécurité RLS
```sql
-- Copiez et exécutez tout le contenu de "03-row-level-security.sql"
```

#### ✅ Script 4 : Données de test
```sql
-- Copiez et exécutez tout le contenu de "04-test-data.sql"
```

### 4. Vérification de l'installation

#### Vérifier les tables créées
```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;
```

**Résultat attendu :**
- addresses
- cart_items
- categories  
- order_items
- orders
- product_images
- product_variants
- products
- profiles
- reviews

#### Vérifier les données de test
```sql
SELECT 'Categories' AS table_name, COUNT(*) AS count FROM categories
UNION ALL
SELECT 'Products', COUNT(*) FROM products
UNION ALL  
SELECT 'Product Variants', COUNT(*) FROM product_variants
UNION ALL
SELECT 'Product Images', COUNT(*) FROM product_images;
```

**Résultat attendu :**
- Categories: 5
- Products: 5
- Product Variants: 33+
- Product Images: 6

#### Tester une requête complexe
```sql
SELECT 
    p.name,
    p.base_price,
    c.name AS category,
    COUNT(pv.id) AS variant_count
FROM products p
LEFT JOIN categories c ON p.category_id = c.id
LEFT JOIN product_variants pv ON p.id = pv.product_id
GROUP BY p.id, p.name, p.base_price, c.name
ORDER BY p.name;
```

### 5. Configuration des variables d'environnement

Créez un fichier `.env.local` à la racine de votre projet Next.js :

```env
NEXT_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre-clé-publique
SUPABASE_SERVICE_ROLE_KEY=votre-clé-service-role
```

⚠️ **Important** : Ajoutez `.env.local` à votre `.gitignore` !

## 🔒 Sécurité configurée

### Row Level Security (RLS)
- ✅ Profiles : accès utilisateur seulement
- ✅ Addresses : accès utilisateur seulement  
- ✅ Cart items : accès utilisateur seulement
- ✅ Orders : lecture utilisateur, gestion admin
- ✅ Reviews : lecture publique (approuvés), écriture utilisateur

### Politiques créées
- ✅ Utilisateurs peuvent gérer leurs propres données
- ✅ Admins ont accès complet
- ✅ Données publiques (produits, catégories) accessibles à tous
- ✅ Création automatique du profil à l'inscription

## 🧪 Tests à effectuer

### Test 1 : Inscription utilisateur
1. Créez un utilisateur via l'interface Auth de Supabase
2. Vérifiez qu'un profil a été créé automatiquement dans la table `profiles`

### Test 2 : Requête produits
```sql
SELECT * FROM products_with_variants LIMIT 3;
```

### Test 3 : Politiques RLS
Connectez-vous avec un utilisateur et testez :
```sql
SELECT * FROM profiles; -- Doit retourner seulement votre profil
```

## 🚀 Prochaines étapes

1. **Frontend Next.js** : Configuration du client Supabase
2. **Types TypeScript** : Génération automatique des types
3. **Authentification** : Pages de login/register
4. **API Routes** : Endpoints pour le panier et commandes
5. **Pages** : Catalogue, produit, panier

## 🐛 Résolution de problèmes

### Erreur "relation does not exist"
- Vérifiez que tous les scripts ont été exécutés dans l'ordre
- Assurez-vous d'être dans le bon schéma (`public`)

### Erreur RLS "insufficient privilege"  
- Vérifiez que les politiques RLS sont activées
- Testez avec un utilisateur connecté via Auth

### Problème de contraintes
- Vérifiez l'unicité des slugs et SKUs
- Contrôlez les données de test

## 📚 Documentation Supabase

- [Documentation officielle](https://supabase.com/docs)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
- [Database Functions](https://supabase.com/docs/guides/database/functions)

---

✅ **Backend configuré avec succès !** 
🎯 **Prêt pour le développement frontend**