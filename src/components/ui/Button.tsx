import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'tertiary';
  href?: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  href,
  children,
  className,
  onClick,
}) => {
  const baseStyles = 'px-7 py-3 rounded-full font-medium text-sm transition-colors whitespace-nowrap inline-flex items-center justify-center';
  
  const variantStyles = {
    primary: 'bg-primary-dark text-white hover:bg-dark shadow-primary-button',
    secondary: 'bg-white text-primary-dark shadow-secondary-button hover:bg-light-muted/20',
    tertiary: 'bg-white text-primary-dark shadow-tertiary-button hover:bg-light-muted/20',
  };

  const combinedClassName = cn(baseStyles, variantStyles[variant], className);

  if (href) {
    return (
      <a href={href} className={combinedClassName}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={combinedClassName}>
      {children}
    </button>
  );
};
