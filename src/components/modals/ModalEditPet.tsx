"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DayPicker } from "react-day-picker";
import { format, parse } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useRouter } from "next/navigation";
import { X, Calendar, Edit3, ArrowLeft, Hash, Dog, Hourglass } from 'lucide-react';
import { DatePickerField } from "@/components/ui/DatePickerField";
import { theme } from "@/styles/design-system";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { updatePetSchema, type UpdatePetInput } from "@/libs/validators";
import { updatePetAction } from "@/app/dashboard/actions";

import "react-day-picker/dist/style.css";

interface ModalEditPetProps {
  pet: any;
  onClose: () => void;
}

export function ModalEditPet({ pet, onClose }: ModalEditPetProps) {
  const [loading, setLoading] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const router = useRouter();
  
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<UpdatePetInput>({
    resolver: zodResolver(updatePetSchema),
    defaultValues: {
      id: pet.id, // Fundamental: ID precisa estar aqui para o Zod validar
      nome: pet.nome,
      tipo: pet.tipo,
      raca: pet.raca,
      nascimento: pet.nascimento
    }
  });

  const animalType = watch("tipo");
  const dataNascimento = watch("nascimento");

  // Debug de erros no console caso o botão "Salvar" não dispare o onSubmit
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      console.log("Erros de Validação:", errors);
    }
  }, [errors]);

  const onSubmit = async (data: UpdatePetInput) => {
    setLoading(true);
    try {
      // Passamos o pet.id explicitamente se a action pedir, 
      // mas 'data' também já contém o id agora.
      const res = await updatePetAction(pet.id, data);
      
      if (res.success) {
        router.refresh(); // Atualiza os dados na tela sem recarregar a página
        onClose();
      } else {
        alert(res.error || "Erro ao atualizar");
      }
    } catch (error) {
      alert("Erro crítico ao salvar alterações");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={theme.modalOverlay}>
      <div className={theme.modalCreateContent}>
        {/* Botão Fechar */}
        <button 
          onClick={onClose} 
          className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        {/* Header */}
        <div className="flex items-center gap-4 mb-12">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/20 text-white">
            <Edit3 size={32} />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-white tracking-tight">Editar Pet</h2>
            <p className="text-slate-500 text-sm">Atualize as informações de {pet.nome}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Campo de ID oculto para o Hook Form */}
          <input type="hidden" {...register("id")} />

          <div className={theme.gridTwoCols}>
            {/* Nome */}
            <Input 
              label="Nome" 
              icon={Hash} 
              error={errors.nome?.message}
              {...register("nome")} 
            />

            {/* Seletor de Tipo */}
            <div className="space-y-3">
              <label className={theme.label}><Dog size={14}/> Animal</label>
              <div className="flex gap-2">
                {["Cachorro", "Gato"].map((t) => (
                  <button 
                    key={t} 
                    type="button" 
                    onClick={() => setValue("tipo", t as any)} 
                    className={`${theme.toggleBase} ${animalType === t ? theme.toggleActive : theme.toggleInactive}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {errors.tipo && <p className="text-red-400 text-[10px]">{errors.tipo.message}</p>}
            </div>

            {/* Raça */}
            <Input 
              label="Raça" 
              icon={Hourglass} 
              error={errors.raca?.message}
              {...register("raca")} 
            />

            {/* Calendário */}
            <div className="space-y-3 relative">
              <label className={theme.label}><Calendar size={14}/> Nascimento</label>
              <button 
                type="button"
                onClick={() => setShowCalendar(!showCalendar)}
                className={`${theme.dateAnchor} ${errors.nascimento ? 'border-red-500' : 'border-white/10'}`}
              >
                {dataNascimento || "Selecionar data"}
              </button>

              {showCalendar && (
                <div className="absolute bottom-full mb-2 left-0 z-[100] bg-[#0f172a] rounded-2xl shadow-2xl ring-1 ring-white/10">
             <DatePickerField 
              value={watch("nascimento")}
              onChange={(val) => {
                setValue("nascimento", val);
                setShowCalendar(false);
              }}
              error={errors.nascimento?.message}
            />
                </div>
              )}
              {errors.nascimento && <p className="text-red-400 text-[10px] mt-1 ml-2">{errors.nascimento.message}</p>}
            </div>
          </div>

          {/* Ações */}
          <div className="flex gap-4 pt-6">
            <Button 
              variant="secondary" 
              className="flex-1 py-5" 
              icon={ArrowLeft} 
              onClick={onClose} 
              type="button"
            >
              Voltar
            </Button>
            <Button 
              variant="primary" 
              className="flex-1 py-5 bg-gradient-to-r from-amber-500 to-orange-600 shadow-orange-900/20" 
              icon={Edit3} 
              type="submit" 
              loading={loading}
            >
              Salvar Alterações
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}