import { defineConfig } from '@prisma/config';
import * as dotenv from 'dotenv';

// Força o carregamento do arquivo .env
dotenv.config();

export default defineConfig({
  datasource: {
    // Garante que o Prisma receba a string, não um 'undefined'
    url: process.env.DATABASE_URL as string,
  },
});