# 🏠 Hydra Luxury - Site Vitrine Immobilier

Site vitrine immobilier moderne et optimisé pour Hydra Luxury, spécialisé dans l'immobilier de luxe à Alger.

## ✨ Fonctionnalités

- **Gestion des biens** : Interface d'administration complète (CRUD)
- **Authentification simplifiée** : Système partagé pour l'équipe
- **Interface moderne** : Design responsive avec animations fluides
- **PWA Ready** : Installation progressive sur mobile
- **Performance optimisée** : Build optimisé et cache configuré

## 🚀 Démarrage Rapide

### Prérequis
- Node.js 18+
- Compte Supabase

### Installation

1. **Cloner et installer**
```bash
git clone [url-du-repo]
cd projet-vitrine-immo
npm install
```

2. **Configuration Supabase**
   - Créer un projet Supabase
   - Exécuter le script `supabase-setup.sql` dans l'éditeur SQL
   - Créer `.env.local` :
```env
VITE_SUPABASE_URL=votre_url_supabase
VITE_SUPABASE_ANON_KEY=votre_cle_anon_supabase
```

3. **Démarrer**
```bash
npm run dev
```

### URLs
- **Site** : http://localhost:8080
- **Admin** : http://localhost:8080/admin

## 🔧 Scripts

```bash
npm run dev      # Développement
npm run build    # Production
npm run preview  # Prévisualisation
npm run lint     # Vérification code
npm run format   # Formatage
```

## 📁 Structure

```
src/
├── components/     # Composants React
├── pages/         # Pages de l'application
├── hooks/         # Hooks personnalisés
├── integrations/  # Intégrations externes
└── assets/        # Images et ressources
```

## 🔐 Authentification

Système d'authentification partagée simplifié :
- Connexion directe sans vérification email
- Sessions automatiquement nettoyées
- Logs de debugging dans la console

## 🚀 Déploiement

```bash
npm run build
# Déployer le dossier dist/
```

Compatible avec Vercel, Netlify et toutes les plateformes statiques.

---

**🎉 Prêt pour la production !**
