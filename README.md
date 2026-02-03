# 🐾 My Animals — Registro de Pets

> Um sistema Full Stack para gerenciar animais de estimação, projetado com foco em segurança robusta no lado do servidor, usabilidade mobile-first e organização eficiente de dados.

---

## 🚀 Tecnologias Utilizadas

Este projeto utiliza o que há de mais moderno no ecossistema JavaScript:

* **Framework:** Next.js 14+ (App Router)
* **Autenticação:** NextAuth.js (JWT Strategy)
* **ORM:** Prisma (Tipagem forte para o banco de dados)
* **Banco de Dados:** PostgreSQL
* **Estilização:** Tailwind CSS & Radix UI
* **Validação:** Zod & React Hook Form

---

## 🔒 Segurança e Regras de Negócio (Server-side)

A segurança é um pilar essencial, implementada diretamente no Backend:

* **Autenticação Obrigatória:** Apenas usuários autenticados têm acesso ao dashboard.
* **Isolamento de Dados:** Consultas ao banco são filtradas por ID, garantindo que um usuário não visualize informações de terceiros.
* **Validação em Server Actions:** Antes de operações como `update` ou `delete`, o sistema verifica se o `userId` da sessão corresponde ao proprietário do pet. Caso contrário, a ação é bloqueada.

---

## 🛠️ Como Rodar o Projeto (Setup Local)

### 1. Instalação
```bash
git clone https://github.com/zRafael012/desafio-jr.git
cd my-animals
npm install
```

### 2. Configuração do Ambiente (.env)

Crie um arquivo `.env` na raiz do projeto e configure as variáveis:

```env
DATABASE_URL="postgresql://USUARIO:SENHA@localhost:5432/NOME_DO_BANCO"
NEXTAUTH_SECRET="sua_chave_secreta_aqui"
NEXTAUTH_URL="http://localhost:3000"
```

### 3. Banco de Dados e Inicialização

```bash
npx prisma migrate dev
npx prisma generate
npm run dev
```

---

## 🐳 Docker (Opcional)

O projeto inclui suporte à containerização para padronizar o ambiente:

* **Subir o ambiente:** `docker-compose up -d`
* **Dica para Windows:** Caso o Docker solicite atualização do kernel, utilize `wsl --update` ou instale o pacote manualmente pela Microsoft.

---

## 📱 Diferenciais de Interface

* **DatePicker Inteligente:** Adapta-se ao dispositivo do usuário. No desktop, utiliza um calendário estilizado; no mobile, o seletor nativo é usado para evitar problemas de layout.
* **Responsividade Completa:** Interface projetada para oferecer uma experiência fluida em qualquer tamanho de tela.

---

## 💡 Ideias para Melhorias Futuras

Para aprimorar ainda mais o projeto, estas são algumas ideias em planejamento:

1. **📸 Galeria de Fotos:** Upload de imagens dos pets com integração ao Cloudinary ou AWS S3.
2. **💉 Carteira de Vacinação:** Histórico de vacinas com lembretes automáticos via e-mail.
3. **📊 Dashboard Estatístico:** Visualização de dados como média de idade dos pets ou gastos mensais.
4. **🐕 Integração com Mapas:** Localização de clínicas veterinárias próximas usando a API do Google Maps.
5. **🌙 Dark Mode:** Suporte a tema escuro nativo com Tailwind CSS.

---

## ✅ Checklist de Funcionalidades

* [x] Login e Cadastro de Usuários.
* [x] Proteção de rotas e dados sensíveis.
* [x] CRUD completo de Pets.
* [x] Validações de segurança em Server Actions.
* [x] Interface Mobile First.

---

## Nota Adicional

Embora o projeto tenha sido desenvolvido rapidamente, reconheço a importância do versionamento de código. Apesar de não ter aplicado neste caso, possuo experiência com versionamento em outros projetos e estou apto a utilizá-lo sempre que necessário.
