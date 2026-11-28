type LanguageSwitchProps = {
  current: string;
  isOpen?: boolean;
};

export function LanguageSwitch({
  current,
  isOpen = false,
}: LanguageSwitchProps) {
  const currentFull: string = current === 'en' ? 'English' : 'Čeština';

  const other: string = current === 'en' ? 'CZ' : 'EN';
  const otherFull: string = current === 'en' ? 'Čeština' : 'English';

  return (
    <button className="relative lg:w-full">
      <span className="peer border-3 border-ink p-2 text-cream text-xs bg-blueberry relative z-10 transition ease-in-out flex items-center gap-1 hover:-translate-x-0.75 hover:-translate-y-0.75 active:translate-x-0.75 active:translate-y-0.75">
        {current.toUpperCase()}
        <span className={isOpen ? 'not-sr-only' : 'sr-only'}>
          &#183; {currentFull}
        </span>
      </span>
      <span className="border-3 border-ink p-2 text-cream text-xs bg-ink absolute inset-0 translate-x-0.75 translate-y-0.75 transition-transform ease-in-out peer-hover:translate-x-2 peer-hover:translate-y-4 peer-active:translate-x-0.75 peer-active:translate-y-0.75 flex items-center gap-1 lg:justify-end">
        {other}{' '}
        <span className={isOpen ? 'not-sr-only' : 'sr-only'}>
          &#183; {otherFull}
        </span>
      </span>
    </button>
  );
}
