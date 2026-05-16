# Gestion des Produits - Application Web

Application complète de gestion des produits avec frontend React, backend Spring Boot et PostgreSQL.

## Architecture

- **Frontend** : React 18 + Vite
- **Backend** : Spring Boot 3.2 + Java 17
- **Database** : PostgreSQL 15
- **Authentification** : JWT
- **Conteneurisation** : Docker & Docker Compose

## Fonctionnalités

- ✅ Authentification et autorisations
- ✅ Gestion des produits (CRUD)
- ✅ Gestion des catégories
- ✅ Suivi du stock et inventaire
- ✅ Notifications
- ✅ Tableau de bord
- ✅ Rapports et exports
- ✅ Rôles et permissions granulaires

## Installation et démarrage

### Prérequis

- Docker et Docker Compose installés
- Git

### Démarrage avec Docker Compose

```bash
# Cloner l'application
cd gestion-produits

# Démarrer les services
docker compose up -d

# Vérifier que tous les services sont en cours d'exécution
docker compose ps
```

### Accès aux applications

- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:8080/api
- **Base de données** : localhost:5432

### Commandes Docker Compose utiles

```bash
# Voir les logs
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs -f postgres

# Accéder à la base de données
docker compose exec postgres psql -U admin -d gestion_produits

# Arrêter les services
docker compose down

# Redémarrer les services
docker compose restart
```

## Développement local

### Backend

```bash
cd backend

# Installer les dépendances
mvn clean install

# Lancer l'application
mvn spring-boot:run
```

### Frontend

```bash
cd frontend

# Installer les dépendances
npm install

# Lancer l'application en mode développement
npm run dev

# Build pour la production
npm run build
```

## API Endpoints

### Authentification
- `POST /auth/register` - Inscription
- `POST /auth/login` - Connexion

### Produits
- `GET /products` - Lister tous (pagination)
- `GET /products/{id}` - Détails
- `POST /products` - Créer
- `PUT /products/{id}` - Modifier
- `DELETE /products/{id}` - Supprimer
- `GET /products/search?q=...` - Rechercher

### Catégories
- `GET /categories` - Lister
- `GET /categories/{id}` - Détails
- `POST /categories` - Créer
- `PUT /categories/{id}` - Modifier
- `DELETE /categories/{id}` - Supprimer

### Mouvements d'inventaire
- `GET /inventory-movements` - Lister
- `GET /inventory-movements/product/{id}` - Par produit
- `POST /inventory-movements` - Créer

### Notifications
- `GET /notifications/user/{id}` - Lister
- `PUT /notifications/{id}/read` - Marquer comme lue
- `DELETE /notifications/{id}` - Supprimer

## Structure du projet

```
gestion-produits/
├── backend/                          # Spring Boot application
│   ├── pom.xml
│   ├── Dockerfile
│   └── src/
│       └── main/
│           ├── java/com/gestionproduits/
│           │   ├── config/           # Configuration
│           │   ├── controller/       # REST controllers
│           │   ├── service/          # Logique métier
│           │   ├── repository/       # Accès données
│           │   ├── entity/           # Modèles JPA
│           │   ├── dto/              # Data Transfer Objects
│           │   ├── security/         # JWT & Sécurité
│           │   └── exception/        # Exceptions
│           └── resources/
│               ├── application.yml
│               └── db/migration/     # Flyway migrations
├── frontend/                         # React application
│   ├── package.json
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── components/               # Composants React
│       ├── pages/                    # Pages
│       ├── services/                 # Services API
│       ├── store/                    # Redux store
│       ├── App.jsx
│       └── main.jsx
├── docker-compose.yml
└── README.md
```

## Configuration

### Variables d'environnement

#### Backend (application.yml)

```yaml
spring:
  datasource:
    url: jdbc:postgresql://postgres:5432/gestion_produits
    username: admin
    password: secret123

app:
  jwtSecret: your-secret-key
  jwtExpiration: 86400000  # 24 heures
```

#### Frontend (.env)

```
VITE_API_URL=http://localhost:8080/api
```

## Authentification

L'application utilise JWT (JSON Web Token) pour l'authentification.

### Flux d'authentification

1. L'utilisateur se connecte avec email/password
2. Le backend valide et génère un JWT
3. Le frontend stocke le token
4. Le token est envoyé dans les headers des requêtes suivantes

### Rôles et permissions

- **ADMIN** : Accès complet
- **GESTIONNAIRE** : Gestion produits, catégories, stock
- **EMPLOYEE** : Consultation uniquement

## Tests

### Backend (à implementer)

```bash
cd backend
mvn test
```

### Frontend (à implementer)

```bash
cd frontend
npm test
```

## Déploiement en production

### Prérequis

- Server avec Docker/Docker Compose
- Domaine DNS
- SSL/TLS certificate (optionnel mais recommandé)

### Étapes

1. Modifier les variables d'environnement dans `docker-compose.yml`
2. Mettre à jour les secrets JWT
3. Configurer la base de données persistante
4. Déployer : `docker compose -f docker-compose.yml up -d`

## Logs et debugging

```bash
# Logs backend
docker compose logs -f backend

# Logs frontend
docker compose logs -f frontend

# Logs database
docker compose logs -f postgres
```

## Problématiques courantes

### La connexion à la base de données échoue

Vérifier que PostgreSQL est démarré :
```bash
docker compose ps postgres
```

### Le frontend ne peut pas joindre le backend

Vérifier que le backend est démarré et accessible :
```bash
curl http://localhost:8080/api/auth/health
```

### Permission refusée dans Docker

Vérifier les permissions des fichiers.

## Contribution

Pour contribuer au projet :

1. Fork le repository
2. Créer une branche pour sa fonctionnalité
3. Committer les changements
4. Pousser vers la branche
5. Ouvrir une Pull Request

## License

MIT License

## Support

Pour toute question ou problème, veuillez créer une issue.
