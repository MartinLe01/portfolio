import { LanguageSwitch } from './LanguageSwitch';
import { Button } from './Button';
import { useState } from 'react';
import menu from '../assets/Hamburger_menu.svg';
import { navLinks } from '../data/navLinks';
import { ButtonLink } from './ButtonLink';

export function Sidebar() {
  const [isOpen, setIsOpen] = useState<boolean>(true);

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
          <img src={menu} alt="hamburger menu" className="w-8" />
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
                    {item.title}
                  </span>
                </ButtonLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4">
        <LanguageSwitch current="en" isOpen={isOpen} className="w-full" />
      </div>
    </aside>
  );
}
