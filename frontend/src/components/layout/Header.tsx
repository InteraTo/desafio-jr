'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { LogOut } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'

export const Header = () => {
  const { user, logout } = useAuth()

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-30"
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl">
            <Image
              src="/logo.png"
              alt="SoftPet"
              width={28}
              height={28}
              priority
            />
          </div>
          <h1 className="text-2xl font-bold text-white">SoftPet</h1>
        </div>

        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm text-slate-400">Olá,</p>
            <p className="font-semibold text-white">{user?.name}</p>
          </div>

          <button
            onClick={logout}
            className="p-2 bg-slate-800 hover:bg-red-600 rounded-xl transition-colors"
            title="Sair"
          >
            <LogOut size={20} className="text-white" />
          </button>
        </div>
      </div>
    </motion.header>
  )
}
