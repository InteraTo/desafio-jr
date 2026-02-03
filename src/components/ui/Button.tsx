import { Loader2, LucideIcon } from "lucide-react";
import { theme } from "@/styles/design-system";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'action';
  icon?: LucideIcon;
  loading?: boolean;
}

export function Button({ variant = 'primary', icon: Icon, loading, children, className, ...props }: ButtonProps) {
  const variantClass = {
    primary: theme.buttonPrimary,
    secondary: theme.buttonSecondary,
    outline: theme.buttonOutline,
    action: theme.buttonAction,
  }[variant];

  return (
    <button 
      {...props} 
      className={`${theme.buttonBase} ${variantClass} ${className}`}
    >
      {loading ? (
        <Loader2 className="animate-spin" size={18} />
      ) : (
        <>
          {Icon && <Icon size={16} />}
          {children}
        </>
      )}
    </button>
  );
}