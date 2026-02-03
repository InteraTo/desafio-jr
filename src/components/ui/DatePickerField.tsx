"use client";

import { Calendar as CalendarIcon } from "lucide-react";
import { theme } from "@/styles/design-system";

interface DatePickerProps {
  value: string;
  onChange: (date: string) => void;
  error?: string;
}

export function DatePickerField({ value, onChange, error }: DatePickerProps) {
  
  // Converte DD/MM/YYYY para YYYY-MM-DD (formato que o input date entende)
  const formatToInput = (val: string) => {
    if (!val) return "";
    const [d, m, y] = val.split("/");
    return `${y}-${m}-${d}`;
  };

  // Converte YYYY-MM-DD para DD/MM/YYYY (formato que o seu banco/Zod entende)
  const formatFromInput = (val: string) => {
    if (!val) return "";
    const [y, m, d] = val.split("-");
    return `${d}/${m}/${y}`;
  };

  return (
    <div className="space-y-3 relative">
      <label className={theme.label}>
        <CalendarIcon size={14}/> Nascimento
      </label>
      
      <div className="relative group">
        <input 
          type="date"
          value={formatToInput(value)}
          onChange={(e) => onChange(formatFromInput(e.target.value))}
          className={`
            ${theme.dateAnchor} 
            ${error ? 'border-red-500' : 'border-white/10'}
            appearance-none block w-full
            [&::-webkit-calendar-picker-indicator]:bg-white
            [&::-webkit-calendar-picker-indicator]:rounded-md
            [&::-webkit-calendar-picker-indicator]:cursor-pointer
            [&::-webkit-calendar-picker-indicator]:opacity-50
            hover:[&::-webkit-calendar-picker-indicator]:opacity-100
          `}
        />
      </div>

      {error && <p className="text-red-400 text-[10px] mt-1 ml-2">{error}</p>}
    </div>
  );
}