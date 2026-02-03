"use server";

import { prisma } from "@/libs/prisma";
import { getServerSession } from "next-auth";
import { createPetSchema } from "@/libs/validators";
import { revalidatePath } from "next/cache";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { updatePetSchema, type UpdatePetInput } from "@/libs/validators";

export async function createPetAction(rawData: unknown) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return { success: false, error: "Erro: Sessão expirada ou usuário não logado." };
  }

  const result = createPetSchema.safeParse(rawData);
  if (!result.success) {
    return { success: false, error: result.error.issues[0].message };
  }

  try {
    await prisma.animal.create({
      data: {
        nome: result.data.nome,
        tipo: result.data.tipo,
        raca: result.data.raca,
        nascimento: result.data.nascimento,
        userId: session.user.id,
      },
    });

    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Erro ao salvar no banco de dados." };
  }
}

export async function updatePetAction(id: string, data: UpdatePetInput) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return { success: false, error: "Não autorizado" };
  }

  const result = updatePetSchema.safeParse(data);
  if (!result.success) {
    return { success: false, error: result.error.issues[0].message };
  }

  try {
    await prisma.animal.update({
      where: {
        id: result.data.id,
        userId: session.user.id
      },
      data: {
        nome: result.data.nome,
        tipo: result.data.tipo,
        raca: result.data.raca,
        nascimento: result.data.nascimento,
      },
    });

    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Erro ao atualizar pet." };
  }
}

export async function deletePetAction(petId: string) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return { success: false, error: "Usuário não autenticado." };
  }

  try {
    await prisma.animal.delete({
      where: {
        id: petId,
        userId: session.user.id,
      },
    });

    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Erro ao remover o pet." };
  }
}