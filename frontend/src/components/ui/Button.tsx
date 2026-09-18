import React from 'react';
import { BrutalistButton, BrutalistButtonProps } from './BrutalistButton';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'civic';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  className = '',
  ...props
}) => {
  const mappedVariant = variant === 'outline' ? 'secondary' : variant;
  return <BrutalistButton variant={mappedVariant} className={className} {...props} />;
};

export { BrutalistButton };
