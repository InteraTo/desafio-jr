# 🚀 Quick Start - SoftPet

## Início Rápido com Docker

1. **Clone e entre no diretório:**
```bash
cd softpet
```

2. **Inicie os containers:**
```bash
docker-compose up -d
```

3. **Execute as migrations do banco:**
```bash
docker-compose exec backend npx prisma migrate dev --name init
```

4. **Acesse a aplicação:**
- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- Prisma Studio: `docker-compose exec backend npx prisma studio`

**Logs do Frontend (Next.js)**
- docker-compose logs frontend
- Mostra os logs do frontend, útil para:
- Erros de build
- Problemas de renderização
- Falhas de variáveis de ambiente
**Para acompanhar em tempo real:**
```bash
docker-compose logs -f frontend
```

## Início Rápido sem Docker

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Edite .env com suas credenciais do PostgreSQL
npx prisma migrate dev --name init
npm run dev
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

## Credenciais Padrão

**PostgreSQL (Docker):**
- Host: localhost
- Port: 5432
- User: postgres
- Password: postgres
- Database: softpet

## Primeiros Passos

1. Acesse http://localhost:3000
2. Clique em "Criar Conta"
3. Preencha seus dados
4. Você será redirecionado para o dashboard
5. Clique em "Cadastrar Novo Animal"
6. Preencha os dados do pet
7. Pronto! Seu primeiro pet foi cadastrado

## Estrutura de Pastas

```
softpet/
├── backend/        # API Node.js + Express + Prisma
├── frontend/       # Next.js + React + TailwindCSS
└── docker-compose.yml
```

## Comandos Úteis

### Docker
```bash
docker-compose up -d           # Iniciar
docker-compose down            # Parar
docker-compose logs -f         # Ver logs
docker-compose restart         # Reiniciar
```

### Backend
```bash
npm run dev                    # Desenvolvimento
npm run build                  # Build produção
npx prisma studio              # Interface visual do banco
npx prisma migrate dev         # Criar migration
```

### Frontend
```bash
npm run dev                    # Desenvolvimento
npm run build                  # Build produção
npm run start                  # Produção
```

## Troubleshooting

**Porta já em uso:**
```bash
# Mudar portas no docker-compose.yml
# Backend: "3001:3001" → "3002:3001"
# Frontend: "3000:3000" → "3001:3000"
```

**Erro de conexão com banco:**
- Verifique se o PostgreSQL está rodando
- Verifique as credenciais no .env
- Aguarde alguns segundos após iniciar o container

**Erro de módulos:**
```bash
rm -rf node_modules package-lock.json
npm install
```

## Suporte

- 📧 Email: yuricorreia.oficial0507@gmail.com
- 📚 Documentação: README.md
- 📖 Guia Completo: GUIDE.md
