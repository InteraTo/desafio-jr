import { z } from "zod";

const foneRegex = /^(?:(?:\+|00)?55\s?)?(?:\(?([1-9][0-9])\)?\s?)?(?:((?:9\d|[2-9])\d{3})\-?(\d{4}))$/;

const emailField = z.string().trim().email("E-mail inválido");
const passwordField = z.string().min(6, "Mínimo 6 caracteres");
const nameField = z.string().trim().min(3, "Mínimo 3 caracteres");



export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, "Senha obrigatória"),
});

export const registerSchema = z.object({
  name: nameField,
  telefone: z.string().regex(foneRegex, "Telefone inválido (use DDD)"),
  email: emailField,
  password: passwordField,
});

export const petBaseSchema = z.object({
  nome: z.string().trim().min(2, "Nome é obrigatório"),
  tipo: z.enum(["Cachorro", "Gato"], {
    message: "Selecione o tipo de animal",
  }),
  raca: z.string().trim().min(2, "Informe a raça"),
  nascimento: z.string().min(8, "Data inválida"),
});

export const createPetSchema = petBaseSchema;

export const updatePetSchema = petBaseSchema.extend({
  id: z.string().min(1, "ID é obrigatório"),
});

export type LoginData = z.infer<typeof loginSchema>;
export type RegisterData = z.infer<typeof registerSchema>;
export type CreatePetInput = z.infer<typeof createPetSchema>;
export type UpdatePetInput = z.infer<typeof updatePetSchema>;