import { ButtonHTMLAttributes, ReactNode } from 'react';

interface NeomorphButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'raised' | 'recessed' | 'primary';
  children: ReactNode;
  className?: string;
}

export default function NeomorphButton({ 
  variant = 'raised', 
  children, 
  className = '', 
  ...props 
}: NeomorphButtonProps) {
  let baseClass = "px-6 py-3 rounded-xl font-bold text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 ";
  
  if (variant === 'raised') {
    baseClass += "neomorph-raised bg-surface text-secondary hover:text-on-surface ";
  } else if (variant === 'recessed') {
    baseClass += "neomorph-recessed bg-surface text-on-surface ";
  } else if (variant === 'primary') {
    baseClass += "bg-primary-container text-primary shadow-lg hover:bg-black active:scale-95 ";
  }

  return (
    <button className={`${baseClass} ${className}`} {...props}>
      {variant === 'primary' ? `[ ${children} ]` : children}
    </button>
  );
}
