"use client";

import { useState } from "react";
import { deletePetAction } from "@/app/dashboard/actions";
import { ArrowLeft, Trash2, Loader2 } from "lucide-react";

export function ModalDeletePet({ petId, onClose }: { petId: string, onClose: () => void }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    const res = await deletePetAction(petId);
    if (res.success) {
      onClose();
    } else {
      alert(res.error);
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-[#020617] border border-white/10 rounded-[2rem] p-8 shadow-2xl text-center">
        
        <h3 className="text-lg sm:text-xl font-bold text-white mb-8">
          Tem certeza que deseja remover esse pet?
        </h3>

        <div className="flex gap-4">
          <button
            onClick={onClose}
            disabled={loading}
            className="flex-1 py-4 bg-white text-slate-900 font-extrabold rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-100 transition-all"
          >
            <ArrowLeft size={18} /> Voltar
          </button>
          
          <button
            onClick={handleDelete}
            disabled={loading}
            className="flex-1 py-4 bg-[#ef4444] text-white font-extrabold rounded-2xl flex items-center justify-center gap-2 hover:bg-red-600 transition-all shadow-lg shadow-red-500/20"
          >
            {loading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <><Trash2 size={18} /> Remover</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}