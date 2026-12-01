import { type Language } from '../../types';
import type { ComponentPropsWithoutRef } from 'react';

type LanguageSwitchProps = ComponentPropsWithoutRef<'button'> & {
  current: Language;
  isOpen?: boolean;
  className?: string;
};

export function LanguageSwitch({
  current,
  isOpen = false,
  className,
  ...rest
}: LanguageSwitchProps) {
  const currentFull: string = current === 'en' ? 'English' : 'Čeština';

  const other: string = current === 'en' ? 'CZ' : 'EN';
  const otherFull: string = current === 'en' ? 'Čeština' : 'English';

  return (
    <button type="button" className={`relative ${className ?? ''}`} {...rest}>
      <span className="peer border-3 border-ink p-2 text-cream text-xs bg-blueberry relative z-10 transition ease-in-out whitespace-nowrap overflow-hidden flex items-center gap-1 hover:-translate-x-0.75 hover:-translate-y-0.75 active:translate-x-0.75 active:translate-y-0.75">
        {current.toUpperCase()}
        <span
          className={`transition-opacity duration-200 ${
            isOpen ? 'opacity-100 delay-200' : 'opacity-0'
          }`}
        >
          &#183; {currentFull}
        </span>
      </span>
      <span className="border-3 border-ink p-2 text-cream text-xs bg-ink absolute whitespace-nowrap inset-0 translate-x-0.75 translate-y-0.75 transition-transform ease-in-out peer-hover:translate-x-2 peer-hover:translate-y-4 peer-active:translate-x-0.75 peer-active:translate-y-0.75 flex items-center gap-1 lg:justify-end">
        {other}{' '}
        <span className={isOpen ? 'not-sr-only' : 'sr-only'}>
          &#183; {otherFull}
        </span>
      </span>
    </button>
  );
}
