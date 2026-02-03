"use client";

import { Search } from "lucide-react";
import { theme } from "@/styles/design-system";

interface SearchBarProps {
    onChange: (value: string) => void;
}

export function SearchBar({ onChange }: SearchBarProps) {
    return (
        <div className={theme.searchWrapper}>
            <Search className={theme.searchIcon} size={20} />
            <input
                onChange={(e) => onChange(e.target.value)}
                placeholder="Pesquisar pet ou dono..."
                className={theme.searchInput}
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-slate-800 px-6 py-2 rounded-xl text-sm font-medium hover:bg-slate-700 transition-colors">
                Pesquisar
            </button>
        </div>
    );
}