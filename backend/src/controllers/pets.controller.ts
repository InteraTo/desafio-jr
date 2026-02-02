import { Response } from 'express';
import { AuthRequest } from '../types';
import prisma from '../lib/prisma';
import { createPetSchema, updatePetSchema } from '../schemas';

export const getAllPets = async (req: AuthRequest, res: Response) => {
  try {
    const { search } = req.query;

    let pets;

    if (search && typeof search === 'string') {
      pets = await prisma.pet.findMany({
        where: {
          OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { ownerName: { contains: search, mode: 'insensitive' } },
          ],
        },
        include: {
          user: {
            select: {
              id: true,
              email: true,
              name: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      });
    } else {
      pets = await prisma.pet.findMany({
        include: {
          user: {
            select: {
              id: true,
              email: true,
              name: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      });
    }

    return res.status(200).json(pets);
  } catch (error) {
    console.error('Erro ao buscar pets:', error);
    return res.status(500).json({ error: 'Erro ao buscar pets' });
  }
};

export const getPetById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const pet = await prisma.pet.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });

    if (!pet) {
      return res.status(404).json({ error: 'Pet não encontrado' });
    }

    return res.status(200).json(pet);
  } catch (error) {
    console.error('Erro ao buscar pet:', error);
    return res.status(500).json({ error: 'Erro ao buscar pet' });
  }
};

export const createPet = async (req: AuthRequest, res: Response) => {
  try {
    const validation = createPetSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({ 
        error: 'Dados inválidos', 
        details: validation.error.flatten().fieldErrors 
      });
    }

    const userId = req.userId!;
    const data = validation.data;

    const pet = await prisma.pet.create({
      data: {
        ...data,
        userId,
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });

    return res.status(201).json(pet);
  } catch (error) {
    console.error('Erro ao criar pet:', error);
    return res.status(500).json({ error: 'Erro ao criar pet' });
  }
};

export const updatePet = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.userId!;

    const validation = updatePetSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({ 
        error: 'Dados inválidos', 
        details: validation.error.flatten().fieldErrors 
      });
    }

    const pet = await prisma.pet.findUnique({
      where: { id },
    });

    if (!pet) {
      return res.status(404).json({ error: 'Pet não encontrado' });
    }

    if (pet.userId !== userId) {
      return res.status(403).json({ error: 'Você não tem permissão para editar este pet' });
    }

    const updatedPet = await prisma.pet.update({
      where: { id },
      data: validation.data,
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });

    return res.status(200).json(updatedPet);
  } catch (error) {
    console.error('Erro ao atualizar pet:', error);
    return res.status(500).json({ error: 'Erro ao atualizar pet' });
  }
};

export const deletePet = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.userId!;

    const pet = await prisma.pet.findUnique({
      where: { id },
    });

    if (!pet) {
      return res.status(404).json({ error: 'Pet não encontrado' });
    }

    if (pet.userId !== userId) {
      return res.status(403).json({ error: 'Você não tem permissão para deletar este pet' });
    }

    await prisma.pet.delete({
      where: { id },
    });

    return res.status(204).send();
  } catch (error) {
    console.error('Erro ao deletar pet:', error);
    return res.status(500).json({ error: 'Erro ao deletar pet' });
  }
};
