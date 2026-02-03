"use client";

import { useState } from "react";
import { 
  ChevronDown, 
  ChevronUp, 
  Edit3, 
  Trash2, 
  Hourglass, 
  Phone, 
  Calendar 
} from "lucide-react"; 

import { theme } from "@/styles/design-system";
import { Button } from "@/components/ui/Button";
import { ModalEditPet } from "@/components/modals/ModalEditPet";
import { ModalDeletePet } from "@/components/modals/ModalDeletePet";

interface PetCardProps {
  pet: any;
  currentUserId?: string; // Resolvido: agora aceita string ou undefined
}

export default function PetCard({ pet, currentUserId }: PetCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  // Verifica se o pet pertence ao usuário logado para mostrar ações
  const isOwner = pet.userId === currentUserId;

  return (
    <>
      <div className={theme.cardBase}>
        {/* Cabeçalho do Card */}
        <div 
          onClick={() => setIsOpen(!isOpen)}
          className={`${theme.cardHeader} ${
            isOpen ? theme.cardHeaderActive : theme.cardHeaderInactive
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-sky-600 flex items-center justify-center text-xl">
              {pet.tipo === "Gato" ? "🐱" : "🐶"}
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">{pet.nome}</h4>
              <p className="text-white/50 text-xs flex items-center gap-1">
                <span className={theme.badgeOwner} /> {pet.user?.name || "Dono"}
              </p>
            </div>
          </div>
          {isOpen ? (
            <ChevronUp className="text-white/50" size={20} />
          ) : (
            <ChevronDown className="text-white/50" size={20} />
          )}
        </div>

        {/* Conteúdo Expandido (Item: Selected) */}
        {isOpen && (
          <div className={theme.cardExpanded}>
            <div className="space-y-2 text-sm text-white/80">
              <p className="flex items-center gap-2">
                <Hourglass size={14} className="text-white/40"/> 
                Raça: <span className="text-white">{pet.raca}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone size={14} className="text-white/40"/> 
                WhatsApp: <span className="text-white">{pet.user?.telefone || "N/A"}</span>
              </p>
              <p className="flex items-center gap-2">
                <Calendar size={14} className="text-white/40"/> 
                Nascimento: <span className="text-white">{pet.nascimento}</span>
              </p>
            </div>

            {/* Ações apenas para o dono */}
            {isOwner && (
              <div className="flex flex-col gap-2 pt-2">
                <Button 
                  variant="secondary" 
                  icon={Edit3} 
                  onClick={(e) => { 
                    e.stopPropagation(); 
                    setShowEdit(true); 
                  }}
                >
                  Editar
                </Button>
                <Button 
                  variant="primary" 
                  icon={Trash2} 
                  onClick={(e) => { 
                    e.stopPropagation(); 
                    setShowDelete(true); 
                  }}
                >
                  Remover
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modais Renderizados Fora das Tags Interativas */}
      {showEdit && (
        <ModalEditPet 
          pet={pet} 
          onClose={() => setShowEdit(false)} 
        />
      )}

      {showDelete && (
        <ModalDeletePet 
          petId={pet.id} 
          onClose={() => setShowDelete(false)} 
        />
      )}
    </>
  );
}