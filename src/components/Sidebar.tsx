import { LanguageSwitch } from './LanguageSwitch';
import { Button } from './Button';
import { useState } from 'react';
import menu from '../assets/Hamburger_menu.svg';

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <aside
      className={`max-lg:hidden h-screen bg-cream-tinted border-r-3 border-ink ${isOpen ? 'max-w-60' : 'max-w-18'}`}
    >
      <div className="p-4 border-b-3 border-ink flex items-center justify-between">
        <a
          href="#"
          className={`font-display text-3xl font-extrabold ${isOpen ? 'block' : 'hidden'}`}
        >
          [ML]
        </a>

        <Button variant="icon_ghost" onClick={() => setIsOpen(!isOpen)}>
          <img src={menu} alt="hamburger menu" className="w-8" />
        </Button>
      </div>

      <div className="p-4 border-b-3 border-ink"></div>

      <div className="p-4">
        <LanguageSwitch current="en" />
      </div>
    </aside>
  );
}
