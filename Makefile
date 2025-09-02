# Makefile para Vakinha Docker
.PHONY: help build build-dev run run-dev run-prod stop restart logs clean

# Variáveis
IMAGE_NAME = vakinha-app
TAG = latest
COMPOSE_FILE = docker-compose.yml

# Ajuda
help:
	@echo "🐳 Vakinha Docker Commands"
	@echo ""
	@echo "Build:"
	@echo "  make build        - Build da imagem de produção"
	@echo "  make build-dev    - Build da imagem de desenvolvimento"
	@echo ""
	@echo "Run:"
	@echo "  make run          - Executar em modo produção"
	@echo "  make run-dev      - Executar em modo desenvolvimento"
	@echo "  make run-prod     - Executar em modo produção com nginx proxy"
	@echo ""
	@echo "Management:"
	@echo "  make stop         - Parar todos os containers"
	@echo "  make restart      - Reiniciar containers"
	@echo "  make logs         - Ver logs"
	@echo "  make clean        - Limpar containers e imagens"
	@echo ""
	@echo "Development:"
	@echo "  make shell        - Acessar shell do container"
	@echo "  make status       - Ver status dos containers"

# Build da imagem de produção
build:
	@echo "🔨 Building production image..."
	docker build -t $(IMAGE_NAME):$(TAG) .
	@echo "✅ Production image built successfully!"

# Build da imagem de desenvolvimento
build-dev:
	@echo "🔨 Building development image..."
	docker build -f Dockerfile.dev -t $(IMAGE_NAME):dev .
	@echo "✅ Development image built successfully!"

# Executar em modo produção
run: build
	@echo "🚀 Starting production environment..."
	docker-compose up -d
	@echo "✅ Production environment started!"
	@echo "🌐 Access at: http://localhost:3000"

# Executar em modo desenvolvimento
run-dev: build-dev
	@echo "🔧 Starting development environment..."
	docker-compose --profile dev up -d
	@echo "✅ Development environment started!"
	@echo "🌐 Access at: http://localhost:3001"

# Executar em modo produção com nginx proxy
run-prod: build
	@echo "🚀 Starting production environment with nginx proxy..."
	docker-compose --profile production up -d
	@echo "✅ Production environment with proxy started!"
	@echo "🌐 Access at: http://localhost (redirects to https)"

# Parar containers
stop:
	@echo "🛑 Stopping containers..."
	docker-compose down
	@echo "✅ Containers stopped!"

# Reiniciar containers
restart:
	@echo "🔄 Restarting containers..."
	docker-compose restart
	@echo "✅ Containers restarted!"

# Ver logs
logs:
	@echo "📋 Showing logs..."
	docker-compose logs -f

# Acessar shell do container
shell:
	@echo "🐚 Accessing container shell..."
	docker-compose exec vakinha-app sh

# Ver status dos containers
status:
	@echo "📊 Container status:"
	docker-compose ps

# Limpar containers e imagens
clean:
	@echo "🧹 Cleaning up..."
	docker-compose down -v
	docker rmi $(IMAGE_NAME):$(TAG) $(IMAGE_NAME):dev 2>/dev/null || true
	docker system prune -f
	@echo "✅ Cleanup completed!"

# Rebuild e reiniciar
rebuild: clean build run
	@echo "🔄 Rebuild and restart completed!"

# Desenvolvimento completo
dev: build-dev run-dev
	@echo "🔧 Development environment ready!"
