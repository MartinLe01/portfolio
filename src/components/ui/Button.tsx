import type { ComponentPropsWithoutRef } from 'react';
import { type buttonVariation, variationStyles } from '../../types';

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant: buttonVariation;
  children: React.ReactNode;
  className?: string;
};

export function Button({ children, variant, className, ...rest }: ButtonProps) {
  return (
    <button
      {...rest}
      className={`${variationStyles[variant]} ${className ?? ''} inline-flex`}
    >
      {children}
    </button>
  );
}
