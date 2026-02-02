'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { petSchema, PetForm as PetFormType } from '@/schemas';
import { Pet } from '@/types';
import { Input } from '@/components/UI/Input';
import { Select } from '@/components/UI/Select';
import { Button } from '@/components/UI/Button';
import { petsApi } from '@/services/api';
import { useAuth } from '@/hooks/useAuth';

interface PetFormProps {
  pet?: Pet;
  onSuccess: () => void;
  onCancel: () => void;
}

export const PetForm = ({ pet, onSuccess, onCancel }: PetFormProps) => {
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { token } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PetFormType>({
    resolver: zodResolver(petSchema),
    defaultValues: pet ? {
      name: pet.name,
      age: pet.age,
      type: pet.type,
      breed: pet.breed,
      ownerName: pet.ownerName,
      ownerContact: pet.ownerContact,
    } : undefined,
  });

  useEffect(() => {
    if (pet) {
      reset({
        name: pet.name,
        age: pet.age,
        type: pet.type,
        breed: pet.breed,
        ownerName: pet.ownerName,
        ownerContact: pet.ownerContact,
      });
    }
  }, [pet, reset]);

  const onSubmit = async (data: PetFormType) => {
    if (!token) return;

    try {
      setError('');
      setIsLoading(true);

      if (pet) {
        await petsApi.update(pet.id, data, token);
      } else {
        await petsApi.create(data, token);
      }

      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Erro ao salvar pet');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Nome do Pet"
        placeholder="Ex: Thor"
        error={errors.name?.message}
        {...register('name')}
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Idade"
          type="number"
          placeholder="Ex: 3"
          error={errors.age?.message}
          {...register('age')}
        />

        <Select
          label="Tipo"
          options={[
            { value: 'cachorro', label: 'Cachorro' },
            { value: 'gato', label: 'Gato' },
          ]}
          error={errors.type?.message}
          {...register('type')}
        />
      </div>

      <Input
        label="Raça"
        placeholder="Ex: Golden Retriever"
        error={errors.breed?.message}
        {...register('breed')}
      />

      <Input
        label="Nome do Dono"
        placeholder="Ex: João Silva"
        error={errors.ownerName?.message}
        {...register('ownerName')}
      />

      <Input
        label="Contato do Dono"
        placeholder="Ex: (11) 99999-9999"
        error={errors.ownerContact?.message}
        {...register('ownerContact')}
      />

      {error && (
        <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-4">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      <div className="flex space-x-4 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel} className="flex-1">
          Cancelar
        </Button>
        <Button type="submit" className="flex-1" isLoading={isLoading}>
          {pet ? 'Salvar' : 'Cadastrar'}
        </Button>
      </div>
    </form>
  );
};
