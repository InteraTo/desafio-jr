'use client';

import { motion } from 'framer-motion';
import { PawPrint } from 'lucide-react';
import Link from 'next/link';
import { RegisterForm } from '@/components/forms/RegisterForm';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Register() {
  const { token, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && token) {
      router.push('/dashboard');
    }
  }, [token, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-animated">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-animated flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-3xl shadow-2xl p-8">
          <div className="flex justify-center mb-8">
            <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl">
              <PawPrint size={40} className="text-white" />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-center mb-2" style={{ fontFamily: 'var(--font-display)' }}>
            Cadastrar-se
          </h1>
          <p className="text-slate-400 text-center mb-8">
            Crie sua conta para começar
          </p>

          <RegisterForm />

          <div className="mt-6 text-center">
            <p className="text-slate-400">
              Já tem conta?{' '}
              <Link href="/login" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">
                Fazer login
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
