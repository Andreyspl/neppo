# Recipe Finder Bot

A conversational chatbot that helps you discover recipes based on available ingredients. Features real-time chat, intelligent state management, and step-by-step cooking guidance.

## Features

- Real-time chat interface for natural recipe discovery
- Smart conversation flow with state machine architecture  
- Recipe search powered by TheMealDB API
- Interactive cooking mode with step-by-step instructions
- Automatic shopping list generation
- Prometheus monitoring and structured logging
- Fully containerized with Docker

## Architecture

```
recipe-finder-bot/
├── backend/                 # Node.js API Service
│   ├── src/
│   │   ├── core/           # State Machine & ChatBot
│   │   ├── services/       # External API & Validation
│   │   ├── states/         # Conversation States
│   │   ├── routes/         # Express Routes
│   │   └── utils/          # Logging & Metrics
│   └── Dockerfile
├── frontend/               # React Chat Interface  
│   ├── src/
│   │   ├── components/     # UI Components
│   │   ├── hooks/          # Custom React Hooks
│   │   ├── services/       # API Client
│   │   └── types/          # TypeScript Types
│   └── Dockerfile
├── docker-compose.yml      # Service Orchestration
└── prometheus.yml          # Monitoring Configuration
```

## Quick Start

### Prerequisites

- Docker & Docker Compose installed
- Internet connection for recipe API access

### Running the Application

1. **Clone and start**
   ```bash
   git clone <repository-url>
   cd recipe-finder-bot
   docker-compose up --build
   ```

2. **Access the application**
   - Chat Interface: http://localhost:3000
   - API Documentation: http://localhost:3001/health
   - Monitoring Dashboard: http://localhost:9090

### Basic Usage

1. Open http://localhost:3000 in your browser
2. Start chatting by typing "hello" or any ingredient
3. Follow conversation prompts:
   - Enter ingredients you have available
   - Browse suggested recipes with images
   - Get detailed cooking instructions
   - Use interactive cooking mode for guidance

## Testing

### Run All Tests via Docker

```bash
# Backend tests (Jest)
docker-compose --profile test run --rm backend-test

# Frontend tests (Vitest)  
docker-compose --profile test run --rm frontend-test

# Both together
docker-compose --profile test up --build
```

### Development Testing

```bash
# Backend
cd backend && npm test

# Frontend
cd frontend && npm test
```

### Test Coverage

- Backend: 23 test cases covering services, validation, and state machine
- Frontend: 8 test cases covering UI components and interactions
- Tests run automatically in CI-friendly containers

## Monitoring with Prometheus

The application exposes detailed metrics for monitoring:

### Available Metrics

**HTTP Metrics:**
- `http_requests_total` - Total HTTP requests by method, route, status
- `http_request_duration_seconds` - Request duration histograms

**Business Metrics:**
- `chat_messages_total` - Total chat messages processed
- `active_chat_sessions` - Current active chat sessions
- `external_api_requests_total` - External API calls (TheMealDB)
- `external_api_request_duration_seconds` - External API response times

### Using Prometheus

1. **Access Dashboard**: http://localhost:9090
2. **Sample Queries**:
   ```promql
   # Request rate
   rate(http_requests_total[5m])
   
   # 95th percentile response time
   histogram_quantile(0.95, http_request_duration_seconds_bucket)
   
   # Active chat sessions
   active_chat_sessions
   
   # Error rate
   rate(http_requests_total{status_code!="200"}[5m])
   ```

3. **Setting up Alerts** (example):
   ```yaml
   - alert: HighErrorRate
     expr: rate(http_requests_total{status_code!="200"}[5m]) > 0.1
     for: 2m
   ```

### Viewing Metrics in Production

- The backend exposes metrics at `/metrics` endpoint
- Prometheus scrapes metrics every 10 seconds
- Custom metrics track conversation flows and API performance
- All services include health check endpoints

## API Reference

### Chat Endpoints
- `POST /api/chat/message` - Send chat message
  ```json
  {
    "userId": "uuid",
    "message": "chicken"
  }
  ```

- `GET /api/chat/session/:userId` - Get user session
- `DELETE /api/chat/session/:userId` - Reset conversation

### System Endpoints
- `GET /health` - Service health status
- `GET /metrics` - Prometheus metrics (backend only)

## Technology Stack

**Backend:**
- Node.js 20 with TypeScript
- Express.js with Socket.io
- Joi validation and Winston logging
- Jest testing with comprehensive coverage

**Frontend:**
- React 18 with TypeScript
- Vite build system and Tailwind CSS
- Vitest testing and Lucide icons
- Responsive design with real-time updates

**Infrastructure:**
- Docker multi-stage builds for optimization
- Docker Compose orchestration
- Prometheus monitoring integration
- Nginx serving for production frontend

## Conversation Flow

```
greeting → ingredient_selection → recipe_display → recipe_details → cooking_mode
    ↑                                    ↓              ↓              ↓
    ←─────────────── back/reset commands ──────────────┴──────────────┘
```

**State Behaviors:**
- **Greeting**: Welcome users and accept first ingredient
- **Ingredient Selection**: Gather available ingredients  
- **Recipe Display**: Show matching recipes with images
- **Recipe Details**: Full recipe information and options
- **Cooking Mode**: Step-by-step interactive cooking

## Production Deployment

For production environments:

1. **Environment Configuration**:
   ```bash
   # Backend
   NODE_ENV=production
   MEAL_DB_API_URL=https://www.themealdb.com/api/json/v1/1
   
   # Frontend  
   VITE_API_URL=https://your-api-domain.com
   ```

## Development

### Local Development

```bash
# Backend development
cd backend
npm install
npm run dev

# Frontend development  
cd frontend
npm install
npm run dev
```

### Code Quality

```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Building
npm run build
```

---

# Recipe Finder Bot

Um chatbot conversacional que ajuda você a descobrir receitas baseadas nos ingredientes disponíveis. Possui interface de chat em tempo real, gerenciamento inteligente de estado e orientação passo a passo para cozinhar.

## Funcionalidades

- Interface de chat em tempo real para descoberta natural de receitas
- Fluxo de conversa inteligente com arquitetura de máquina de estados
- Busca de receitas alimentada pela API TheMealDB
- Modo de cozinha interativo com instruções passo a passo
- Geração automática de lista de compras
- Comunicação WebSocket para respostas instantâneas
- Monitoramento Prometheus e logging estruturado
- Totalmente containerizado com Docker

## Arquitetura

```
recipe-finder-bot/
├── backend/                 # Serviço API Node.js
│   ├── src/
│   │   ├── core/           # Máquina de Estados e ChatBot
│   │   ├── services/       # API Externa e Validação
│   │   ├── states/         # Estados da Conversa
│   │   ├── routes/         # Rotas Express
│   │   └── utils/          # Logging e Métricas
│   └── Dockerfile
├── frontend/               # Interface de Chat React
│   ├── src/
│   │   ├── components/     # Componentes UI
│   │   ├── hooks/          # Hooks React Customizados
│   │   ├── services/       # Cliente API
│   │   └── types/          # Tipos TypeScript
│   └── Dockerfile
├── docker-compose.yml      # Orquestração de Serviços
└── prometheus.yml          # Configuração de Monitoramento
```

## Início Rápido

### Pré-requisitos

- Docker & Docker Compose instalados
- Conexão com internet para acesso à API de receitas

### Executando a Aplicação

1. **Clone e inicie**
   ```bash
   git clone <repository-url>
   cd recipe-finder-bot
   docker-compose up --build
   ```

2. **Acesse a aplicação**
   - Interface de Chat: http://localhost:3000
   - Documentação da API: http://localhost:3001/health
   - Dashboard de Monitoramento: http://localhost:9090

### Uso Básico

1. Abra http://localhost:3000 no seu navegador
2. Inicie conversando digitando "hello" ou qualquer ingrediente
3. Siga os prompts da conversa:
   - Digite ingredientes que você tem disponível
   - Navegue pelas receitas sugeridas com imagens
   - Obtenha instruções detalhadas de cozinha
   - Use o modo de cozinha interativo para orientação

## Testes

### Executar Todos os Testes via Docker

```bash
# Testes do Backend (Jest)
docker-compose --profile test run --rm backend-test

# Testes do Frontend (Vitest)  
docker-compose --profile test run --rm frontend-test

# Ambos juntos
docker-compose --profile test up --build
```

### Testes em Desenvolvimento

```bash
# Backend
cd backend && npm test

# Frontend
cd frontend && npm test
```

### Cobertura de Testes

- Backend: 23 casos de teste cobrindo serviços, validação e máquina de estados
- Frontend: 8 casos de teste cobrindo componentes UI e interações
- Testes executam automaticamente em containers compatíveis com CI

## Monitoramento com Prometheus

A aplicação expõe métricas detalhadas para monitoramento:

### Métricas Disponíveis

**Métricas HTTP:**
- `http_requests_total` - Total de requisições HTTP por método, rota, status
- `http_request_duration_seconds` - Histogramas de duração de requisição

**Métricas de Negócio:**
- `chat_messages_total` - Total de mensagens de chat processadas
- `active_chat_sessions` - Sessões de chat ativas atuais
- `external_api_requests_total` - Chamadas para API externa (TheMealDB)
- `external_api_request_duration_seconds` - Tempos de resposta da API externa

### Usando o Prometheus

1. **Acesse o Dashboard**: http://localhost:9090
2. **Consultas de Exemplo**:
   ```promql
   # Taxa de requisições
   rate(http_requests_total[5m])
   
   # Tempo de resposta percentil 95
   histogram_quantile(0.95, http_request_duration_seconds_bucket)
   
   # Sessões de chat ativas
   active_chat_sessions
   
   # Taxa de erro
   rate(http_requests_total{status_code!="200"}[5m])
   ```

3. **Configurando Alertas** (exemplo):
   ```yaml
   - alert: HighErrorRate
     expr: rate(http_requests_total{status_code!="200"}[5m]) > 0.1
     for: 2m
   ```

### Visualizando Métricas em Produção

- O backend expõe métricas no endpoint `/metrics`
- Prometheus coleta métricas a cada 10 segundos
- Métricas customizadas rastreiam fluxos de conversa e performance da API
- Todos os serviços incluem endpoints de verificação de saúde

## Referência da API

### Endpoints de Chat
- `POST /api/chat/message` - Enviar mensagem de chat
  ```json
  {
    "userId": "uuid",
    "message": "frango"
  }
  ```

- `GET /api/chat/session/:userId` - Obter sessão do usuário
- `DELETE /api/chat/session/:userId` - Resetar conversa

### Endpoints do Sistema
- `GET /health` - Status de saúde do serviço
- `GET /metrics` - Métricas do Prometheus (apenas backend)

## Stack Tecnológico

**Backend:**
- Node.js 20 com TypeScript
- Express.js com Socket.io
- Validação Joi e logging Winston
- Testes Jest com cobertura abrangente

**Frontend:**
- React 18 com TypeScript
- Sistema de build Vite e Tailwind CSS
- Testes Vitest e ícones Lucide
- Design responsivo com atualizações em tempo real

**Infraestrutura:**
- Builds Docker para otimização
- Orquestração Docker Compose
- Integração de monitoramento Prometheus
- Servidor Nginx para frontend em produção

## Fluxo de Conversa

```
saudação → seleção_ingrediente → exibir_receita → detalhes_receita → modo_cozinha
    ↑                                    ↓              ↓              ↓
    ←─────────────── comandos voltar/reset ──────────────┴──────────────┘
```

**Comportamentos dos Estados:**
- **Saudação**: Recebe usuários e aceita primeiro ingrediente
- **Seleção de Ingrediente**: Coleta ingredientes disponíveis
- **Exibir Receita**: Mostra receitas correspondentes com imagens
- **Detalhes da Receita**: Informações completas da receita e opções
- **Modo Cozinha**: Cozinha interativa passo a passo

## Deploy em Produção

Para ambientes de produção:

1. **Configuração de Ambiente**:
   ```bash
   # Backend
   NODE_ENV=production
   MEAL_DB_API_URL=https://www.themealdb.com/api/json/v1/1
   
   # Frontend  
   VITE_API_URL=https://seu-dominio-api.com
   ```

## Desenvolvimento

### Desenvolvimento Local

```bash
# Desenvolvimento do backend
cd backend
npm install
npm run dev

# Desenvolvimento do frontend  
cd frontend
npm install
npm run dev
```

### Qualidade do Código

```bash
# Verificação de tipos
npm run type-check

# Linting
npm run lint

# Build
npm run build
```