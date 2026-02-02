import { z } from 'zod';

export const createUserSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'A senha deve ter no mínimo 6 caracteres'),
  name: z.string().min(2, 'O nome deve ter no mínimo 2 caracteres'),
});

export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Senha é obrigatória'),
});

export const createPetSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  age: z.number().int().min(0, 'Idade deve ser um número positivo'),
  type: z.enum(['gato', 'cachorro'], { errorMap: () => ({ message: 'Tipo deve ser "gato" ou "cachorro"' }) }),
  breed: z.string().min(1, 'Raça é obrigatória'),
  ownerName: z.string().min(1, 'Nome do dono é obrigatório'),
  ownerContact: z.string().min(1, 'Contato do dono é obrigatório'),
});

export const updatePetSchema = z.object({
  name: z.string().min(1).optional(),
  age: z.number().int().min(0).optional(),
  type: z.enum(['gato', 'cachorro']).optional(),
  breed: z.string().min(1).optional(),
  ownerName: z.string().min(1).optional(),
  ownerContact: z.string().min(1).optional(),
});
