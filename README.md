# AcademiaPro — SaaS Publication Résultats Universitaires

Plateforme SaaS multi-tenant de publication des résultats d'examens pour les universités africaines.

## Stack

| Composant | Technologie |
|---|---|
| Framework | Next.js 15 (App Router) |
| Base de données | Supabase (PostgreSQL + RLS) |
| Auth | Supabase Auth |
| UI | Tailwind CSS + Shadcn/ui |
| State | Zustand |
| Charts | Recharts |
| Notifications | Sonner |
| Themes | next-themes |
| Forms | React Hook Form + Zod |
| Fichiers | react-dropzone + papaparse |

## Installation

```bash
# 1. Cloner et installer les dépendances
cd academiapro
npm install

# 2. Copier le fichier d'environnement
cp .env.local.example .env.local

# 3. Remplir les variables Supabase dans .env.local

# 4. Créer la base de données Supabase
# → Aller sur supabase.com, créer un projet
# → Ouvrir l'éditeur SQL et coller le contenu de supabase/schema.sql

# 5. Lancer le serveur de développement
npm run dev
```

## Variables d'environnement

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxxx...
NEXT_PUBLIC_APP_URL=http://localhost:3000
RESEND_API_KEY=re_xxx
AT_API_KEY=xxx  # Africa's Talking (SMS)
STRIPE_SECRET_KEY=sk_test_xxx
```

## Architecture

```
src/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── login/                      # Connexion admin/superadmin
│   ├── admin/                      # Dashboard université (18 modules)
│   │   ├── dashboard/
│   │   ├── annees/
│   │   ├── filieres/
│   │   ├── matieres/
│   │   ├── etudiants/
│   │   ├── sessions/
│   │   ├── import/
│   │   ├── pv/
│   │   ├── portail/
│   │   ├── rapports/
│   │   ├── templates/
│   │   ├── notifications/
│   │   ├── admins/
│   │   ├── api-keys/
│   │   ├── abonnement/
│   │   ├── support/
│   │   ├── parametres/
│   │   └── archives/
│   ├── student/                    # Espace étudiant
│   │   ├── login/
│   │   ├── dashboard/
│   │   ├── resultats/
│   │   ├── historique/
│   │   ├── documents/
│   │   ├── profil/
│   │   └── notifications/
│   ├── superadmin/                 # Super Admin SaaS (15 modules)
│   │   ├── dashboard/
│   │   ├── universities/
│   │   ├── plans/
│   │   ├── billing/
│   │   ├── onboarding/
│   │   ├── communications/
│   │   ├── security/
│   │   ├── stats/
│   │   ├── infrastructure/
│   │   ├── sandbox/
│   │   ├── support/
│   │   ├── monitoring/
│   │   ├── audit/
│   │   ├── team/
│   │   └── settings/
│   └── api/v1/                     # API REST
│       ├── results/
│       ├── students/
│       ├── pv/
│       ├── verify/
│       └── publish/
├── components/
│   ├── ui/                         # Shadcn components
│   ├── layout/                     # Sidebars, topbars, shells
│   └── shared/                     # StatCard, PageHeader, ThemeToggle
├── lib/
│   ├── utils.ts                    # Utilitaires
│   └── supabase/                   # Client/server Supabase
├── store/
│   └── auth.ts                     # Zustand store
└── types/
    └── database.ts                 # Types TypeScript complets
```

## Fonctionnalités principales

### Dashboard Université (18 modules)
- Accueil avec statistiques et graphiques
- Gestion années académiques, filières, UE, matières
- Import résultats CSV/Excel avec validation
- Génération PV de délibération (format officiel)
- Publication + notifications email/SMS
- Portail public avec liens partageables
- Rapports & exports Excel/PDF
- Templates de documents personnalisables
- Gestion équipe admin (3 rôles)
- API keys + webhooks
- Abonnement + factures
- Support + archives

### Espace Étudiant
- Connexion matricule + code d'accès
- Consultation résultats détaillés par UE/matière
- Cellules rouges pour notes sous seuil
- Historique toutes sessions
- Téléchargement relevés PDF avec QR code
- Vérification authenticité documents

### Super Admin SaaS (15 modules)
- KPIs globaux (MRR, ARR, universités, étudiants)
- Gestion tenants multi-universités
- Plans tarifaires + coupons
- Facturation + relances
- Monitoring API temps réel
- Audit trail complet
- Sécurité + conformité RGPD

### API REST
- `POST /api/v1/results/import` — Import batch
- `GET /api/v1/results/{matricule}` — Résultats étudiant
- `GET /api/v1/pv/{session_id}` — PV complet
- `GET /api/v1/verify/{token}` — Vérification QR (public)
- `GET /api/v1/students` — Liste étudiants
- `POST /api/v1/students` — Import étudiants

## Déploiement

```bash
# Vercel (recommandé)
npm i -g vercel
vercel --prod

# Variables d'env à configurer sur Vercel dashboard
```

## Sécurité

- Row Level Security (RLS) Supabase sur toutes les tables
- API keys hashées SHA-256 (jamais stockées en clair)
- JWT pour authentification admin
- Audit trail de toutes les actions
- QR code unique par document pour anti-fraude
