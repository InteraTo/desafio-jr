"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, Calendar, PlusCircle, ArrowLeft, Hash, Dog, Hourglass } from 'lucide-react';
import { theme } from "@/styles/design-system";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { createPetSchema, type CreatePetInput } from "@/libs/validators";
import { createPetAction } from "@/app/dashboard/actions";

import "react-day-picker/dist/style.css";
import { DatePickerField } from "../ui/DatePickerField";

export function ModalCreatePet({ onClose }: { onClose: () => void }) {
  const [loading, setLoading] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<CreatePetInput>({
    resolver: zodResolver(createPetSchema),
    defaultValues: { tipo: "Cachorro" }
  });

  const animalType = watch("tipo");
  const dataNascimento = watch("nascimento");

  const onSubmit = async (data: CreatePetInput) => {
    setLoading(true);
    const res = await createPetAction(data);
    if (res.success) onClose();
    else { alert(res.error); setLoading(false); }
  };

  return (
    <div className={theme.modalOverlay}>
      <div className={theme.modalCreateContent}>

        <button onClick={onClose} className="absolute top-8 right-8 text-white/50 hover:text-white transition">
          <X size={24} />
        </button>

        <div className="flex items-center gap-4 mb-12">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00d2ff] to-[#0060ff] flex items-center justify-center shadow-lg shadow-blue-500/20 text-white">
            <PlusCircle size={32} />
          </div>
          <h2 className="text-4xl font-bold text-white tracking-tight">Cadastrar</h2>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className={theme.gridTwoCols}>

            {/* Nome */}
            <Input
              label="Nome"
              icon={Hash}
              placeholder="Ex: Rex Silva"
              error={errors.nome?.message}
              {...register("nome")}
            />

            {/* Tipo de Animal (Toggle Customizado) */}
            <div className="space-y-3">
              <label className={theme.label}><Dog size={14} /> Animal</label>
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
            </div>

            {/* Raça */}
            <Input
              label="Raça"
              icon={Hourglass}
              placeholder="Ex: Golden Retriever"
              error={errors.raca?.message}
              {...register("raca")}
            />

            {/* Nascimento com Datepicker */}
            <div className="space-y-3 relative">
              <label className={theme.label}><Calendar size={14} /> Nascimento</label>
              <button
                type="button"
                onClick={() => setShowCalendar(!showCalendar)}
                className={`${theme.dateAnchor} ${errors.nascimento ? 'border-red-500' : ''}`}
              >
                {dataNascimento || "Selecionar data"}
              </button>

              {showCalendar && (
                <div className="absolute bottom-full mb-2 left-0 z-50 bg-[#0f172a] border border-white/10 rounded-2xl p-4 shadow-2xl animate-in fade-in zoom-in duration-200">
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
              className="flex-1 py-5"
              icon={PlusCircle}
              type="submit"
              loading={loading}
            >
              Finalizar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}