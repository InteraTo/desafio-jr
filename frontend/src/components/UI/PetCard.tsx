'use client';

import { motion } from 'framer-motion';
import { Dog, Cat, Edit, Trash2, User, Phone } from 'lucide-react';
import { Pet } from '@/types';

interface PetCardProps {
  pet: Pet;
  onEdit?: (pet: Pet) => void;
  onDelete?: (pet: Pet) => void;
  canEdit?: boolean;
}

export const PetCard = ({ pet, onEdit, onDelete, canEdit }: PetCardProps) => {
  const Icon = pet.type === 'cachorro' ? Dog : Cat;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6 hover:border-cyan-500 transition-all duration-300 group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl">
            <Icon className="text-white" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">{pet.name}</h3>
            <p className="text-sm text-slate-400 capitalize">{pet.type} • {pet.age} anos</p>
          </div>
        </div>
        
        {canEdit && (
          <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
            {onEdit && (
              <button
                onClick={() => onEdit(pet)}
                className="p-2 bg-slate-700 hover:bg-cyan-600 rounded-lg transition-colors"
              >
                <Edit size={18} className="text-white" />
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(pet)}
                className="p-2 bg-slate-700 hover:bg-red-600 rounded-lg transition-colors"
              >
                <Trash2 size={18} className="text-white" />
              </button>
            )}
          </div>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-center text-sm text-slate-300">
          <span className="font-semibold mr-2">Raça:</span>
          <span>{pet.breed}</span>
        </div>
        
        <div className="flex items-center text-sm text-slate-300">
          <User size={16} className="mr-2 text-cyan-400" />
          <span className="font-semibold mr-2">Dono:</span>
          <span>{pet.ownerName}</span>
        </div>
        
        <div className="flex items-center text-sm text-slate-300">
          <Phone size={16} className="mr-2 text-cyan-400" />
          <span className="font-semibold mr-2">Contato:</span>
          <span>{pet.ownerContact}</span>
        </div>
      </div>

      {pet.user && (
        <div className="mt-4 pt-4 border-t border-slate-700">
          <p className="text-xs text-slate-500">
            Cadastrado por: {pet.user.name}
          </p>
        </div>
      )}
    </motion.div>
  );
};
