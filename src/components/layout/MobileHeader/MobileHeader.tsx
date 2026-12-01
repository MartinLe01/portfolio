import { ButtonLink } from '../../ui/ButtonLink';
import { Button } from '../../ui/Button';
import { LanguageSwitch } from '../LanguageSwitch';
import { useState } from 'react';
import menu from '../../../assets/Hamburger_menu.svg';
import { navLinks } from '../../../data/navLinks';
import type { Language, Translations } from '../../../types';

type MobileHeaderProps = {
  lang: Language;
  onClick: (lang: Language) => void;
  t: Translations;
};

export function MobileHeader({ lang, onClick, t }: MobileHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  function switchLang() {
    onClick(lang === 'en' ? 'cs' : 'en');
  }

  return (
    <header className="lg:hidden sticky top-0 z-30">
      <div className="p-5 bg-cream-tinted border-b-3 border-ink flex justify-between items-center relative z-10">
        <a href="#" className="font-display text-3xl font-extrabold">
          [ML]
        </a>

        <div className="flex items-center gap-2">
          <LanguageSwitch
            current={lang}
            className="w-9.25"
            onClick={switchLang}
          />
          <Button variant="icon_ghost" onClick={() => setIsOpen(!isOpen)}>
            <img src={menu} alt="hamburger menu" className="w-8" />
          </Button>
        </div>
      </div>

      <nav
        inert={!isOpen}
        className={`text-ink bg-cream-tinted p-5 border-b-3 border-ink absolute left-0 right-0 top-full transition-transform duration-300 ease-out motion-reduce:transition-none ${isOpen ? 'translate-y-0' : '-translate-y-full'}`}
      >
        <ul className="flex flex-col gap-2 w-full font-heading font-semibold">
          {navLinks.map((item) => {
            return (
              <li key={item.id} className="flex items-center">
                <ButtonLink
                  variant="navlink_ghost"
                  className="w-full h-9.5 py-5"
                >
                  <span className="material-symbols-outlined text-[32px]!">
                    {item.icon}
                  </span>
                  <span
                    className={`w-full h-9.5 whitespace-nowrap overflow-hidden flex items-center transition-opacity duration-200 ${
                      isOpen ? 'opacity-100 delay-200' : 'opacity-0'
                    }`}
                  >
                    {t.nav.links[item.id]}
                  </span>
                </ButtonLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
