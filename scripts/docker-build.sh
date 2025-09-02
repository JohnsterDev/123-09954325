#!/bin/bash

# Script para build da imagem Docker
set -e

echo "🐳 Building Vakinha Docker image..."

# Build da imagem
docker build -t vakinha-app:latest .

echo "✅ Build completed successfully!"
echo "📦 Image: vakinha-app:latest"
echo ""
echo "🚀 To run the container:"
echo "   docker run -p 3000:80 vakinha-app:latest"
echo ""
echo "🔧 To run with docker-compose:"
echo "   docker-compose up"
