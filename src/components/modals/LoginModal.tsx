"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { X, Mail, Lock, ArrowLeft, LogIn } from "lucide-react";
import { useState } from "react";

import { theme } from "@/styles/design-system";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { loginSchema, type LoginData } from "@/libs/validators";

interface LoginModalProps {
  onClose: () => void;
  onSwitchToRegister: () => void;
}

export function LoginModal({ onClose, onSwitchToRegister }: LoginModalProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<LoginData>({ 
    resolver: zodResolver(loginSchema) 
  });

  const onSubmit = async (data: LoginData) => {
    setLoading(true);
    const res = await signIn("credentials", { ...data, redirect: false });
    if (res?.error) {
      alert("Credenciais inválidas");
      setLoading(false);
    } else router.push("/dashboard");
  };

  return (
    <div className={theme.modalOverlay}>
      <div className={theme.modalContent}>
        <button onClick={onClose} className="hidden md:block absolute top-5 right-5 text-slate-500 hover:text-white"><X size={20} /></button>

        <div className="flex flex-col items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-sky-500/20 text-white">
            <LogIn size={24} />
          </div>
          <h2 className="text-xl md:text-2xl font-bold">Bem-vindo</h2>
          
          <div className="flex bg-slate-800/50 p-1 rounded-xl w-full border border-slate-700/50">
            <button className="flex-1 py-1.5 rounded-lg text-xs font-medium bg-sky-600 text-white shadow-lg">Login</button>
            <button onClick={onSwitchToRegister} className="flex-1 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white transition">Registrar</button>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="E-mail" icon={Mail} {...register("email")} error={errors.email?.message} />
          <Input label="Senha" icon={Lock} type="password" {...register("password")} error={errors.password?.message} />
          
          <div className="flex flex-col-reverse md:flex-row gap-3 mt-6">
            <Button variant="secondary" className="md:flex-1" icon={ArrowLeft} onClick={onClose}>Voltar</Button>
            <Button variant="primary" className="md:flex-1" type="submit" loading={loading}>Entrar</Button>
          </div>
        </form>
      </div>
    </div>
  );
}