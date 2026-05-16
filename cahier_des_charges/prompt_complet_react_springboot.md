# Prompt complet pour agent IA - Application de gestion des produits

## Prompt global complet

Tu es un assistant de développement expert. Tu dois créer une application web complète de gestion des produits avec :

### Stack technologique
- **Frontend** : React.js avec Vite, Axios, React Router, Redux/Zustand(state management)
- **Backend** : Java 17+ avec Spring Boot 3, Spring Data JPA, Spring Security
- **Base de données** : PostgreSQL
- **Authentification** : JWT (JSON Web Token)
- **API** : REST API
- **Conteneurisation** : Docker et Docker Compose

### Objectif complet
Créer une application web professionnelle permettant de gérer :
- Un catalogue de produits
- Les catégories de produits
- Le stock et l'inventaire
- Les utilisateurs avec authentification
- Les rôles et les permissions
- Les mouvements de stock
- Les rapports et statistiques
- Les notifications

---

## Spécifications détaillées

### 1. Entités métier

#### 1.1. Produit (Product)
- ID unique
- Nom
- Référence (SKU)
- Description
- Prix unitaire
- Quantité en stock
- Stock minimum (alerte)
- Catégorie (FK)
- Statut (actif/inactif)
- Date de création
- Date de dernière modification

#### 1.2. Catégorie (Category)
- ID unique
- Nom
- Description
- Icône/image
- Date de création

#### 1.3. Utilisateur (User)
- ID unique
- Nom complet
- Email (unique)
- Mot de passe (hashé)
- Rôle (FK)
- Statut (actif/inactif)
- Date de création
- Dernière connexion

#### 1.4. Rôle (Role)
- ID unique
- Nom (Admin, Gestionnaire, Employé)
- Description
- Liste des permissions

#### 1.5. Permission (Permission)
- ID unique
- Code (CREATE_PRODUCT, UPDATE_PRODUCT, etc.)
- Description

#### 1.6. Mouvement de stock (InventoryMovement)
- ID unique
- Produit (FK)
- Type (ENTRÉE, SORTIE, AJUSTEMENT)
- Quantité
- Raison (Vente, Réception, Correction, etc.)
- Date
- Utilisateur (FK)
- Notes

#### 1.7. Notification (Notification)
- ID unique
- Utilisateur (FK)
- Type (STOCK_BAS, PRIX_CHANGE, etc.)
- Message
- Lue (booléen)
- Date de création

---

### 2. Fonctionnalités complètes

#### 2.1. Authentification et autorisation
- Inscription d'utilisateur
- Connexion avec JWT
- Déconnexion
- Rafraîchissement du token
- Gestion des rôles et permissions
- Contrôle d'accès basé sur les rôles (RBAC)

#### 2.2. Gestion des produits
- Afficher tous les produits (avec pagination et filtres)
- Afficher un produit par ID
- Créer un nouveau produit
- Modifier un produit
- Supprimer un produit
- Rechercher par nom, référence ou description
- Filtrer par catégorie
- Filtrer par statut
- Exporter la liste (CSV)
- Importer des produits (CSV)

#### 2.3. Gestion des catégories
- Afficher toutes les catégories
- Créer une catégorie
- Modifier une catégorie
- Supprimer une catégorie
- Vérifier l'utilisation avant suppression

#### 2.4. Gestion du stock
- Consulter le stock disponible
- Ajuster le stock (entrée/sortie/correction)
- Alertes pour stock faible
- Historique des mouvements
- Recherche par mouvement
- Filtrer par type de mouvement
- Générer un rapport d'inventaire

#### 2.5. Gestion des utilisateurs
- Afficher tous les utilisateurs
- Créer un utilisateur
- Modifier un utilisateur
- Désactiver/Réactiver un utilisateur
- Changer les permissions d'un utilisateur
- Changer son propre mot de passe

#### 2.6. Tableau de bord
- Nombre total de produits
- Nombre de catégories
- Stock total (valeur)
- Produits en rupture
- Produits avec stock faible
- Nombre de produits actifs/inactifs
- Graphiques et statistiques
- Derniers mouvements de stock

#### 2.7. Rapports et exports
- Rapport d'inventaire (PDF/CSV)
- Rapport par catégorie
- Rapport des produits en rupture
- Rapport historique de stock
- Export liste produits

#### 2.8. Notifications
- Alerte stock faible
- Alerte rupture de stock
- Notifications de changements
- Marquer comme lue
- Supprimer les notifications

#### 2.9. Validation et sécurité
- Validation des champs côté frontend et backend
- Hachage des mots de passe (bcrypt)
- Tokens JWT avec expiration
- CORS configuré
- Validation CSRF (si nécessaire)
- Audit des actions

---

### 3. Architecture du backend Spring Boot

```
src/
├── main/
│   ├── java/com/gestionproduits/
│   │   ├── GestionProduitsApplication.java
│   │   ├── config/
│   │   │   ├── JwtConfig.java
│   │   │   ├── SecurityConfig.java
│   │   │   └── CorsConfig.java
│   │   ├── controller/
│   │   │   ├── AuthController.java
│   │   │   ├── ProductController.java
│   │   │   ├── CategoryController.java
│   │   │   ├── InventoryMovementController.java
│   │   │   ├── UserController.java
│   │   │   ├── DashboardController.java
│   │   │   └── NotificationController.java
│   │   ├── service/
│   │   │   ├── AuthService.java
│   │   │   ├── ProductService.java
│   │   │   ├── CategoryService.java
│   │   │   ├── InventoryMovementService.java
│   │   │   ├── UserService.java
│   │   │   ├── DashboardService.java
│   │   │   └── NotificationService.java
│   │   ├── repository/
│   │   │   ├── ProductRepository.java
│   │   │   ├── CategoryRepository.java
│   │   │   ├── UserRepository.java
│   │   │   ├── RoleRepository.java
│   │   │   ├── InventoryMovementRepository.java
│   │   │   ├── NotificationRepository.java
│   │   │   └── PermissionRepository.java
│   │   ├── entity/
│   │   │   ├── Product.java
│   │   │   ├── Category.java
│   │   │   ├── User.java
│   │   │   ├── Role.java
│   │   │   ├── Permission.java
│   │   │   ├── InventoryMovement.java
│   │   │   └── Notification.java
│   │   ├── dto/
│   │   │   ├── ProductDTO.java
│   │   │   ├── CategoryDTO.java
│   │   │   ├── UserDTO.java
│   │   │   ├── LoginDTO.java
│   │   │   ├── JwtTokenDTO.java
│   │   │   └── InventoryMovementDTO.java
│   │   ├── security/
│   │   │   ├── JwtTokenProvider.java
│   │   │   ├── JwtAuthenticationFilter.java
│   │   │   └── CustomUserDetailsService.java
│   │   ├── exception/
│   │   │   ├── ResourceNotFoundException.java
│   │   │   ├── UnauthorizedException.java
│   │   │   └── GlobalExceptionHandler.java
│   │   └── util/
│   │       └── ApiHelpers.java
│   └── resources/
│       ├── application.yml
│       ├── application-dev.yml
│       └── db/migration/
│           ├── V1__init_schema.sql
│           ├── V2__insert_roles.sql
│           └── V3__insert_permissions.sql
└── test/
    └── java/com/gestionproduits/
        ├── controller/
        ├── service/
        └── repository/
```

---

### 4. Architecture du frontend React

```
src/
├── components/
│   ├── common/
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Footer.jsx
│   │   ├── Modal.jsx
│   │   ├── Spinner.jsx
│   │   └── NotificationBell.jsx
│   ├── auth/
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   └── ProtectedRoute.jsx
│   ├── product/
│   │   ├── ProductList.jsx
│   │   ├── ProductForm.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── ProductSearch.jsx
│   │   └── ProductFilters.jsx
│   ├── category/
│   │   ├── CategoryList.jsx
│   │   └── CategoryForm.jsx
│   ├── inventory/
│   │   ├── InventoryMovement.jsx
│   │   ├── InventoryHistory.jsx
│   │   └── StockAlert.jsx
│   ├── dashboard/
│   │   ├── Dashboard.jsx
│   │   ├── StatisticCard.jsx
│   │   ├── Chart.jsx
│   │   └── RecentActivity.jsx
│   ├── user/
│   │   ├── UserList.jsx
│   │   └── UserForm.jsx
│   └── report/
│       ├── ReportPage.jsx
│       ├── ExportButton.jsx
│       └── ReportFilters.jsx
├── pages/
│   ├── HomePage.jsx
│   ├── NotFoundPage.jsx
│   └── UnauthorizedPage.jsx
├── services/
│   ├── api.js
│   ├── authService.js
│   ├── productService.js
│   ├── categoryService.js
│   ├── inventoryService.js
│   ├── userService.js
│   ├── dashboardService.js
│   └── notificationService.js
├── store/
│   ├── slices/
│   │   ├── authSlice.js
│   │   ├── productSlice.js
│   │   ├── categorySlice.js
│   │   ├── notificationSlice.js
│   │   └── uiSlice.js
│   └── store.js
├── hooks/
│   ├── useAuth.js
│   ├── useProduct.js
│   ├── useNotification.js
│   └── useApi.js
├── styles/
│   ├── index.css
│   ├── variables.css
│   └── components.css
├── utils/
│   ├── formatters.js
│   ├── validators.js
│   ├── constants.js
│   └── storage.js
├── App.jsx
├── App.css
├── index.jsx
└── main.jsx
```

---

### 5. Endpoints de l'API

#### 5.1. Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `POST /api/auth/logout` - Déconnexion
- `POST /api/auth/refresh-token` - Rafraîchir le token

#### 5.2. Produits
- `GET /api/products` - Liste (avec pagination, filtres)
- `GET /api/products/{id}` - Détails
- `POST /api/products` - Créer
- `PUT /api/products/{id}` - Modifier
- `DELETE /api/products/{id}` - Supprimer
- `GET /api/products/search?q=...` - Rechercher
- `POST /api/products/import` - Importer CSV
- `GET /api/products/export` - Exporter CSV

#### 5.3. Catégories
- `GET /api/categories` - Liste
- `GET /api/categories/{id}` - Détails
- `POST /api/categories` - Créer
- `PUT /api/categories/{id}` - Modifier
- `DELETE /api/categories/{id}` - Supprimer

#### 5.4. Mouvements de stock
- `GET /api/inventory-movements` - Liste
- `GET /api/inventory-movements/{id}` - Détails
- `POST /api/inventory-movements` - Créer mouvement
- `GET /api/inventory-movements/product/{productId}` - Historique produit

#### 5.5. Utilisateurs
- `GET /api/users` - Liste
- `GET /api/users/{id}` - Détails
- `POST /api/users` - Créer
- `PUT /api/users/{id}` - Modifier
- `DELETE /api/users/{id}` - Désactiver
- `PUT /api/users/{id}/password` - Changer mot de passe

#### 5.6. Tableau de bord
- `GET /api/dashboard/statistics` - Statistiques
- `GET /api/dashboard/low-stock-products` - Produits faible stock
- `GET /api/dashboard/recent-movements` - Derniers mouvements

#### 5.7. Notifications
- `GET /api/notifications` - Liste
- `PUT /api/notifications/{id}/read` - Marquer comme lue
- `DELETE /api/notifications/{id}` - Supprimer

---

### 6. Schéma de la base de données

```sql
-- Rôles
CREATE TABLE roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Permissions
CREATE TABLE permissions (
    id SERIAL PRIMARY KEY,
    code VARCHAR(100) UNIQUE NOT NULL,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Rôle-Permission (Many-to-Many)
CREATE TABLE role_permissions (
    role_id INT NOT NULL,
    permission_id INT NOT NULL,
    PRIMARY KEY (role_id, permission_id),
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
    FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE
);

-- Utilisateurs
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role_id INT NOT NULL,
    status VARCHAR(20) DEFAULT 'ACTIVE',
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES roles(id)
);

-- Catégories
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    icon_url VARCHAR(510),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Produits
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    reference VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    quantity INT NOT NULL DEFAULT 0,
    minimum_quantity INT DEFAULT 5,
    category_id INT NOT NULL,
    status VARCHAR(20) DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id),
    INDEX idx_category_id (category_id),
    INDEX idx_reference (reference),
    INDEX idx_name (name)
);

-- Mouvements d'inventaire
CREATE TABLE inventory_movements (
    id SERIAL PRIMARY KEY,
    product_id INT NOT NULL,
    type VARCHAR(50) NOT NULL,
    quantity INT NOT NULL,
    reason VARCHAR(255),
    notes TEXT,
    user_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    INDEX idx_product_id (product_id),
    INDEX idx_created_at (created_at)
);

-- Notifications
CREATE TABLE notifications (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    type VARCHAR(50) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id)
);

CREATE INDEX idx_products_search ON products(name, reference);
```

---

### 7. Docker et déploiement

#### 7.1. `docker-compose.yml`

```yaml
version: '3.9'

services:
  postgres:
    image: postgres:15-alpine
    container_name: gestion-produits-db
    environment:
      POSTGRES_DB: gestion_produits
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: secret123
    ports:
      - '5432:5432'
    volumes:
      - postgres-data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U admin"]
      interval: 10s
      timeout: 5s
      retries: 5

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: gestion-produits-backend
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/gestion_produits
      SPRING_DATASOURCE_USERNAME: admin
      SPRING_DATASOURCE_PASSWORD: secret123
    ports:
      - '8080:8080'
    depends_on:
      postgres:
        condition: service_healthy
    restart: on-failure

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    container_name: gestion-produits-frontend
    ports:
      - '3000:3000'
    environment:
      REACT_APP_API_URL: http://backend:8080/api
    depends_on:
      - backend
    restart: on-failure

volumes:
  postgres-data:
```

#### 7.2. `Dockerfile` Backend (Spring Boot)

```dockerfile
FROM maven:3.9-eclipse-temurin-17 AS builder
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline
COPY src ./src
RUN mvn clean package -DskipTests

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar
EXPOSE 8080
CMD ["java", "-jar", "app.jar"]
```

#### 7.3. `Dockerfile` Frontend (React)

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json .
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 3000
CMD ["nginx", "-g", "daemon off;"]
```

---

### 8. Tâches de développement complètes

#### Phase 1 : Conception (1 semaine)
- [ ] Rédiger le cahier des charges complet
- [ ] Modéliser le schéma de données
- [ ] Créer les diagrammes UML
- [ ] Définir l'architecture technique
- [ ] Préparer l'environnement de développement

#### Phase 2 : Mise en place initiale (1 semaine)
- [ ] Initialiser le projet Spring Boot
- [ ] Initialiser le projet React
- [ ] Configurer Git et Docker
- [ ] Configurer la base de données
- [ ] Tester la connexion backend/DB

#### Phase 3 : Backend - Authentification (1 semaine)
- [ ] Configurer Spring Security
- [ ] Implémenter JWT
- [ ] Coder l'entité User et Role
- [ ] Coder AuthService et AuthController
- [ ] Créer les endpoints login/register/refresh
- [ ] Tester l'authentification

#### Phase 4 : Backend - CRUD Produits (1 semaine)
- [ ] Créer l'entité Product et Category
- [ ] Coder ProductRepository et CategoryRepository
- [ ] Coder ProductService et CategoryService
- [ ] Coder ProductController et CategoryController
- [ ] Ajouter la validation
- [ ] Tester les endpoints

#### Phase 5 : Backend - Stock et mouvements (1 semaine)
- [ ] Créer l'entité InventoryMovement
- [ ] Coder InventoryMovementService
- [ ] Implémenter la logique d'ajustement de stock
- [ ] Ajouter les alertes de stock faible
- [ ] Coder les endpoints d'inventaire
- [ ] Tester les flux de stock

#### Phase 6 : Backend - Fonctionnalités avancées (1 semaine)
- [ ] Dashboard et statistiques
- [ ] Notifications
- [ ] Export CSV et PDF
- [ ] Audit des actions
- [ ] Tests unitaires
- [ ] Tests d'intégration

#### Phase 7 : Frontend - Pages de base (1 semaine)
- [ ] Créer la structure React
- [ ] Implémenter le routage
- [ ] Créer la page Login/Register
- [ ] Tester l'authentification côté client

#### Phase 8 : Frontend - Pages produits (1 semaine)
- [ ] Créer ProductList avec tableau
- [ ] Créer ProductForm (CRUD)
- [ ] Implémenter la recherche et filtres
- [ ] Tester l'intégration API

#### Phase 9 : Frontend - Autres pages (1 semaine)
- [ ] Pages catégories
- [ ] Page inventaire et mouvements
- [ ] Dashboard avec graphiques
- [ ] Page utilisateurs

#### Phase 10 : Frontend - Polish et tests (1 semaine)
- [ ] Responsive design
- [ ] Tests unitaires React
- [ ] Tests E2E
- [ ] Optimisation performance

#### Phase 11 : Tests finaux et bug fixes (1 semaine)
- [ ] Tests de bout en bout
- [ ] Vérifications de sécurité
- [ ] Corrections des bugs
- [ ] Optimisations

#### Phase 12 : Déploiement et documentation (1 semaine)
- [ ] Configurer Docker et docker-compose
- [ ] Déploiement local
- [ ] Rédiger la documentation
- [ ] Guide d'utilisation

---

### 9. Instructions pour démarrer

1. **Initialiser le projet**
   ```bash
   mkdir gestion-produits
   cd gestion-produits
   git init
   ```

2. **Créer la structure**
   ```bash
   mkdir backend frontend
   ```

3. **Backend Spring Boot**
   ```bash
   cd backend
   mvn archetype:generate -DgroupId=com.gestionproduits -DartifactId=gestion-produits-api -DarchetypeArtifactId=maven-archetype-quickstart
   # ou utiliser Spring Initializr (start.spring.io)
   ```

4. **Frontend React**
   ```bash
   cd ../frontend
   npm create vite@latest . -- --template react
   npm install
   ```

5. **Docker Compose**
   ```bash
   cd ..
   # Placer le docker-compose.yml à la racine
   docker compose up -d
   ```

6. **Commandes utiles**
   ```bash
   docker compose logs -f backend
   docker compose exec postgres psql -U admin -d gestion_produits
   docker compose down
   ```

---

### 10. Recommandations

- Commencer par le backend et les APIs
- Tester chaque endpoint avec Postman ou Insomnia
- Implémenter une logique métier solide
- Sécuriser l'application dès le départ
- Rédiger les tests au fur et à mesure
- Documenter le code régulièrement
- Utiliser Docker pour la consistance
