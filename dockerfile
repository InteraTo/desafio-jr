FROM node:18-alpine

WORKDIR /app

# Copia as receitas de instalação
COPY package*.json ./
COPY prisma ./prisma/

# Instala tudo o que o projeto precisa
RUN npm install

# Copia o seu código para dentro da "caixa"
COPY . .

# Prepara o banco de dados
RUN npx prisma generate

# Expõe a porta que o Next usa
EXPOSE 3000

# Liga o servidor
CMD ["npm", "run dev"]