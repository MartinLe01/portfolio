import type { ComponentPropsWithoutRef } from 'react';
import { type buttonVariation, variationStyles } from '../../types';

type ButtonLinkProps = ComponentPropsWithoutRef<'a'> & {
  variant: buttonVariation;
  children: React.ReactNode;
  className?: string;
};

export function ButtonLink({
  children,
  variant,
  className,
  ...rest
}: ButtonLinkProps) {
  return (
    <a
      {...rest}
      className={`${variationStyles[variant]} ${className} inline-flex`}
    >
      {children}
    </a>
  );
}
