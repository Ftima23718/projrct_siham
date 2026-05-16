# Guide de commande pour un agent IA

## 1. Objectif

Ce document contient une liste complète de commandes/prompts pour un agent IA afin de développer une application web de gestion des produits depuis le début, avec :
- Backend
- Frontend
- Base de données
- Docker

## 2. Prompts pour l’agent IA

### 2.1. Prompt global de démarrage

"Tu es un assistant de développement. Crée une application web de gestion des produits, comprenant backend, frontend et base de données. Donne-moi un plan complet de bout en bout, les commandes à exécuter, les fichiers à créer et le code nécessaire."

### 2.2. Prompt de conception et d’architecture

"Établis le cahier des charges, le modèle de données, l’architecture technique et les diagrammes UML (classes, cas d’utilisation, séquence). Définis les entités, les relations et les flux métiers."

### 2.3. Prompt pour le backend

"Crée le backend en Node.js avec Express. Implémente :
- modèles `Product`, `Category`, `User`, `Role`, `InventoryMovement`
- routes CRUD pour `products` et `categories`
- routes d’authentification JWT
- gestion des rôles et des permissions
- validation des données
- logique de gestion de stock"

"Donne le code des contrôleurs, services, routes, middlewares et migrations. Ajoute également les tests unitaires et d’intégration pour le backend."

### 2.4. Prompt pour le frontend

"Crée le frontend en React (ou Vue/Angular si précisé) avec les pages et composants suivants :
- login
- tableau de bord
- liste des produits
- formulaire produit
- liste des catégories

Intègre les appels API vers le backend, la gestion de l’authentification côté client, la validation des formulaires et un design responsive."

### 2.5. Prompt pour la base de données

"Définis le schéma de la base de données pour `Product`, `Category`, `User`, `Role`, `InventoryMovement`. Donne les scripts SQL ou les migrations ORM, ainsi que les relations et contraintes nécessaires."

"Prépare un `docker-compose.yml` pour exécuter la base de données en conteneur, avec volume persistant et variables d’environnement."

### 2.6. Prompt pour Docker

"Fournis les commandes Docker nécessaires pour lancer PostgreSQL ou MySQL, ainsi que les commandes `docker compose` pour démarrer, arrêter et inspecter les services."

## 3. Liste de tâches complètes étape par étape

### 3.1. Phase 1 : Conception et préparation

1. Rédiger le cahier des charges : objectifs, périmètre, acteurs, besoins fonctionnels et contraintes techniques.
2. Choisir la stack technologique : backend, frontend, base de données.
3. Définir l’architecture globale : API REST, interfaces, schéma de données.
4. Créer les diagrammes UML : classes, cas d’utilisation, séquence/activité.
5. Préparer l’environnement de développement : Git, Docker, éditeur et structure de projet.

### 3.2. Phase 2 : Base de données

1. Choisir le SGBD (PostgreSQL ou MySQL).
2. Définir les tables et colonnes : `products`, `categories`, `users`, `roles`, `inventory_movements`.
3. Déterminer les clés primaires et étrangères.
4. Ajouter les index nécessaires sur les champs de recherche.
5. Écrire les migrations ou les scripts SQL.
6. Préparer des jeux de données de test.
7. Configurer l’accès depuis le backend.
8. Tester la connexion à la base de données et l’exécution des migrations.

### 3.3. Phase 3 : Backend

1. Initialiser le projet backend.
2. Installer les dépendances.
3. Créer la structure de dossiers : modèles, contrôleurs, services, routes, middlewares, config.
4. Implémenter les entités métier.
5. Configurer la connexion à la base de données.
6. Créer les routes et contrôleurs CRUD.
7. Développer l’authentification et la gestion des rôles.
8. Ajouter la validation des données.
9. Ajouter la logique de gestion du stock et des mouvements d’inventaire.
10. Mettre en place les tests unitaires et d’intégration.
11. Documenter l’API.

### 3.4. Phase 4 : Frontend

1. Initialiser le projet frontend.
2. Installer les dépendances.
3. Créer la structure de dossiers : pages, composants, services, styles, routes.
4. Créer la page de connexion.
5. Créer le tableau de bord.
6. Créer la liste des produits et le formulaire produit.
7. Créer la liste des catégories.
8. Implémenter les appels API vers le backend.
9. Gérer l’authentification et la conservation du token.
10. Ajouter les validations de formulaire.
11. Gérer le filtrage et la recherche.
12. Implémenter le responsive design.
13. Ajouter des tests frontend.

### 3.5. Phase 5 : Qualité, tests et déploiement

1. Tester tous les flux métiers.
2. Corriger les bugs.
3. Optimiser l’interface.
4. Préparer la documentation utilisateur et technique.
5. Créer les Dockerfiles et `docker-compose.yml`.
6. Déployer l’application localement ou sur un cloud.
7. Vérifier la configuration, la sécurité et la disponibilité.

## 4. Tâches détaillées par domaine

### 4.1. Backend

- Initialisation du projet et configuration.
- Modélisation et migrations de la base de données.
- Création des routes CRUD.
- Contrôleurs métier et services.
- Authentification JWT.
- Gestion des rôles et permissions.
- Validation des entrées.
- Logging et gestion des erreurs.
- Tests unitaires et d’intégration.
- Documentation de l’API.

### 4.2. Frontend

- Initialisation du projet.
- Création des pages de base.
- Création des composants réutilisables.
- Routage et navigation.
- Appels API.
- Gestion des tokens et de l’état utilisateur.
- Validation des formulaires.
- Tableaux de bord et indicateurs.
- Responsive design.
- Tests UI.

### 4.3. Base de données

- Conception du schéma relationnel.
- Création des tables et contraintes.
- Scripts de migration.
- Chargement de données de test.
- Configuration de la connexion dans le backend.
- Sauvegarde et restauration.
- Dockerisation de la base.

## 5. Commandes Docker pour la base de données

### 5.1. PostgreSQL en conteneur

```bash
docker run -d --name gestion-produits-db \
  -e POSTGRES_DB=gestion_produits \
  -e POSTGRES_USER=admin \
  -e POSTGRES_PASSWORD=secret123 \
  -p 5432:5432 \
  postgres:15
```

### 5.2. MySQL en conteneur

```bash
docker run -d --name gestion-produits-db \
  -e MYSQL_DATABASE=gestion_produits \
  -e MYSQL_USER=admin \
  -e MYSQL_PASSWORD=secret123 \
  -e MYSQL_ROOT_PASSWORD=root123 \
  -p 3306:3306 \
  mysql:8.0
```

### 5.3. Fichier `docker-compose.yml`

```yaml
version: '3.9'
services:
  db:
    image: postgres:15
    container_name: gestion-produits-db
    environment:
      POSTGRES_DB: gestion_produits
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: secret123
    ports:
      - '5432:5432'
    volumes:
      - db-data:/var/lib/postgresql/data
  backend:
    build: ./backend
    depends_on:
      - db
    environment:
      DATABASE_URL: postgres://admin:secret123@db:5432/gestion_produits
    ports:
      - '4000:4000'
volumes:
  db-data:
```

### 5.4. Commandes `docker compose`

- `docker compose up -d`
- `docker compose down`
- `docker compose logs -f`
- `docker compose exec db psql -U admin -d gestion_produits`

## 6. Commandes et workflow pour créer le projet

### 6.1. Initialisation du dépôt

```bash
mkdir gestion-produits
cd gestion-produits
git init
```

### 6.2. Backend Node.js + Express

```bash
mkdir backend
cd backend
npm init -y
npm install express cors dotenv bcrypt jsonwebtoken pg sequelize sequelize-cli
npm install -D nodemon jest supertest
```

### 6.3. Frontend React

```bash
cd ..
npm create vite@latest frontend -- --template react
cd frontend
npm install
```

### 6.4. Mise en place de Docker

```bash
cd ..
# créer docker-compose.yml et Dockerfiles
```

## 7. Plan de projet détaillé étape par étape

### Sprint 1 : Conception

- Rédiger le cahier des charges.
- Définir l’architecture.
- Créer le modèle de données.
- Réaliser les diagrammes UML.
- Préparer l’environnement.

### Sprint 2 : Backend initial

- Initialiser le backend.
- Créer les modèles et la base.
- Implémenter les API CRUD.
- Ajouter l’authentification.
- Tester les endpoints.

### Sprint 3 : Frontend initial

- Initialiser le frontend.
- Créer les pages principales.
- Connecter au backend.
- Gérer l’authentification.
- Ajouter les formulaires.

### Sprint 4 : Stock et tableau de bord

- Implémenter la gestion du stock.
- Ajouter l’historique des mouvements.
- Créer les rapports.
- Ajouter le tableau de bord.

### Sprint 5 : Tests et déploiement

- Écrire les tests finaux.
- Corriger les bugs.
- Préparer Docker et le déploiement.
- Rédiger la documentation.

## 8. Notes importantes pour l’agent IA

- Respecter la séparation frontend/backend.
- Mettre en place la sécurité dès le départ.
- Tester chaque fonctionnalité à chaque étape.
- Documenter le code et les APIs.
- Utiliser Docker pour la base de données et le déploiement local.
