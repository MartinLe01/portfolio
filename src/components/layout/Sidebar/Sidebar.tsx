import { LanguageSwitch } from '../LanguageSwitch';
import { SidebarHeader } from './SidebarHeader';
import { NavLinks } from '../NavLinks';
import { useState } from 'react';
import { type Language, type Translations } from '../../../types';

type SidebarProps = {
  lang: Language;
  onClick: (lang: Language) => void;
  t: Translations;
};

export function Sidebar({ lang, onClick, t }: SidebarProps) {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  function switchLang() {
    onClick(lang === 'en' ? 'cs' : 'en');
  }

  return (
    <aside
      className={`flex flex-col max-lg:hidden h-screen fixed top-0 left-0 bg-cream-tinted border-r-3 border-ink transition-[width] duration-900 ease-in-out overflow-hidden ${isOpen ? 'w-60' : 'w-18'}`}
    >
      <SidebarHeader isOpen={isOpen} onClick={setIsOpen} t={t} />

      <nav className="border-b-3 border-ink flex-1 p-3">
        <NavLinks isOpen={isOpen} t={t} />
      </nav>

      <div className="p-4">
        <LanguageSwitch
          current={lang}
          isOpen={isOpen}
          className="w-full"
          onClick={switchLang}
        />
      </div>
    </aside>
  );
}
