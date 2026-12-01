import { navLinks } from '../../data/navLinks';
import type { Translations } from '../../types';
import { ButtonLink } from '../ButtonLink';

type SidebarNavProps = {
  isOpen: boolean;
  t: Translations;
};

export function SidebarNav({ isOpen, t }: SidebarNavProps) {
  return (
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
  );
}
