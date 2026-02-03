"use server";

import { prisma } from "@/libs/prisma";
import { registerSchema } from "@/libs/validators";
import bcrypt from "bcrypt";

export async function createUser(data: any) {

  console.log("Action recebendo dados:", data);
  const result = registerSchema.safeParse(data);

  if (!result.success) {
    return { error: "Dados inválidos." };
  }

  const { name, email, telefone, password } = result.data;

  try {
    const userExists = await prisma.user.findUnique({
      where: { email },
    });

    if (userExists) {
      return { error: "Este e-mail já está cadastrado." };
    }


    const hashedPassword = await bcrypt.hash(password, 10);


    await prisma.user.create({
      data: {
        name,
        email,
        telefone,
        password: hashedPassword,
      },
    });

    return { success: true };
  } catch (e) {
    console.error(e);
    return { error: "Erro interno ao criar usuário." };
  }
}