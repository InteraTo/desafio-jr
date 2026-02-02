'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Dog, Cat } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { PetCard } from '@/components/UI/PetCard';
import { Modal } from '@/components/UI/Modal';
import { Button } from '@/components/UI/Button';
import { PetForm } from '@/components/forms/PetForm';
import { petsApi } from '@/services/api';
import { Pet } from '@/types';

export default function Dashboard() {
  const { user, token, loading } = useAuth();
  const router = useRouter();
  const [pets, setPets] = useState<Pet[]>([]);
  const [filteredPets, setFilteredPets] = useState<Pet[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPet, setSelectedPet] = useState<Pet | undefined>();
  const [isLoading, setIsLoading] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState<Pet | null>(null);

  useEffect(() => {
    if (!loading && !token) {
      router.push('/login');
    }
  }, [token, loading, router]);

  useEffect(() => {
    if (token) {
      loadPets();
    }
  }, [token]);

  useEffect(() => {
    if (searchTerm.trim()) {
      const filtered = pets.filter(
        (pet) =>
          pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          pet.ownerName.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredPets(filtered);
    } else {
      setFilteredPets(pets);
    }
  }, [searchTerm, pets]);

  const loadPets = async () => {
    if (!token) return;

    try {
      setIsLoading(true);
      const data = await petsApi.getAll(token);
      setPets(data);
      setFilteredPets(data);
    } catch (error) {
      console.error('Erro ao carregar pets:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddPet = () => {
    setSelectedPet(undefined);
    setIsModalOpen(true);
  };

  const handleEditPet = (pet: Pet) => {
    setSelectedPet(pet);
    setIsModalOpen(true);
  };

  const handleDeletePet = async (pet: Pet) => {
    if (!token) return;

    try {
      await petsApi.delete(pet.id, token);
      await loadPets();
      setDeleteConfirm(null);
    } catch (error: any) {
      alert(error.message || 'Erro ao deletar pet');
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedPet(undefined);
  };

  const handleFormSuccess = async () => {
    await loadPets();
    handleModalClose();
  };

  if (loading || !token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  const stats = {
    total: pets.length,
    cachorros: pets.filter((p) => p.type === 'cachorro').length,
    gatos: pets.filter((p) => p.type === 'gato').length,
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6"
          >
            <p className="text-slate-400 text-sm mb-2">Total de Pets</p>
            <p className="text-4xl font-bold text-white">{stats.total}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/30 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-400 text-sm">Cachorros</p>
              <Dog size={24} className="text-cyan-400" />
            </div>
            <p className="text-4xl font-bold text-white">{stats.cachorros}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-purple-500/10 to-pink-600/10 border border-purple-500/30 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-400 text-sm">Gatos</p>
              <Cat size={24} className="text-purple-400" />
            </div>
            <p className="text-4xl font-bold text-white">{stats.gatos}</p>
          </motion.div>
        </div>

        {/* Search and Add */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500" size={20} />
            <input
              type="text"
              placeholder="Buscar por nome do pet ou dono..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
            />
          </div>

          <Button onClick={handleAddPet} className="md:w-auto">
            <Plus size={20} className="mr-2" />
            Cadastrar Novo Animal
          </Button>
        </div>

        {/* Pets Grid */}
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
          </div>
        ) : filteredPets.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-slate-400 text-lg">
              {searchTerm ? 'Nenhum pet encontrado com esse termo de busca.' : 'Nenhum pet cadastrado ainda.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPets.map((pet, index) => (
              <motion.div
                key={pet.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <PetCard
                  pet={pet}
                  onEdit={handleEditPet}
                  onDelete={(pet) => setDeleteConfirm(pet)}
                  canEdit={pet.userId === user?.id}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title={selectedPet ? 'Editar Animal' : 'Cadastrar Novo Animal'}
      >
        <PetForm pet={selectedPet} onSuccess={handleFormSuccess} onCancel={handleModalClose} />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Confirmar Exclusão"
      >
        <p className="text-slate-300 mb-6">
          Tem certeza que deseja excluir <strong>{deleteConfirm?.name}</strong>? Esta ação não pode ser desfeita.
        </p>
        <div className="flex space-x-4">
          <Button variant="secondary" onClick={() => setDeleteConfirm(null)} className="flex-1">
            Cancelar
          </Button>
          <Button
            variant="danger"
            onClick={() => deleteConfirm && handleDeletePet(deleteConfirm)}
            className="flex-1"
          >
            Excluir
          </Button>
        </div>
      </Modal>
    </div>
  );
}
