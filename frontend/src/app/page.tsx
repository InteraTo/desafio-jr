'use client';

import { motion } from 'framer-motion';
import { PawPrint, Heart, Shield, Zap } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Home() {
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
    <div className="min-h-screen bg-gradient-animated relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 opacity-20">
        <PawPrint size={100} className="text-cyan-500 animate-float" />
      </div>
      <div className="absolute bottom-20 right-10 opacity-20" style={{ animationDelay: '2s' }}>
        <PawPrint size={120} className="text-blue-500 animate-float" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl"
        >
          <div className="flex items-center justify-center mb-6">
            <div className="p-4 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl">
              <PawPrint size={60} className="text-white" />
            </div>
          </div>

          <h1 className="text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent" style={{ fontFamily: 'var(--font-display)' }}>
            SoftPet
          </h1>

          <p className="text-2xl text-slate-300 mb-12 max-w-2xl mx-auto">
            A plataforma completa para gerenciar os pets do seu petshop com facilidade e eficiência
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/login">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-lg font-semibold rounded-xl shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 transition-all"
              >
                Fazer Login
              </motion.button>
            </Link>

            <Link href="/register">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-slate-800 text-white text-lg font-semibold rounded-xl border-2 border-slate-700 hover:border-cyan-500 transition-all"
              >
                Criar Conta
              </motion.button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6"
            >
              <Heart className="text-cyan-400 mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">Gestão Completa</h3>
              <p className="text-slate-400">
                Cadastre e gerencie todos os pets com informações detalhadas
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6"
            >
              <Shield className="text-cyan-400 mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">Segurança</h3>
              <p className="text-slate-400">
                Seus dados protegidos com autenticação JWT segura
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6"
            >
              <Zap className="text-cyan-400 mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">Busca Rápida</h3>
              <p className="text-slate-400">
                Encontre pets instantaneamente por nome ou dono
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
