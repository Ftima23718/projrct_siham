#!/bin/bash

echo "========================================="
echo "Gestion des Produits - Démarrage"
echo "========================================="

echo "Vérification de Docker..."
if ! command -v docker &> /dev/null; then
    echo "❌ Docker n'est pas installé"
    exit 1
fi

echo "✓ Docker trouvé"

echo "Démarrage des services avec Docker Compose..."
docker compose up -d

echo ""
echo "Attendre que les services démarrent..."
sleep 5

echo ""
echo "Vérification de l'état des services..."
docker compose ps

echo ""
echo "========================================="
echo "✓ Services démarrés !"
echo "========================================="
echo ""
echo "Accès aux applications :"
echo "  Frontend  : http://localhost:3000"
echo "  Backend   : http://localhost:8080/api"
echo "  Database  : postgresql://admin:secret123@localhost:5432/gestion_produits"
echo ""
echo "Commandes utiles :"
echo "  Logs backend  : docker compose logs -f backend"
echo "  Logs frontend : docker compose logs -f frontend"
echo "  Arrêter       : docker compose down"
echo ""
