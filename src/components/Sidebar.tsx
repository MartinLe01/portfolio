import { LanguageSwitch } from './LanguageSwitch';
import { Button } from './Button';
import { useState } from 'react';
import lpOpen from '../assets/left_panel_open.svg';
import lpClose from '../assets/left_panel_close.svg';
import { navLinks } from '../data/navLinks';
import { ButtonLink } from './ButtonLink';
import { type Language, type Translations } from '../types';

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
      className={`flex flex-col max-lg:hidden h-screen bg-cream-tinted border-r-3 border-ink transition-[width] duration-900 ease-in-out overflow-hidden ${isOpen ? 'w-60' : 'w-18'}`}
    >
      <div className="p-4 border-b-3 border-ink flex items-center h-17">
        <a
          href="#"
          className={`font-display text-3xl font-extrabold ${isOpen ? 'block' : 'hidden'}`}
        >
          [ML]
        </a>

        <Button
          variant="icon_ghost"
          onClick={() => setIsOpen(!isOpen)}
          className="ml-auto"
        >
          <img
            src={isOpen ? lpClose : lpOpen}
            alt={
              isOpen === true
                ? t.nav.altTexts.collapseSidebar
                : t.nav.altTexts.expandSidebar
            }
            className="w-8"
          />
        </Button>
      </div>

      <nav className="border-b-3 border-ink flex-1 p-4  ">
        <ul className="flex flex-col gap-2 items-center w-full font-heading font-semibold">
          {navLinks.map((item) => {
            return (
              <li key={item.id} className="flex items-center w-full">
                <ButtonLink variant="navlink_ghost" className="w-full h-9.5">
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
