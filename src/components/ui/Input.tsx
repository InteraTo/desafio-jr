import { LucideIcon } from "lucide-react";
import { theme } from "@/styles/design-system";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon: LucideIcon;
  error?: string;
}

export function Input({ label, icon: Icon, error, ...props }: InputProps) {
  return (
    <div className="space-y-1 text-left w-full">
      <label className={theme.label}><Icon size={12}/> {label}</label>
      <input {...props} className={`${theme.input} ${error ? 'border-red-500' : ''}`} />
      {error && <p className="text-red-400 text-[10px] mt-1 ml-2">{error}</p>}
    </div>
  );
}