# Quick Start Guide

## 🚀 Démarrage rapide en 3 étapes

### 1. Vérifier les prérequis
```bash
docker --version
docker compose --version
```

### 2. Démarrer l'application
```bash
cd gestion-produits
docker compose up -d
```

### 3. Accéder à l'application
- **Frontend** : http://localhost:3000
- **Backend** : http://localhost:8080/api/auth/health

## 📋 Comptes de test

Après le démarrage, utilisez pour vous connecter :

**Admin**
- Email : admin@gestionproduits.com
- Password : (À créer via l'API de registration)

**Gestionnaire**
- Email : manager@gestionproduits.com
- Password : (À créer via l'API de registration)

**Employé**
- Email : employee@gestionproduits.com
- Password : (À créer via l'API de registration)

## ⚙️ Configuration

Copier les fichiers .env.example :
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Modifier les valeurs selon votre environnement.

## 📊 Base de données

Accéder à PostgreSQL :
```bash
docker compose exec postgres psql -U admin -d gestion_produits

# Commandes utiles
\dt              # Lister les tables
\d products      # Voir la structure d'une table
SELECT * FROM users;  # Requête
\q               # Quitter
```

## 🔍 Vérifications

Vérifier que tout fonctionne :
```bash
# Vérifier les services
docker compose ps

# Voir les logs
docker compose logs -f

# Test API
curl http://localhost:8080/api/auth/health

# Arrêter
docker compose down
```

## 🐛 Troubleshooting

### Les services ne démarrent pas
```bash
# Voir les erreurs
docker compose logs backend
docker compose logs postgres

# Redémarrer
docker compose restart
```

### Erreur de port déjà utilisé
```bash
# Vérifier quel processus utilise le port
lsof -i :8080  # Linux/Mac
netstat -ano | findstr :8080  # Windows
```

### Réinitialiser complètement
```bash
docker compose down -v
docker system prune -a
docker compose up -d
```

## 📱 API Documentation

Type de données principal : JSON

### Authentification
```bash
POST /auth/register
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "accessToken": "eyJhbGciOiJIUzUxMi...",
  "tokenType": "Bearer",
  "expiresIn": 86400000
}
```

```bash
POST /auth/login
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Utiliser le token
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:8080/api/products
```

## 📚 Ressources

- [Documentation complète](./README.md)
- [Cahier des charges](./cahier_des_charges/)
- [Prompt complet agent IA](./cahier_des_charges/prompt_complet_react_springboot.md)

## Prochaines étapes

1. ✅ Infrastructure en place
2. 🔄 Développement frontend (composants)
3. 🔄 Développement backend (services avancés)
4. 🔄 Tests
5. 🔄 Déploiement

Consultez `INITIALISATION_RESUMÉ.md` pour les détails complets.
