# 📚 Guia Completo do Projeto SoftPet

## 🎯 Visão Geral

SoftPet é uma aplicação web moderna e completa para gerenciamento de pets em petshops. O sistema oferece:

- Autenticação segura com JWT
- CRUD completo de pets
- Busca global por nome de pet ou dono
- Controle de acesso baseado em ownership
- Interface moderna e responsiva
- Animações fluidas

## 🏗️ Arquitetura

### Backend (API RESTful)

**Stack:**
- Node.js + TypeScript
- Express.js
- Prisma ORM
- PostgreSQL
- JWT para autenticação
- Zod para validação

**Estrutura:**
```
Controllers → Processam requisições
Middlewares → Autenticação e validação
Services → Lógica de negócio (via Prisma)
Routes → Definição de endpoints
```

**Fluxo de Requisição:**
1. Cliente faz requisição → 2. Middleware de autenticação → 3. Validação Zod → 4. Controller → 5. Prisma ORM → 6. PostgreSQL

### Frontend (SPA)

**Stack:**
- Next.js 14 (App Router)
- React 18
- TypeScript
- TailwindCSS
- Framer Motion
- React Hook Form + Zod

**Estrutura:**
```
Pages (App Router) → Components → Hooks (useAuth) → Services (API calls)
```

**Fluxo de Dados:**
1. Componente → 2. Hook useAuth → 3. Service API → 4. Backend → 5. Response → 6. State Update → 7. Re-render

## 🔐 Sistema de Autenticação

### Registro
1. Usuário preenche formulário
2. Validação no frontend (Zod)
3. Envio para backend
4. Validação no backend (Zod)
5. Hash da senha (bcrypt)
6. Criação no banco de dados
7. Geração de JWT
8. Retorno de token + dados do usuário
9. Salvamento no localStorage
10. Redirecionamento para dashboard

### Login
1. Usuário preenche formulário
2. Validação no frontend
3. Envio para backend
4. Verificação de email
5. Comparação de senha hash
6. Geração de JWT
7. Retorno de token + dados
8. Salvamento no localStorage
9. Redirecionamento para dashboard

### Proteção de Rotas
- Frontend: useAuth hook verifica token no useEffect
- Backend: Middleware authMiddleware valida JWT em cada requisição

## 📊 Modelo de Dados

### User (Usuário)
```typescript
{
  id: string (UUID)
  email: string (unique)
  password: string (hashed)
  name: string
  createdAt: DateTime
  updatedAt: DateTime
  pets: Pet[]
}
```

### Pet (Animal)
```typescript
{
  id: string (UUID)
  name: string
  age: number
  type: 'gato' | 'cachorro'
  breed: string
  ownerName: string
  ownerContact: string
  userId: string (FK → User)
  user: User
  createdAt: DateTime
  updatedAt: DateTime
}
```

## 🎨 Sistema de Design

### Paleta de Cores
```css
Primary Gradient: Cyan 500 → Blue 600
Background: Slate 950
Cards: Slate 800-900
Text Primary: White
Text Secondary: Slate 300-400
Borders: Slate 700
Success: Cyan 500
Error: Red 500
Warning: Yellow 500
```

### Tipografia
- **Display (Títulos)**: Sora - Bold (700-800)
- **Body (Textos)**: Inter - Regular/Medium (400-500)
- **Tamanhos**: 12px - 72px (escala responsiva)

### Componentes Base

#### Button
- Variantes: primary, secondary, danger
- Estados: normal, hover, active, disabled, loading
- Animações: scale on hover/tap (Framer Motion)

#### Input
- Estados: default, focus, error, disabled
- Validação visual com mensagens de erro
- Focus ring com cor da marca

#### Card
- Background gradient
- Border com hover effect
- Shadow on hover
- Animação de entrada (fade + slide)

#### Modal
- Backdrop blur
- Animação de entrada/saída
- Scroll interno para conteúdo longo
- Fechar ao clicar fora

## 🔄 Fluxos Principais

### 1. Cadastro de Pet
1. Usuário clica em "Cadastrar Novo Animal"
2. Modal abre com formulário
3. Preenchimento dos campos
4. Validação em tempo real (React Hook Form + Zod)
5. Submit do formulário
6. Loading state ativa
7. Requisição POST /api/pets
8. Backend valida dados
9. Backend verifica autenticação
10. Backend cria pet no banco
11. Resposta com pet criado
12. Frontend atualiza lista
13. Modal fecha
14. Animação de entrada do novo card

### 2. Edição de Pet
1. Usuário clica em ícone de editar no card
2. Verificação se é o dono (frontend)
3. Modal abre com formulário preenchido
4. Modificação dos campos
5. Submit do formulário
6. Requisição PUT /api/pets/:id
7. Backend valida ownership
8. Backend atualiza no banco
9. Resposta com pet atualizado
10. Frontend atualiza lista
11. Modal fecha

### 3. Busca de Pets
1. Usuário digita no campo de busca
2. Estado searchTerm atualiza
3. useEffect filtra array local
4. Filtro por nome OU ownerName (case-insensitive)
5. Re-render da grid com resultados
6. Animação de entrada dos cards filtrados

### 4. Exclusão de Pet
1. Usuário clica em ícone de deletar
2. Modal de confirmação abre
3. Usuário confirma exclusão
4. Requisição DELETE /api/pets/:id
5. Backend valida ownership
6. Backend deleta do banco
7. Frontend atualiza lista
8. Card some com animação

## 🛡️ Segurança

### Validação em Camadas
1. **Frontend (UX)**: Validação instantânea com Zod
2. **Backend (Segurança)**: Validação obrigatória com Zod

### Proteção de Dados
- Senhas: bcrypt com 10 salt rounds
- Tokens: JWT com secret forte e expiração de 7 dias
- Banco: Prisma ORM previne SQL injection

### Controle de Acesso
- Rotas privadas: require autenticação
- Edição/Exclusão: apenas o criador
- Leitura: todos os usuários autenticados

### Boas Práticas
- Nunca expor senha no response
- Sempre validar ownership no backend
- Sanitizar inputs
- Rate limiting (recomendado para produção)
- HTTPS obrigatório em produção

## 📱 Responsividade

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Estratégia Mobile First
1. Design base para mobile
2. Media queries para telas maiores
3. Grid responsivo (1 → 2 → 3 colunas)
4. Stack vertical → horizontal em telas maiores

## 🎭 Animações

### Entrada de Elementos
```typescript
{
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3, delay: index * 0.05 }
}
```

### Interações
- Hover: scale(1.02)
- Tap: scale(0.98)
- Focus: ring animation

### Loading States
- Spinner com rotação
- Skeleton screens (recomendado)
- Disabled states durante carregamento

## 🧪 Testes (Implementação Futura)

### Backend
- Jest + Supertest
- Testes de integração dos endpoints
- Mocking do Prisma

### Frontend
- Jest + React Testing Library
- Testes de componentes
- Testes de hooks
- E2E com Cypress/Playwright

## 🚀 Performance

### Backend
- Índices no banco (userId, name, ownerName)
- Paginação (implementar para muitos pets)
- Cache com Redis (implementar para produção)

### Frontend
- Code splitting automático (Next.js)
- Image optimization (Next.js)
- Lazy loading de modais
- Debounce na busca (implementar)
- React.memo para cards (implementar)

## 🔧 Manutenção

### Logs
- Console.log para desenvolvimento
- Winston/Pino para produção
- Sentry para error tracking

### Monitoramento
- Health check endpoint: GET /health
- Métricas de performance
- Alertas de erro

## 📈 Escalabilidade

### Banco de Dados
- Índices otimizados
- Migrations versionadas
- Backups automáticos

### API
- Rate limiting
- Caching
- Load balancing
- Horizontal scaling

### Frontend
- CDN para assets
- Service workers (PWA)
- Lazy loading
- Code splitting

## 🎓 Conceitos Aplicados

1. **Clean Architecture**: Separação de responsabilidades
2. **SOLID**: Princípios de design de software
3. **DRY**: Don't Repeat Yourself
4. **KISS**: Keep It Simple, Stupid
5. **YAGNI**: You Aren't Gonna Need It
6. **RESTful API**: Padrão de arquitetura REST
7. **JWT**: Stateless authentication
8. **ORM**: Abstração do banco de dados
9. **Validation**: Zod para type-safe validation
10. **TypeScript**: Type safety em todo o projeto

## 🎯 Próximos Passos

### Features
- [ ] Upload de fotos dos pets
- [ ] Histórico médico
- [ ] Agendamento de banho/tosa
- [ ] Notificações por email
- [ ] Relatórios e gráficos
- [ ] Export de dados (PDF/Excel)

### Melhorias
- [ ] Paginação
- [ ] Filtros avançados
- [ ] Ordenação customizável
- [ ] Dark/Light mode toggle
- [ ] Internacionalização (i18n)
- [ ] PWA (Progressive Web App)

### DevOps
- [ ] CI/CD pipeline
- [ ] Testes automatizados
- [ ] Code coverage
- [ ] Docker optimization
- [ ] Kubernetes deployment
- [ ] Monitoring dashboard

---

Este guia serve como referência completa para entender, manter e evoluir o projeto SoftPet.
