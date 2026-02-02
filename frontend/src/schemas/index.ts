import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Senha é obrigatória'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
});

export const petSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  age: z.coerce.number().int().min(0, 'Idade deve ser um número positivo'),
  type: z.enum(['gato', 'cachorro'], { 
    errorMap: () => ({ message: 'Selecione o tipo' }) 
  }),
  breed: z.string().min(1, 'Raça é obrigatória'),
  ownerName: z.string().min(1, 'Nome do dono é obrigatório'),
  ownerContact: z.string().min(1, 'Contato é obrigatório'),
});

export type LoginForm = z.infer<typeof loginSchema>;
export type RegisterForm = z.infer<typeof registerSchema>;
export type PetForm = z.infer<typeof petSchema>;
