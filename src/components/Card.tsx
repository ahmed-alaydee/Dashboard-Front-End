import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card = ({ children, className = '', hoverable = false, padding = 'md' }: CardProps) => {
  const paddingClasses = {
    none: '',
    sm: 'p-3',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={`bg-primary border-custom rounded-xl shadow-custom-md transition-all duration-200 ${
        hoverable ? 'hover:shadow-custom-lg hover:-translate-y-1 cursor-pointer' : ''
      } ${paddingClasses[padding]} ${className}`}
    >
      {children}
    </div>
  );
};
