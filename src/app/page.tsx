"use client";

import { useState } from "react";
import { Plus, LogIn } from "lucide-react";

import { theme } from "@/styles/design-system";
import { Button } from "@/components/ui/Button";
import { LoginModal } from "@/components/modals/LoginModal";
import { RegisterModal } from "@/components/modals/RegisterModal";

export default function LandingPage() {
  const [modal, setModal] = useState<'login' | 'register' | null>(null);

  return (
    <main className={theme.background}>
      <div className={theme.glow} />

      <div className="absolute top-4 right-4 left-4 flex justify-between md:justify-end gap-3 md:top-8 md:right-8 z-10">
        <Button variant="outline" icon={LogIn} onClick={() => setModal('login')}>Login</Button>
        <Button variant="action" icon={Plus} onClick={() => setModal('register')}>Cadastrar</Button>
      </div>

      <div className="text-center">
        <h1 className="text-5xl md:text-8xl font-bold mb-4 tracking-tighter bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent">
          SoftPet
        </h1>
        <p className="text-slate-400 text-lg md:text-xl">Gerenciamento inteligente de animais.</p>
      </div>

      {modal === 'login' && (
        <LoginModal
          onClose={() => setModal(null)}
          onSwitchToRegister={() => setModal('register')}
        />
      )}

      {modal === 'register' && (
        <RegisterModal
          onClose={() => setModal(null)}
          onSwitchToLogin={() => setModal('login')}
        />
      )}
    </main>
  );
}