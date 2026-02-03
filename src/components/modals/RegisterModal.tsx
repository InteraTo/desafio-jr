"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, Plus, Mail, Lock, ArrowLeft, User, Phone } from "lucide-react";
import { useState } from "react";

import { theme } from "@/styles/design-system";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { registerSchema, type RegisterData } from "@/libs/validators";
import { createUser } from "@/app/actions/user";

interface RegisterModalProps {
  onClose: () => void;
  onSwitchToLogin: () => void;
}

export function RegisterModal({ onClose, onSwitchToLogin }: RegisterModalProps) {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterData>({ 
    resolver: zodResolver(registerSchema) 
  });

  const onSubmit = async (data: RegisterData) => {
    setLoading(true);
    const res = await createUser(data);
    if (res?.success) onSwitchToLogin();
    else { alert(res?.error); setLoading(false); }
  };

  return (
    <div className={theme.modalOverlay}>
      <div className={theme.modalContent}>
        <button onClick={onClose} className="hidden md:block absolute top-5 right-5 text-slate-500 hover:text-white"><X size={20} /></button>

        <div className="flex flex-col items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-sky-500/20 text-white">
            <Plus size={24} />
          </div>
          <h2 className="text-xl md:text-2xl font-bold">Criar conta</h2>
          
          <div className="flex bg-slate-800/50 p-1 rounded-xl w-full border border-slate-700/50">
            <button onClick={onSwitchToLogin} className="flex-1 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white transition">Login</button>
            <button className="flex-1 py-1.5 rounded-lg text-xs font-medium bg-sky-600 text-white shadow-lg">Registrar</button>
          </div>
        </div>

        <div className="max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar space-y-3">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            <Input label="Nome" icon={User} {...register("name")} error={errors.name?.message} />
            <Input label="WhatsApp" icon={Phone} {...register("telefone")} error={errors.telefone?.message} />
            <Input label="E-mail" icon={Mail} {...register("email")} error={errors.email?.message} />
            <Input label="Senha" icon={Lock} type="password" {...register("password")} error={errors.password?.message} />
            
            <div className="flex flex-col-reverse md:flex-row gap-3 mt-6">
              <Button variant="secondary" className="md:flex-1" icon={ArrowLeft} onClick={onClose}>Voltar</Button>
              <Button variant="primary" className="md:flex-1" type="submit" loading={loading}>Finalizar</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}