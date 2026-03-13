# 🌍 GeoEvent - Plateforme de Découverte d'Événements

Bienvenue dans **GeoEvent**, une application web moderne full-stack permettant aux utilisateurs de découvrir, créer et réserver des événements géolocalisés, ainsi que de partager leurs avis.

---

## 🚀 Fonctionnalités Principales

### 👤 Section Utilisateur (Frontend)
- **Authentification Interactive** : Inscription et connexion via des modales modernes avec un "cloud" animé (les yeux suivent le curseur) et des transitions fluides.
- **Découverte d'Événements (Hero Section 3D)** : Un carrousel de cartes en 3D avec un effet de rotation automatique et des indicateurs de pagination dynamiques.
- **Notifications Toast** : Système de notifications non intrusif pour guider l'utilisateur (ex: "Connectez-vous pour explorer").
- **Carte Interactive** : Visualisation des événements sur une carte interactive centrée sur le Maroc (Casablanca, Rabat, Tanger, Marrakech).
- **Tableau de Bord Personnel** : Gestion de ses propres événements créés, de ses réservations et de ses avis laissés.
- **Design Réactif & Moderne** : Utilisation de dégradés, d'effets "glassmorphism", de polices modernes et d'animations d'entrée (Parallax, Scroll Reveal).
- **Mode Hors-Ligne** : Affichage discret d'un indicateur lorsque l'utilisateur perd sa connexion internet.

### ⚙️ Section Serveur (Backend)
- **API RESTful** : Architecture de contrôleurs et de routes clairs (Utilisateurs, Événements, Avis, Réservations).
- **Sécurité** : 
  - Hashage des mots de passe (Bcrypt).
  - Protection des routes via tokens JWT (JSON Web Tokens).
  - Validation stricte des données entrantes via des middlewares (`validate.js`).
- **Base de Données Relationnelle** : Récemment migré de SQLite vers **MySQL** pour une meilleure scalabilité et administration via phpMyAdmin.
- **Gestion des Erreurs** : Middleware centralisé pour capturer et formater proprement toutes les erreurs de l'API (`errorHandler.js`).

---

## 🛠️ Stack Technique

### Frontend
- **Framework** : React 18 avec TypeScript (généré via Vite).
- **Routage** : `react-router-dom` pour la navigation client-side.
- **Style** : CSS Vanilla moderne avec variables CSS (Design System natif).
- **Icônes** : `lucide-react` pour des icônes SVG légères et cohérentes.
- **Gestion d'État** : Contexte React natif (`AuthContext`).

### Backend
- **Environnement** : Node.js.
- **Framework Web** : Express.js.
- **Base de données** : MySQL (via le driver `mysql2` ou `sequelize` selon l'implémentation).
- **Sécurité & Authentification** : `jsonwebtoken`, `bcryptjs`, `cors`.

---

## 📂 Architecture du Projet

Le projet est divisé en deux répertoires principaux : `frontend` et `backend`.

```text
react-app/
├── backend/                  # Serveur Node.js / Express
│   ├── config/               # Configuration (ex: db.js pour MySQL)
│   ├── controllers/          # Logique métier (ex: authController, eventController)
│   ├── middlewares/          # Fonctions intermédiaires (auth, errorHandler, validate)
│   ├── routes/               # Définition des endpoints API
│   ├── .env                  # Variables d'environnement (PORT, DB_HOST, JWT_SECRET)
│   └── server.js             # Point d'entrée principal du serveur
│
└── frontend/                 # Application React / Vite
    ├── public/               # Assets statiques (logo, images, etc.)
    ├── src/
    │   ├── components/       # Composants réutilisables (register, login, logos, ui)
    │   ├── contexts/         # Contextes React (AuthContext)
    │   ├── data/             # Données mockées ou constantes textuelles (constants.ts)
    │   ├── footer/           # Composant de pied de page complet
    │   ├── home/             # Composants spécifiques à la page d'accueil (Home.tsx, Home.css)
    │   ├── hooks/            # Custom hooks (useCardRotation, useScrollReveal)
    │   ├── Navbar/           # Barre de navigation
    │   ├── pages/            # Vues principales (Dashboard, Map, Events, Reviews, NewEvent)
    │   ├── services/         # Appels API (api.ts avec Axios/Fetch)
    │   ├── App.tsx           # Configuration des routes frontend
    │   └── main.tsx          # Point d'entrée React
    ├── index.html            # Template HTML principal (avec balises SEO optimisées)
    └── package.json          # Dépendances frontend
```

---

## 🎨 Dernières Améliorations Apportées

1. **Performances & Propreté** : 
   - Nettoyage massif du code mort dans tout le projet.
   - Suppression des commentaires et explications redondantes pour un code plus professionnel.
2. **Amélioration de l'Expérience Utilisateur (UX)** :
   - Remplacement des messages d'erreur intrusifs par des "Toasts" toast stylisés (alerte non bloquante en haut de l'écran).
   - Ajout d'animations d'apparition (`scale-up` / `fade-in`) sur les modales de connexion.
   - Ajout d'une pagination dynamique à points sous les cartes du carrousel de la page d'accueil.
3. **SEO (Search Engine Optimization)** :
   - Implémentation complète des balises *Open Graph* et *Twitter Cards* dans `index.html` pour un partage de liens avec aperçu esthétique sur les réseaux sociaux.
4. **Base de données** :
   - Transition réussie de SQLite à MySQL.

---

## 🏃‍♂️ Comment lancer le projet en local

1. **Backend** :
   - Ouvrir un terminal dans `/backend`.
   - Lancer la commande : `npm run dev` ou `node server.js`.
   - S'assurer que le service MySQL local (ex: XAMPP, WAMP, ou Docker) est démarré et que la base de données est créée.

2. **Frontend** :
   - Ouvrir un terminal séparé dans `/frontend`.
   - Lancer la commande : `npm run dev`.
   - L'application sera accessible sur `http://localhost:5173`.
# Geolocated-event-
