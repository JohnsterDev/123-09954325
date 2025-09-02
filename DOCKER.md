# 🐳 Docker para Vakinha

## 📋 Pré-requisitos

- Docker Desktop instalado e rodando
- Docker Compose instalado
- Node.js 18+ (para desenvolvimento local)

## 🚀 Quick Start

### 1. Build da Imagem

```bash
# Build da imagem de produção
./scripts/docker-build.sh

# Ou manualmente
docker build -t vakinha-app:latest .
```

### 2. Executar com Docker Compose

```bash
# Modo produção (padrão)
./scripts/docker-run.sh

# Modo desenvolvimento
./scripts/docker-run.sh --dev

# Modo produção com nginx proxy
./scripts/docker-run.sh --prod

# Parar containers
./scripts/docker-run.sh --stop
```

## 🏗️ Estrutura dos Arquivos Docker

```
├── Dockerfile              # Build de produção
├── Dockerfile.dev          # Build de desenvolvimento
├── docker-compose.yml      # Orquestração dos serviços
├── nginx.conf              # Configuração nginx da aplicação
├── nginx-proxy.conf        # Configuração nginx proxy reverso
├── .dockerignore           # Arquivos ignorados no build
├── scripts/
│   ├── docker-build.sh     # Script de build
│   └── docker-run.sh       # Script de execução
└── DOCKER.md               # Esta documentação
```

## 🔧 Configurações

### Dockerfile de Produção

- **Multi-stage build** para otimizar tamanho da imagem
- **Node.js 18 Alpine** para menor tamanho
- **Nginx** para servir arquivos estáticos
- **Build otimizado** com apenas dependências de produção

### Dockerfile de Desenvolvimento

- **Hot reload** habilitado
- **Volume mounting** para desenvolvimento
- **Todas as dependências** incluindo dev dependencies

### Nginx

- **Compressão gzip** para melhor performance
- **Headers de segurança** configurados
- **Cache otimizado** para assets estáticos
- **SPA routing** suportado
- **Health check** endpoint

## 🌐 Portas e URLs

| Modo | Porta | URL | Descrição |
|------|-------|-----|-----------|
| Produção | 3000 | http://localhost:3000 | Aplicação principal |
| Desenvolvimento | 3001 | http://localhost:3001 | Dev server com hot reload |
| Nginx Proxy | 80/443 | http://localhost | Proxy reverso (HTTP/HTTPS) |

## 📊 Comandos Úteis

### Docker Compose

```bash
# Iniciar serviços
docker-compose up -d

# Ver logs
docker-compose logs -f

# Parar serviços
docker-compose down

# Rebuild e reiniciar
docker-compose up -d --build

# Ver status
docker-compose ps
```

### Docker

```bash
# Build da imagem
docker build -t vakinha-app:latest .

# Executar container
docker run -p 3000:80 vakinha-app:latest

# Ver imagens
docker images

# Ver containers rodando
docker ps

# Executar com volume para desenvolvimento
docker run -p 3001:3000 -v $(pwd):/app vakinha-app:dev
```

## 🔍 Troubleshooting

### Problemas Comuns

#### 1. Porta já em uso
```bash
# Verificar o que está usando a porta
lsof -i :3000

# Parar processo ou usar porta diferente
docker run -p 3001:80 vakinha-app:latest
```

#### 2. Build falha
```bash
# Limpar cache do Docker
docker system prune -a

# Rebuild sem cache
docker build --no-cache -t vakinha-app:latest .
```

#### 3. Container não inicia
```bash
# Ver logs do container
docker logs <container_id>

# Verificar configuração
docker-compose config
```

### Logs e Debug

```bash
# Logs em tempo real
docker-compose logs -f

# Logs de serviço específico
docker-compose logs -f vakinha-app

# Executar comando no container
docker-compose exec vakinha-app sh
```

## 🚀 Deploy em Produção

### 1. Build da Imagem

```bash
# Build otimizado para produção
docker build -t vakinha-app:prod .

# Tag para registry
docker tag vakinha-app:prod your-registry/vakinha-app:latest
```

### 2. Executar em Produção

```bash
# Com nginx proxy
docker-compose --profile production up -d

# Sem proxy (apenas aplicação)
docker-compose up -d
```

### 3. SSL/HTTPS

Para HTTPS em produção:

1. Coloque certificados SSL em `./ssl/`
2. Use o profile production: `./scripts/docker-run.sh --prod`
3. Configure domínio no `nginx-proxy.conf`

## 📈 Monitoramento

### Health Checks

- **Endpoint**: `/health`
- **Intervalo**: 30 segundos
- **Timeout**: 10 segundos
- **Retries**: 3

### Métricas

```bash
# Ver uso de recursos
docker stats

# Ver logs de acesso
docker-compose exec vakinha-app tail -f /var/log/nginx/access.log
```

## 🔒 Segurança

### Headers Configurados

- `X-Frame-Options: SAMEORIGIN`
- `X-XSS-Protection: 1; mode=block`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: no-referrer-when-downgrade`
- `Content-Security-Policy` configurado

### Rate Limiting

- **API**: 10 requests/segundo
- **Login**: 1 request/segundo

## 📝 Variáveis de Ambiente

| Variável | Padrão | Descrição |
|----------|--------|-----------|
| `NODE_ENV` | production | Ambiente da aplicação |
| `CHOKIDAR_USEPOLLING` | true | Hot reload em desenvolvimento |

## 🤝 Contribuição

Para contribuir com melhorias no Docker:

1. Teste localmente com `./scripts/docker-run.sh --dev`
2. Verifique se o build funciona: `./scripts/docker-build.sh`
3. Teste em produção: `./scripts/docker-run.sh --prod`
4. Atualize esta documentação se necessário

---

**💡 Dica**: Use os scripts em `scripts/` para facilitar o desenvolvimento e deploy!
