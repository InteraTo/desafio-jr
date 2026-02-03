"use client"

import { useState, useMemo } from 'react';
import { signOut, useSession } from "next-auth/react";
import { PlusCircle, LogOut, ChevronLeft, ChevronRight } from 'lucide-react';
import { theme } from "@/styles/design-system";
import { SearchBar } from "@/components/dashboard/SearchBar";
import { Button } from "@/components/ui/Button";
import { ModalCreatePet } from '@/components/modals/ModalCreatePet';
import PetCard from '@/components/Petcard';

export default function PetshopDashboard({ initialPets = [] }: any) {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { data: session } = useSession();

  const filteredPets = useMemo(() => {
    const search = searchTerm.toLowerCase();
    return initialPets.filter((pet: any) =>
      pet.nome.toLowerCase().includes(search) ||
      pet.user?.name?.toLowerCase().includes(search)
    );
  }, [searchTerm, initialPets]);

  return (
    <div className={theme.dashContainer}>
      <header className={theme.header}>
        <h1 className="text-3xl font-bold tracking-tighter">SoftPet</h1>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="text-slate-400 hover:text-white transition-all"
        >
          <LogOut size={28} strokeWidth={1.5} />
        </button>
      </header>

      <main className={theme.dashMain}>
        <div className="flex gap-4 mb-12">
          <SearchBar onChange={setSearchTerm} />

          <Button
            variant="action"
            className="px-8 py-4 rounded-2xl"
            icon={PlusCircle}
            onClick={() => setShowModal(true)}
          >
            Cadastrar
          </Button>
        </div>

        <div className={theme.petGrid}>
          {filteredPets.map((pet: any) => {
            return (
              <PetCard
                key={pet.id}
                pet={pet}
                currentUserId={session?.user?.id ?? ''}
              />
            );
          })}
        </div>
        <div className={theme.pagination}>
          <button className={theme.pageBtn}><ChevronLeft size={18} /></button>
          <span className="font-medium">1 de {Math.ceil(filteredPets.length / 4) || 1}</span>
          <button className={theme.pageBtn}><ChevronRight size={18} /></button>
        </div>
      </main>

      {showModal && <ModalCreatePet onClose={() => setShowModal(false)} />}
    </div>
  );
}