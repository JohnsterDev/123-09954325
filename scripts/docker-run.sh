#!/bin/bash

# Script para executar os containers Docker
set -e

echo "🚀 Starting Vakinha Docker containers..."

# Verificar se o Docker está rodando
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Função para mostrar ajuda
show_help() {
    echo "Usage: $0 [OPTION]"
    echo ""
    echo "Options:"
    echo "  -d, --dev      Run in development mode"
    echo "  -p, --prod     Run in production mode with nginx proxy"
    echo "  -s, --stop     Stop all containers"
    echo "  -r, --restart  Restart all containers"
    echo "  -l, --logs     Show logs"
    echo "  -h, --help     Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0              # Run in production mode"
    echo "  $0 --dev        # Run in development mode"
    echo "  $0 --prod       # Run in production mode with nginx proxy"
}

# Função para executar em modo desenvolvimento
run_dev() {
    echo "🔧 Starting development environment..."
    docker-compose --profile dev up -d
    echo "✅ Development environment started!"
    echo "🌐 Access at: http://localhost:3001"
}

# Função para executar em modo produção
run_prod() {
    echo "🚀 Starting production environment..."
    docker-compose up -d
    echo "✅ Production environment started!"
    echo "🌐 Access at: http://localhost:3000"
}

# Função para executar em modo produção com nginx proxy
run_prod_proxy() {
    echo "🚀 Starting production environment with nginx proxy..."
    docker-compose --profile production up -d
    echo "✅ Production environment with proxy started!"
    echo "🌐 Access at: http://localhost (redirects to https)"
    echo "🔒 HTTPS at: https://localhost"
}

# Função para parar containers
stop_containers() {
    echo "🛑 Stopping all containers..."
    docker-compose down
    echo "✅ All containers stopped!"
}

# Função para reiniciar containers
restart_containers() {
    echo "🔄 Restarting containers..."
    docker-compose restart
    echo "✅ Containers restarted!"
}

# Função para mostrar logs
show_logs() {
    echo "📋 Showing logs..."
    docker-compose logs -f
}

# Processar argumentos
case "${1:-}" in
    -d|--dev)
        run_dev
        ;;
    -p|--prod)
        run_prod_proxy
        ;;
    -s|--stop)
        stop_containers
        ;;
    -r|--restart)
        restart_containers
        ;;
    -l|--logs)
        show_logs
        ;;
    -h|--help)
        show_help
        ;;
    "")
        run_prod
        ;;
    *)
        echo "❌ Unknown option: $1"
        show_help
        exit 1
        ;;
esac
