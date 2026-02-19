# Joya Energy - Client Onboarding

Onboarding client pour la plateforme JOYA Energy (ESCO).

## Structure

```
joya-onboarding/
├── packages/
│   ├── backend/    # MongoDB models, config
│   ├── frontend/   # Next.js + Joya UI
│   └── shared/     # Types partagés
└── package.json
```

## Démarrage

```bash
npm install
npm run dev          # Lance le frontend (port 3000)
npm run dev:backend  # Lance le backend (connexion MongoDB)
```

## Backend

- Modèles: Company, Onboarding, File, StegBill, ActivityLog
- MongoDB + Mongoose
- Variable d'environnement: `MONGODB_URI`

## Frontend

- Next.js 13, Tailwind, palette Joya
- Redirection automatique vers /onboarding
- Étape 1: Informations entreprise
